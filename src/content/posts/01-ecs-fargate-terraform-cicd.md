---
title: "From Dockerfile to Zero-Downtime on ECS Fargate: A Complete DevOps Project with Terraform and GitHub Actions"
description: "Containerize a Python API, provision ECS Fargate with Terraform, and ship it with an OIDC GitHub Actions pipeline \u2014 no long-lived keys, real zero-downtime deploys, and honest cost math."
date: 2026-08-28
category: "devops"
tags: ["aws", "devops", "terraform", "ecs", "python"]
readTime: "11 min read"
---
Most AWS tutorials end at "here is how to launch a container." This one starts there — and then does what a platform engineer actually does: provisions everything as code, wires up a CI/CD pipeline **without storing a single long-lived key**, proves the deploy is truly zero-downtime, and breaks down what the whole setup costs before you tear it down.

By the end you will have a working project in your GitHub repo that you can demo, extend, and delete without a bill-shaped surprise.

## What we'll build

A small but complete delivery pipeline for a Python API:

- **The app** — a FastAPI "Task API" (deliberately tiny; the point is the pipeline, not the business logic)
- **The image** — a hardened Dockerfile running as a non-root user
- **The infrastructure** — VPC, ECR, ECS Fargate cluster, Application Load Balancer, auto scaling, and CloudWatch Logs — all in **Terraform**
- **The pipeline** — GitHub Actions that authenticate to AWS via **OIDC** (no secrets in your repo), build, push, and trigger a zero-downtime ECS deployment
- **The proof** — a `curl` loop that shows zero failed requests while we deploy, plus a rollback path

```
                          Internet
                             │
                             ▼
                       ┌───────────┐
                       │    ALB    │  :80 — health check on /health
                       └─────┬─────┘
                             │ 8000 (security group: ALB → tasks only)
               ┌─────────────┴─────────────┐
               ▼                           ▼
         ┌───────────┐               ┌───────────┐
         │  Fargate  │               │  Fargate  │   0.5 vCPU / 1 GB each
         │  Task 1   │               │  Task 2   │   auto-scales 2 → 6 on CPU
         └─────┬─────┘               └─────┬─────┘
               │                           │
               ▼                           ▼
         CloudWatch Logs  ◄────────  (single log group)

   GitHub Actions ──OIDC──► AWS   (no stored keys)
        │ build & push
        ▼
   ECR repository  (latest + immutable <git-sha> tags)
```

**Prerequisites**

- An AWS account and the CLI configured (`aws sts get-caller-identity` works)
- Terraform ≥ 1.5, Docker, and a GitHub repo you can push to
- Roughly 45 minutes (the ALB takes ~8–10 minutes to provision)

<div class="cl ci"><span class="ico">ℹ️</span><span><strong>Region note:</strong> examples use <code>ap-south-1</code> (Mumbai). Swap the <code>aws_region</code> variable for anything else — all services used here are widely available.</span></div>

## Project layout

```
task-api/
├── app/
│   └── main.py            # FastAPI app
├── requirements.txt
├── Dockerfile
├── .dockerignore
└── infra/
    ├── versions.tf        # provider + backend config
    ├── variables.tf
    ├── main.tf            # all infrastructure
    └── outputs.tf
```

## Step 1 — The app

`app/main.py` — a minimal API with a health endpoint (the load balancer and the container both use it):

```python
from datetime import datetime, timezone
from uuid import uuid4

from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Task API")

TASKS: dict[str, dict] = {}  # in-memory for the demo — swap in DynamoDB later


class TaskIn(BaseModel):
    title: str


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/tasks")
def list_tasks():
    return list(TASKS.values())


@app.post("/tasks", status_code=201)
def create_task(task: TaskIn):
    row = {
        "id": str(uuid4()),
        "title": task.title,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    TASKS[row["id"]] = row
    return row
```

`requirements.txt`:

```
fastapi>=0.115
uvicorn[standard]>=0.32
```

`Dockerfile` — note the non-root user and the built-in health check:

```dockerfile
FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/

RUN useradd --create-home appuser
USER appuser

EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')" || exit 1

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

`.dockerignore`:

```
.git
.venv
__pycache__
infra/
*.md
```

Test it locally before touching AWS:

```bash
docker build -t task-api .
docker run -p 8000:8000 task-api
curl localhost:8000/health   # {"status":"ok"}
```

## Step 2 — The infrastructure (Terraform)

`infra/versions.tf`:

```hcl
terraform {
  required_version = ">= 1.5"
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 6.0"
    }
    tls = {
      source  = "hashicorp/tls"
      version = "~> 4.0"
    }
  }
}

provider "aws" {
  region = var.aws_region
}
```

`infra/variables.tf`:

```hcl
variable "aws_region" {
  type    = string
  default = "ap-south-1"
}

variable "project" {
  type    = string
  default = "task-api"
}

variable "github_repo" {
  description = "GitHub repo allowed to deploy, e.g. octocat/task-api"
  type        = string
}

variable "task_count" {
  type    = number
  default = 2
}
```

`infra/main.tf` — the whole environment in one readable file:

```hcl
# ---------- VPC (demo trade-off: public subnets only, no NAT cost) ----------
module "vpc" {
  source  = "terraform-aws-modules/vpc/aws"
  version = "~> 5.0"

  name = "${var.project}-vpc"
  cidr = "10.0.0.0/16"

  azs                    = ["${var.aws_region}a", "${var.aws_region}b"]
  public_subnets         = ["10.0.1.0/24", "10.0.2.0/24"]
  map_public_ip_on_launch = true

  enable_nat_gateway   = false # tasks sit in public subnets — fine for a demo
  enable_dns_hostnames = true
}

# ---------- ECR ----------
resource "aws_ecr_repository" "app" {
  name                 = var.project
  image_tag_mutability = "MUTABLE" # we use a moving "latest" tag for the demo

  image_scanning_configuration {
    scan_on_push = true
  }

  force_delete = true # so `terraform destroy` works after the demo
}

# ---------- CloudWatch Logs ----------
resource "aws_cloudwatch_log_group" "api" {
  name              = "/ecs/${var.project}"
  retention_in_days = 7
}

# ---------- IAM: ECS task execution role ----------
resource "aws_iam_role" "execution" {
  name = "${var.project}-execution"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Action    = "sts:AssumeRole"
      Effect    = "Allow"
      Principal = { Service = "ecs-tasks.amazonaws.com" }
    }]
  })
}

resource "aws_iam_role_policy_attachment" "execution" {
  role       = aws_iam_role.execution.name
  policy_arn = "arn:aws:iam::aws:policy/service-role/AmazonECSTaskExecutionRolePolicy"
}

# ---------- ECS cluster + task definition ----------
resource "aws_ecs_cluster" "main" {
  name = "${var.project}-cluster"
}

resource "aws_ecs_task_definition" "api" {
  family                   = "${var.project}-api"
  cpu                      = 512 # 0.5 vCPU
  memory                   = 1024 # 1 GB
  requires_compatibilities = ["FARGATE"]
  network_mode             = "awsvpc"
  execution_role_arn       = aws_iam_role.execution.arn

  container_definitions = jsonencode([{
    name      = "api"
    image     = "${aws_ecr_repository.app.repository_url}:latest"
    essential = true

    portMappings = [{
      containerPort = 8000
      protocol      = "tcp"
    }]

    logConfiguration = {
      logDriver = "awslogs"
      options = {
        "awslogs-group"         = aws_cloudwatch_log_group.api.name
        "awslogs-region"        = var.aws_region
        "awslogs-stream-prefix" = "api"
      }
    }
  }])
}

# ---------- Security groups ----------
resource "aws_security_group" "alb" {
  name_prefix = "${var.project}-alb-"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

resource "aws_security_group" "service" {
  name_prefix = "${var.project}-svc-"
  vpc_id      = module.vpc.vpc_id

  ingress {
    from_port       = 8000
    to_port         = 8000
    protocol        = "tcp"
    security_groups = [aws_security_group.alb.id] # only the ALB may reach tasks
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# ---------- ALB + target group ----------
resource "aws_lb" "api" {
  name               = "${var.project}-alb"
  load_balancer_type = "application"
  subnets            = module.vpc.public_subnets
  security_groups    = [aws_security_group.alb.id]
}

resource "aws_lb_target_group" "api" {
  name        = "${var.project}-tg"
  port        = 8000
  protocol    = "HTTP"
  vpc_id      = module.vpc.vpc_id
  target_type = "ip"

  health_check {
    path                = "/health"
    matcher             = "200"
    interval            = 30
    healthy_threshold   = 2
    unhealthy_threshold = 3
  }
}

resource "aws_lb_listener" "http" {
  load_balancer_arn = aws_lb.api.arn
  port              = 80
  protocol          = "HTTP"

  default_action {
    type             = "forward"
    target_group_arn = aws_lb_target_group.api.arn
  }
}

# ---------- ECS service (zero-downtime settings) ----------
resource "aws_ecs_service" "api" {
  name            = "${var.project}-api"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = var.task_count
  launch_type     = "FARGATE"

  # Keep old tasks healthy until the new ones pass checks — this is the
  # single most important pair of settings for zero-downtime deploys.
  deployment_minimum_healthy_percent = 100
  deployment_maximum_percent         = 200

  # If new tasks never become healthy, roll the deployment back automatically.
  deployment_circuit_breaker {
    enable   = true
    rollback = true
  }

  network_configuration {
    subnets          = module.vpc.public_subnets
    security_groups  = [aws_security_group.service.id]
    assign_public_ip = true
  }

  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 8000
  }

  depends_on = [aws_lb_listener.http]
}

# ---------- Auto scaling ----------
resource "aws_appautoscaling_target" "ecs" {
  max_capacity       = 6
  min_capacity       = var.task_count
  resource_id        = "service/${aws_ecs_cluster.main.name}/${aws_ecs_service.api.name}"
  scalable_dimension = "ecs:service:DesiredCount"
  service_namespace  = "ecs"
}

resource "aws_appautoscaling_policy" "cpu" {
  name               = "${var.project}-cpu-target"
  policy_type        = "TargetTrackingScaling"
  resource_id        = aws_appautoscaling_target.ecs.resource_id
  scalable_dimension = aws_appautoscaling_target.ecs.scalable_dimension
  service_namespace  = aws_appautoscaling_target.ecs.service_namespace

  target_tracking_scaling_policy_configuration {
    predefined_metric_type = "ECSCpuUtilization"
    target_value           = 50

    scale_in_cooldown  = 300
    scale_out_cooldown = 60
  }
}

# ---------- GitHub Actions OIDC (no long-lived keys) ----------
data "tls_certificate" "github" {
  url = "https://token.actions.githubusercontent.com/.well-known/jwks"
}

resource "aws_iam_openid_connect_provider" "github" {
  url             = "https://token.actions.githubusercontent.com"
  client_id_list  = ["sts.amazonaws.com"]
  thumbprint_list = [data.tls_certificate.github.certificates[0].sha1_fingerprint]
}

resource "aws_iam_role" "github_deploy" {
  name = "${var.project}-github-deploy"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Effect    = "Allow"
      Principal = { Federated = aws_iam_openid_connect_provider.github.arn }
      Action    = "sts:AssumeRoleWithWebIdentity"
      Condition = {
        StringEquals = {
          "token.actions.githubusercontent.com:aud" = "sts.amazonaws.com"
        }
        StringLike = {
          # Only workflows from THIS repo can assume the role
          "token.actions.githubusercontent.com:sub" = "repo:${var.github_repo}:*"
        }
      }
    }]
  })
}

resource "aws_iam_role_policy" "github_deploy" {
  name = "deploy"
  role = aws_iam_role.github_deploy.id

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid    = "EcrPush"
        Effect = "Allow"
        Action = [
          "ecr:GetAuthorizationToken",
          "ecr:BatchCheckLayerAvailability",
          "ecr:InitiateLayerUpload",
          "ecr:UploadPart",
          "ecr:CompleteLayerUpload",
          "ecr:PutImage"
        ]
        Resource = "*" # GetAuthorizationToken does not support resource-level scoping
      },
      {
        Sid    = "EcrReadRepo"
        Effect = "Allow"
        Action = ["ecr:DescribeImages", "ecr:BatchGetImage"]
        Resource = aws_ecr_repository.app.arn
      },
      {
        Sid    = "EcsDeploy" # scope to cluster/service ARNs in production
        Effect = "Allow"
        Action = ["ecs:DescribeServices", "ecs:UpdateService", "ecs:DescribeTasks"]
        Resource = "*"
      },
      {
        Sid    = "PassTaskRole"
        Effect = "Allow"
        Action = "iam:PassRole"
        Resource = aws_iam_role.execution.arn
      }
    ]
  })
}
```

`infra/outputs.tf`:

```hcl
output "alb_dns_name" {
  value = aws_lb.api.dns_name
}

output "ecr_repository_url" {
  value = aws_ecr_repository.app.repository_url
}

output "github_deploy_role_arn" {
  value = aws_iam_role.github_deploy.arn
}

output "ecs_cluster" {
  value = aws_ecs_cluster.main.name
}

output "ecs_service" {
  value = aws_ecs_service.api.name
}
```

## Step 3 — Apply, then do the first deploy manually

```bash
cd infra
terraform init
terraform apply -var="github_repo=YOUR_GITHUB_USER/task-api"
```

Heads-up: the service will report it **can't pull the image** — expected! The ECR repository exists but is still empty. ECS keeps retrying while we publish the first image. (~10 minutes for the ALB.)

Push the first image and force a deployment:

```bash
REGION=ap-south-1
ECR=$(terraform output -raw ecr_repository_url)
CLUSTER=$(terraform output -raw ecs_cluster)
SERVICE=$(terraform output -raw ecs_service)

aws ecr get-login-password --region $REGION | \
  docker login --username AWS --password-stdin $ECR

cd ..
docker build -t $ECR:latest .
docker push $ECR:latest

aws ecs update-service --cluster $CLUSTER --service $SERVICE \
  --force-new-deployment --region $REGION
aws ecs wait services-stable --cluster $CLUSTER --service $SERVICE --region $REGION

curl http://$(terraform output -raw alb_dns_name)/health
# {"status":"ok"}  🎉
```

## Step 4 — Automate with GitHub Actions (OIDC, no keys)

Add the role ARN as a repository secret: **Settings → Secrets and variables → Actions → `DEPLOY_ROLE_ARN`** (value: `terraform output -raw github_deploy_role_arn`).

`.github/workflows/deploy.yml`:

```yaml
name: build-and-deploy

on:
  push:
    branches: [main]

env:
  AWS_REGION: ap-south-1
  ECR_REPOSITORY: task-api
  ECS_CLUSTER: task-api-cluster
  ECS_SERVICE: task-api-api

permissions:
  id-token: write # required for OIDC federation
  contents: read

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Configure AWS credentials (OIDC — nothing to steal)
        uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: ${{ secrets.DEPLOY_ROLE_ARN }}
          aws-region: ${{ env.AWS_REGION }}

      - name: Login to Amazon ECR
        uses: aws-actions/amazon-ecr-login@v2
        id: ecr

      - name: Build and push image (latest + immutable sha tag)
        run: |
          IMAGE="${{ steps.ecr.outputs.registry }}/$ECR_REPOSITORY"
          docker build -t "$IMAGE:latest" -t "$IMAGE:${{ github.sha }}" .
          docker push "$IMAGE:latest"
          docker push "$IMAGE:${{ github.sha }}"

      - name: Force new ECS deployment (zero-downtime)
        run: |
          aws ecs update-service \
            --cluster "$ECS_CLUSTER" \
            --service "$ECS_SERVICE" \
            --force-new-deployment \
            --region "$AWS_REGION"
          aws ecs wait services-stable \
            --cluster "$ECS_CLUSTER" \
            --service "$ECS_SERVICE" \
            --region "$AWS_REGION"
```

Why OIDC matters: there is **no `AWS_ACCESS_KEY_ID` in your repo at all**. GitHub mints a short-lived token, AWS exchanges it for credentials scoped to a role that only your repo can assume. If someone forks your repo and steals the workflow, they get nothing.

## Step 5 — Prove it's zero-downtime

Open two terminals. In the first, hammer the health endpoint:

```bash
ALB=$(cd infra && terraform output -raw alb_dns_name)
while true; do
  curl -s -o /dev/null -w "%{http_code} " http://$ALB/health
  sleep 1
done
```

In the second, change something trivial (`return {"status": "ok", "version": "v2"}`), commit, and push to `main`.

You will see `200 200 200 ...` with **no gaps**. Why it works:

1. `deployment_minimum_healthy_percent = 100` — ECS refuses to shrink the old fleet until every new task passes its health check.
2. The ALB only routes to targets that pass `/health`, and drains connections from old tasks before deregistering them.
3. `deployment_circuit_breaker` — if the new tasks never come up, ECS rolls the deployment back by itself.

## Step 6 — Rollback

- **Automatic:** a broken release trips the circuit breaker and rolls back.
- **Manual, to a previous commit:** every image is also tagged with its git SHA, so you can re-point `latest`:

```bash
PREV_SHA=<sha-of-last-good-commit>
docker pull $ECR:$PREV_SHA
docker tag  $ECR:$PREV_SHA $ECR:latest
docker push $ECR:latest
aws ecs update-service --cluster $CLUSTER --service $SERVICE \
  --force-new-deployment --region $REGION
```

<div class="cl ct"><span class="ico">💡</span><span><strong>Production upgrade:</strong> instead of a moving <code>latest</code> tag, have CI render and register an immutable task-definition revision per commit (<code>aws-actions/amazon-ecs-render-task-definition</code> + <code>amazon-ecs-deploy-task-definition</code> do this in two steps), and let Terraform own everything else. Same concepts, stronger guarantees.</span></div>

## What does this cost?

Reference pricing (us-east-1; ap-south-1 is in the same ballpark):

| Item | Configuration | Monthly (24/7) |
|---|---|---|
| Fargate | 2 tasks × (0.5 vCPU, 1 GB) ≈ $0.0247/hr each | ~$36 |
| Application Load Balancer | 1 ALB + light LCU usage | ~$18 |
| ECR storage | < 1 GB | ~$0.10 |
| CloudWatch Logs | 7-day retention | ~$0.50 |
| **Total** | | **~$55** |

Running only weekday evenings? Fargate drops to ~$12/month — the ALB (~$18) is your floor. The biggest demo savings: **no NAT Gateway** (we skipped it with public-subnet tasks), which would otherwise add ~$32/month plus per-GB charges.

## Cleanup (do this!)

```bash
cd infra
terraform destroy -var="github_repo=YOUR_GITHUB_USER/task-api"
```

`force_delete = true` on the ECR repo means destroy actually completes. Confirm in the console that the ALB and ECS service are gone — those are the two services that quietly bill.

## Takeaways

- Zero-downtime is **two Terraform numbers** (`100` / `200`) plus a health check — not a framework.
- OIDC federation removes the hardest part of CI/CD security (key management) in ~20 lines of HCL.
- A circuit breaker turns "the deploy is on fire" into "the deploy rolled itself back."
- Tag images with both `latest` (for the demo loop) and the git SHA (for rollback and forensics).

**Where to go next:** private subnets + VPC endpoints for ECR/Logs, DynamoDB or RDS for real persistence, blue/green deploys with CodeDeploy, a billing alarm on day one, and WAF in front of the ALB.

*Inspired by the "Deploy and Scale Web Applications on Amazon ECS" AWS workshop — extended here into a full Terraform + GitHub Actions delivery pipeline.*