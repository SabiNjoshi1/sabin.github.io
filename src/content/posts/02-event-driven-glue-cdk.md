---
title: "Event-Driven Data Pipelines the Easy Way: S3 + EventBridge + AWS Glue with CDK and Python"
description: "No cron jobs, no idle clusters: build a reactive ingestion pipeline where an S3 upload triggers a Glue Spark job, lands clean Parquet in Athena, and emails you when it's done \u2014 all defined in ~100 lines of CDK Python."
date: 2026-09-04
category: "data"
tags: ["aws", "python", "dataengineering", "serverless", "cdk"]
readTime: "8 min read"
---
Most ingestion pipelines I've seen start with a cron job. Something lands in S3 at 2:14 AM; the job runs at 3:00 AM; a dashboard at 9:00 AM shows yesterday's data — or a failure email nobody read until lunch.

An **event-driven** pipeline fixes the shape of the problem: data arrives → processing starts → you get told the result. No schedulers, no idle clusters, no stale dashboards. And on AWS, the whole thing is a handful of managed services you can define in about 100 lines of Python.

This post rebuilds the idea from the AWS workshop *"Building Event-Driven Data Pipelines on AWS Glue"* as a complete, cost-aware blog project.

## What we'll build

A mini order-analytics pipeline:

1. A CSV file lands in an S3 **raw** bucket under `orders/`
2. S3 publishes an **EventBridge** event; a rule matches it and invokes a tiny **Lambda** trigger
3. The trigger starts an **AWS Glue PySpark** job that cleans and types the data, writing Parquet to a **curated** bucket
4. Glue publishes a job-state event; **success or failure** goes to an **SNS** topic (email)
5. The curated data is queryable in seconds with **Athena**

Everything is provisioned with **AWS CDK (Python)** — and torn down with one command.

```
  CSV upload                EventBridge               Glue Spark job         Athena
┌──────────────┐  Object Created  ┌──────────┐  StartJobRun  ┌──────────────┐  ┌─────────────┐
│  raw bucket  │ ───────────────► │   Rule   │ ────────────► │ clean + type │─►│  curated    │
│  /orders/*.csv│                 │ (default  │               │  CSV→Parquet │  │  bucket +   │
└──────────────┘                  │    bus)   │               └──────┬───────┘  │  Glue table │
       ▲                          └──────────┘                      │ state     └──────┬──────┘
       │                                                            ▼ event            ▼
┌──────────────┐                                               ┌──────────┐      SQL queries
│  Lambda      │                                               │   SNS    │◄──── (Athena)
│  trigger     │◄── rule target                                │  (email) │
└──────────────┘                                               └──────────┘
```

**Prerequisites**

- Python 3.11+, the CDK CLI (`npm install -g aws-cdk`), and AWS credentials with permissions to create IAM roles, S3, Glue, Lambda, EventBridge, and SNS
- ~30 minutes, and an account you're willing to spend *pennies* in (we'll tear everything down)

<div class="cl cw"><span class="ico">⚠️</span><span><strong>CDK API heads-up:</strong> <code>aws-cdk-lib</code> refactored its Glue job constructs in September 2026 (v2.270+). <code>glue.Job</code> is now an abstract base — use <code>glue.PySparkEtlJob</code> as shown here. Older tutorials using <code>glue.Job(command=..., job_language=...)</code> predate the change.</span></div>

## Project layout

```
orders-pipeline/
├── app.py                          # CDK entry point
├── cdk.json
├── requirements.txt
├── orders_pipeline/
│   ├── __init__.py
│   └── orders_pipeline_stack.py    # the whole pipeline
├── lambda/
│   └── index.py                    # S3 event → Glue job trigger
├── glue_job.py                     # PySpark ETL script (uploaded as a CDK asset)
└── sample-orders.csv               # test data
```

## Step 1 — The Glue job script

`glue_job.py` — deliberately boring, which is the point. It reads whatever file triggered the run, types and normalizes it, and writes Parquet:

```python
import sys

from awsglue.context import GlueContext
from awsglue.job import Job
from awsglue.utils import getResolvedOptions
from pyspark.context import SparkContext
from pyspark.sql import functions as F

args = getResolvedOptions(sys.argv, [
    "JOB_NAME",           # provided by Glue automatically
    "INPUT_KEY",          # the S3 key that triggered this run
    "RAW_BUCKET",
    "CURATED_BUCKET",
])

sc = SparkContext()
glue_context = GlueContext(sc)
spark = glue_context.spark_session
log = glue_context.get_logger()

job = Job(glue_context)
job.init(args["JOB_NAME"], args)

# 1. Read the raw CSV that triggered this run
raw = spark.read.option("header", True).csv(
    f"s3://{args['RAW_BUCKET']}/{args['INPUT_KEY']}"
)

# 2. Clean and type it
clean = (
    raw
    .withColumn("amount", F.col("amount").cast("double"))
    .withColumn("order_date", F.col("order_date").cast("date"))
    .withColumn("status", F.upper(F.trim(F.col("status"))))
    .withColumn("processed_at", F.current_timestamp())
)

# 3. Write Parquet to the curated zone
out = f"s3://{args['CURATED_BUCKET']}/orders/"
clean.write.mode("append").parquet(out)

log.info(f"Wrote {clean.count()} rows to {out}")
job.commit()
```

Note the `--INPUT_KEY` argument: the job doesn't decide *what* to process — the trigger does. That's what makes it event-driven instead of scheduled.

## Step 2 — The trigger Lambda

`lambda/index.py` — twenty lines that convert an S3 event into a Glue job run:

```python
import os

import boto3

glue = boto3.client("glue")


def handler(event, context):
    detail = event["detail"]
    bucket = detail["bucket"]["name"]
    key = detail["object"]["key"]

    run = glue.start_job_run(
        JobName=os.environ["GLUE_JOB_NAME"],
        Arguments={"--INPUT_KEY": key},
    )
    print(f"Started Glue run {run['JobRunId']} for s3://{bucket}/{key}")
    return {"jobRunId": run["JobRunId"], "key": key}
```

## Step 3 — The CDK stack

`orders_pipeline/orders_pipeline_stack.py` — the entire pipeline in one readable file:

```python
from aws_cdk import (
    CfnOutput,
    Duration,
    RemovalPolicy,
    Stack,
    aws_events as events,
    aws_events_targets as targets,
    aws_glue as glue,
    aws_iam as iam,
    aws_lambda as _lambda,
    aws_s3 as s3,
    aws_sns as sns,
)
from constructs import Construct


class OrdersPipelineStack(Stack):
    def __init__(self, scope: Construct, id: str, **kwargs) -> None:
        super().__init__(scope, id, **kwargs)

        # --- Storage: raw (landing) + curated (processed) zones ---
        common = dict(
            block_public_access=s3.BlockPublicAccess.BLOCK_ALL,
            encryption=s3.BucketEncryption.S3_MANAGED,
            auto_delete_objects=True,        # demo convenience
            removal_policy=RemovalPolicy.DESTROY,
        )
        raw = s3.Bucket(self, "RawBucket", **common)
        curated = s3.Bucket(self, "CuratedBucket", **common)

        # --- Glue catalog database (what Athena will query) ---
        glue.Database(self, "OrdersDb", database_name="orders_db")

        # --- IAM role the Glue job assumes ---
        job_role = iam.Role(
            self, "GlueJobRole",
            assumed_by=iam.ServicePrincipal("glue.amazonaws.com"),
            managed_policies=[
                iam.ManagedPolicy.from_aws_managed_policy_name(
                    "service-role/AWSGlueServiceRole"
                )
            ],
        )
        raw.grant_read_write(job_role)
        curated.grant_read_write(job_role)

        # --- The PySpark ETL job (script uploaded as a CDK asset) ---
        job = glue.PySparkEtlJob(
            self, "OrdersJob",
            job_name="orders-etl",
            role=job_role,
            script=glue.Code.from_asset("glue_job.py"),
            default_arguments={
                "--RAW_BUCKET": raw.bucket_name,
                "--CURATED_BUCKET": curated.bucket_name,
                "--INPUT_KEY": "orders/placeholder.csv",  # overridden per run
            },
            max_concurrent_runs=1,
            timeout=Duration.minutes(15),
        )

        # --- Notifications: job success / failure → SNS ---
        topic = sns.Topic(
            self, "PipelineAlerts", display_name="Orders pipeline alerts"
        )
        job.on_success("Succeeded").add_target(targets.SnsTopic(topic))
        job.on_failure("Failed").add_target(targets.SnsTopic(topic))

        # --- Trigger: S3 upload → EventBridge rule → Lambda → Glue ---
        trigger = _lambda.Function(
            self, "TriggerFn",
            runtime=_lambda.Runtime.PYTHON_3_12,
            handler="index.handler",
            code=_lambda.Code.from_asset("lambda"),
            environment={"GLUE_JOB_NAME": job.job_name},
            timeout=Duration.seconds(30),
        )
        trigger.add_to_role_policy(
            iam.PolicyStatement(
                actions=["glue:StartJobRun"], resources=[job.job_arn]
            )
        )

        events.Rule(
            self, "OnOrderUpload",
            description="Start the ETL job when a CSV lands in orders/",
            event_pattern=events.EventPattern(
                source=["aws.s3"],
                detail_type=["Object Created"],
                detail={
                    "bucket": {"name": [raw.bucket_name]},
                    "object": {"key": {"prefix": ["orders/"]}},
                },
            ),
        ).add_target(trigger)

        CfnOutput(self, "RawBucketName", value=raw.bucket_name)
        CfnOutput(self, "CuratedBucketName", value=curated.bucket_name)
        CfnOutput(self, "AlertsTopicArn", value=topic.topic_arn)
```

Three details worth noticing:

- **`glue.Code.from_asset("glue_job.py")`** — CDK uploads the script for you. No bootstrap `aws s3 cp` step, no drift between repo and deployed code.
- **`job.on_success(...)` / `job.on_failure(...)`** — the L2 construct creates the EventBridge rules matching the job's terminal states. You never hand-write a Glue event pattern.
- **`auto_delete_objects=True`** — because a pipeline demo that leaves buckets full of data behind is a pipeline demo that costs you money next month.

`app.py`:

```python
#!/usr/bin/env python3
import aws_cdk as cdk

from orders_pipeline.orders_pipeline_stack import OrdersPipelineStack

app = cdk.App()
OrdersPipelineStack(
    app,
    "OrdersPipeline",
    env=cdk.Environment(region="ap-south-1"),  # account comes from your CLI creds
)
app.synth()
```

`cdk.json`:

```json
{
  "app": "python3 app.py"
}
```

`requirements.txt`:

```
aws-cdk-lib>=2.270.0
constructs>=10.0.0
```

## Step 4 — Deploy

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

cdk bootstrap     # one-time per account/region: creates the asset bucket + roles
cdk deploy        # ~5 minutes
```

Before the pipeline can email you, subscribe your address to the SNS topic: **SNS console → PipelineAlerts → Create subscription → Email** (then confirm from your inbox).

## Step 5 — Fire it

`sample-orders.csv`:

```csv
order_id,customer_id,amount,status,order_date
1001,CUST-42,19.99,shipped,2026-12-01
1002,CUST-17,149.50,pending,2026-12-02
1003,CUST-42,9.99,shipped,2026-12-03
1004,CUST-88,250.00,cancelled,2026-12-03
1005,CUST-17,75.25,shipped,2026-12-04
```

Upload it — the whole chain reacts:

```bash
RAW=$(aws cloudformation describe-stacks --stack-name OrdersPipeline \
  --query "Stacks[0].Outputs[?OutputKey=='RawBucketName'].OutputValue" --output text)

aws s3 cp sample-orders.csv s3://$RAW/orders/
```

Watch it happen:

```bash
# 1. Lambda logs — "Started Glue run jr_xxxx for s3://..."
aws logs describe-log-groups --log-group-name-prefix "/aws/lambda/" \
  --query "logGroups[?contains(logGroupName, 'TriggerFn')].logGroupName"
# then tail that group, or use the Lambda console → TriggerFn → Monitor tab

# 2. Glue run status
aws glue get-job-runs --job-name orders-etl \
  --query "JobRuns[0].{State:JobRunState,Started:StartedOn}"

# 3. Your inbox — an SNS email a few minutes later
```

If the job fails (bad CSV, say), the `on_failure` rule emails you instead. Same pipeline, both outcomes covered.

## Step 6 — Query it with Athena

Open the Athena query editor and run (the `orders_db` database already exists — CDK created it):

```sql
CREATE TABLE IF NOT EXISTS orders_db.orders (
  order_id     string,
  customer_id  string,
  amount       double,
  status       string,
  order_date   date,
  processed_at timestamp
)
STORED AS PARQUET
LOCATION 's3://<YOUR-CURATED-BUCKET>/orders/';

SELECT status,
       count(*)              AS orders,
       round(sum(amount), 2) AS revenue
FROM orders_db.orders
GROUP BY status
ORDER BY revenue DESC;
```

Seconds to first result — because the processing already happened when the file landed.

## What does this cost?

| Item | Configuration | Demo cost |
|---|---|---|
| Glue Spark | G.1X × 10 workers (construct default), ~4 min run | ~$0.25–0.35 **per run** |
| Lambda | a few invocations | free tier (1M requests/mo) |
| EventBridge | a handful of events | ~$0.00 |
| SNS email | 1–2 messages | fractions of a cent |
| S3 + Athena | KBs of data | pennies (Athena is $5/TB scanned) |
| **Total** | | **well under $0.50** |

The Glue workers are the only real cost driver. For small files, the `workerConfiguration` prop can dial the job down from the 10-worker default — and in production you'd right-size from the run metrics, not guess.

## Cleanup (the one gotcha)

CloudFormation refuses to delete a **non-empty** Glue database — and the Athena table you created lives inside it. So:

```sql
-- in Athena first:
DROP TABLE orders_db.orders;
```

```bash
# then:
cdk destroy   # buckets empty themselves (auto_delete_objects) before deletion
```

## Takeaways

- **Event-driven ≠ complicated.** S3 → EventBridge → Lambda → Glue is four managed services and ~100 lines of CDK.
- **The L2 constructs earn their keep.** `Code.from_asset` and `on_success`/`on_failure` removed the two most error-prone parts (script uploading, event patterns).
- **Pass data context through job arguments** (`--INPUT_KEY`) so one job definition serves every file that lands.
- **Cost discipline is part of the pipeline.** `auto_delete_objects`, short log retention, and a `cdk destroy` habit.

**Where to go next:** a Glue Crawler for schema evolution, Step Functions for multi-step orchestration with retries, partitioning curated data by `order_date`, streaming variants with Kinesis Data Firehose, and Glue Workflows to chain jobs.

*Inspired by the AWS workshop "Building Event-Driven Data Pipelines on AWS Glue" — rebuilt here as a single-stack CDK project with notifications and Athena.*