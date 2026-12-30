---
title: "Stop Overpaying for AWS: The Cost Optimization Stack That Actually Works"
description: "Most AWS bills carry waste in a few predictable places \u2014 idle resources, oversized instances, On-Demand pricing for steady workloads, and storage nobody ever tiered. Here's the stack I use to find and kill that waste, in the order that pays off fastest."
date: 2026-12-29
category: "cloud"
tags: ["aws", "finops", "cost-optimization", "cloudwatch"]
featured: true
readTime: "13 min read"
---
<style>*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--bg:#0a0a0a;--bg2:#111;--bg3:#161616;--border:#222;--border2:#2a2a2a;--accent:#00ff88;--accent2:#00ccff;--accent3:#ff6b35;--muted:#555;--text:#d4d4d4;--dim:#888;--white:#f0f0f0;--mono:'JetBrains Mono',monospace;--sans:'Space Grotesk',sans-serif}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:var(--sans);font-size:15px;line-height:1.8}
a{color:inherit;text-decoration:none}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
body::before{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,.025) 2px,rgba(0,0,0,.025) 4px);pointer-events:none;z-index:9999}
.page{display:grid;grid-template-columns:240px 1fr 220px;max-width:1400px;margin:0 auto;min-height:100vh}
.sl{border-right:1px solid var(--border);padding:2rem 1.5rem;position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column}
.sr{border-left:1px solid var(--border);padding:2rem 1.5rem;position:sticky;top:0;height:100vh;overflow-y:auto}
.logo{font-family:var(--mono);font-size:.95rem;color:var(--accent);font-weight:700;margin-bottom:2rem;display:flex;align-items:center;gap:.4rem}
.logo span{color:var(--dim)}
nav{display:flex;flex-direction:column;gap:.2rem;margin-bottom:auto}
nav a{font-family:var(--mono);font-size:.78rem;color:var(--dim);padding:.4rem .6rem;border-radius:4px;display:flex;align-items:center;transition:all .15s}
nav a::before{content:'> ';color:var(--muted)}
nav a:hover{color:var(--accent);background:rgba(0,255,136,.05)}
nav a:hover::before{color:var(--accent)}
.sf{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:.4rem}
.sf a{font-family:var(--mono);font-size:.7rem;color:var(--dim);transition:color .15s}
.sf a:hover{color:var(--accent)}
.sb{display:inline-flex;align-items:center;gap:.4rem;font-family:var(--mono);font-size:.68rem;color:var(--dim);margin-top:1.2rem}
.sd{width:6px;height:6px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite;flex-shrink:0}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}
article{padding:3rem 3.5rem;min-width:0;animation:fu .5s ease both}
@keyframes fu{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.bl{font-family:var(--mono);font-size:.72rem;color:var(--dim);display:inline-flex;align-items:center;gap:.4rem;margin-bottom:2rem;transition:color .15s;padding:.3rem .6rem;border:1px solid var(--border);border-radius:4px}
.bl:hover{color:var(--accent);border-color:rgba(0,255,136,.3)}
.ph{margin-bottom:2.5rem;padding-bottom:2rem;border-bottom:1px solid var(--border)}
.mb{display:flex;align-items:center;gap:.6rem;margin-bottom:1rem;flex-wrap:wrap}
.b{font-family:var(--mono);font-size:.62rem;text-transform:uppercase;letter-spacing:.1em;padding:.2rem .5rem;border-radius:2px}
.bc{color:var(--accent2);background:rgba(0,204,255,.08);border:1px solid rgba(0,204,255,.2)}
.bf{color:var(--accent);background:rgba(0,255,136,.08);border:1px solid rgba(0,255,136,.2)}
.bd,.bt{font-family:var(--mono);font-size:.68rem;color:var(--dim)}
.ds{color:var(--muted);font-size:.6rem}
h1.pt{font-size:2rem;font-weight:700;color:var(--white);line-height:1.2;margin-bottom:1rem;letter-spacing:-.03em}
.ps{font-size:.95rem;color:var(--dim);max-width:640px;line-height:1.65}
.ar{display:flex;align-items:center;gap:.75rem;margin-top:1.5rem}
.av{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.7rem;font-weight:700;color:var(--bg);flex-shrink:0}
.an{font-size:.82rem;font-weight:600;color:var(--white)}
.ao{font-family:var(--mono);font-size:.65rem;color:var(--muted)}
.tb{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:1rem}
.tg{font-family:var(--mono);font-size:.65rem;color:var(--muted);background:var(--bg3);border:1px solid var(--border);padding:.2rem .5rem;border-radius:2px}
.prose{max-width:760px}
.prose h2{font-size:1.3rem;font-weight:700;color:var(--white);margin:2.5rem 0 1rem;padding-left:.75rem;border-left:3px solid var(--accent);letter-spacing:-.02em}
.prose h3{font-size:1.05rem;font-weight:600;color:var(--white);margin:2rem 0 .75rem;font-family:var(--mono)}
.prose p{margin-bottom:1.1rem;color:var(--text);font-size:.93rem}
.prose ul,.prose ol{margin:0 0 1.1rem 1.5rem;color:var(--text);font-size:.93rem}
.prose li{margin-bottom:.4rem}
.prose strong{color:var(--white);font-weight:600}
.prose a{color:var(--accent2);border-bottom:1px solid rgba(0,204,255,.3);transition:color .15s,border-color .15s}
.prose a:hover{color:var(--accent);border-color:var(--accent)}
.prose code{font-family:var(--mono);font-size:.82rem;background:var(--bg3);border:1px solid var(--border);padding:.15rem .35rem;border-radius:3px;color:var(--accent2)}
.tw{overflow-x:auto;margin:1.5rem 0;border:1px solid var(--border2);border-radius:6px}
.prose table{width:100%;border-collapse:collapse;font-size:.85rem}
.prose th{font-family:var(--mono);font-size:.68rem;text-transform:uppercase;letter-spacing:.08em;color:var(--dim);background:var(--bg2);text-align:left;padding:.7rem 1rem;border-bottom:1px solid var(--border2)}
.prose td{padding:.65rem 1rem;border-bottom:1px solid var(--border);vertical-align:top}
.prose tr:last-child td{border-bottom:none}
.prose td:first-child{font-family:var(--mono);font-size:.78rem;color:var(--accent);white-space:nowrap}
.cl{border-radius:6px;padding:1rem 1.25rem;margin:1.5rem 0;display:flex;gap:.75rem;align-items:flex-start;font-size:.88rem}
.ci{background:rgba(0,204,255,.06);border:1px solid rgba(0,204,255,.2);color:var(--dim)}
.cw{background:rgba(255,107,53,.06);border:1px solid rgba(255,107,53,.2);color:var(--dim)}
.ct{background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.2);color:var(--dim)}
.ico{font-size:1rem;flex-shrink:0;margin-top:.05rem}
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1rem;margin:1.5rem 0}
.sc{background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:1rem;text-align:center}
.sn{font-family:var(--mono);font-size:1.6rem;font-weight:700;color:var(--accent);line-height:1}
.sl2{font-size:.75rem;color:var(--dim);margin-top:.35rem}
.steps{list-style:none;margin:1.5rem 0 1.5rem 0 !important;counter-reset:st;display:flex;flex-direction:column;gap:.75rem}
.steps li{counter-increment:st;position:relative;padding:1rem 1.25rem 1rem 3.5rem;background:var(--bg2);border:1px solid var(--border);border-radius:6px;margin:0}
.steps li::before{content:counter(st,decimal-leading-zero);position:absolute;left:1.1rem;top:1rem;font-family:var(--mono);font-size:.8rem;font-weight:700;color:var(--accent)}
.tt{font-family:var(--mono);font-size:.65rem;color:var(--dim);text-transform:uppercase;letter-spacing:.12em;margin-bottom:.75rem}
.tl{list-style:none;padding:0;display:flex;flex-direction:column;gap:.2rem}
.tl li a{font-family:var(--mono);font-size:.72rem;color:var(--dim);display:block;padding:.25rem .5rem;border-radius:3px;border-left:2px solid var(--border);transition:all .15s;line-height:1.4}
.tl li a:hover,.tl li a.active{color:var(--accent);border-color:var(--accent);background:rgba(0,255,136,.04)}
.rt{font-family:var(--mono);font-size:.65rem;color:var(--dim);text-transform:uppercase;letter-spacing:.12em;margin:2rem 0 .75rem}
.rp{display:block;padding:.6rem .5rem;border-radius:4px;margin-bottom:.25rem;transition:background .15s}
.rp:hover{background:rgba(0,255,136,.04)}
.rc{font-family:var(--mono);font-size:.6rem;color:var(--accent2);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.2rem}
.rx{font-size:.78rem;color:var(--text);line-height:1.35}
.rpr{position:fixed;top:0;left:0;height:2px;background:var(--accent);z-index:1000;transition:width .1s}
@media(max-width:1200px){.page{grid-template-columns:220px 1fr}.sr{display:none}}
@media(max-width:768px){.page{grid-template-columns:1fr}.sl{display:none}article{padding:2rem 1.25rem}}</style>

Your AWS bill is not one number. It's a stack of decisions someone made — some on purpose, most by accident — and every one of them is reversible. The instances you're paying for but not using. The steady workload billed On-Demand because nobody got around to a commitment. The S3 bucket full of logs sitting in the most expensive storage class since 2023.

None of that requires a heroics project to fix. It requires looking, in the right order. Here's the order I use, from the fastest payback to the one that takes the most discipline.

<div class="sg">
  <div class="sc"><div class="sn">72%</div><div class="sl2">max Savings Plans discount</div></div>
  <div class="sc"><div class="sn">90%</div><div class="sl2">max Spot discount off On-Demand</div></div>
  <div class="sc"><div class="sn">40%</div><div class="sl2">better Graviton price-performance</div></div>
  <div class="sc"><div class="sn">20%</div><div class="sl2">gp3 vs gp2 storage saving</div></div>
</div>

<div class="cl ci"><span class="ico">ℹ️</span><span><strong>Every number below is a list price or an AWS-published figure</strong>, read off the public pricing pages in December 2026 for US East (N. Virginia). "Up to" means the ceiling, not your average — I flag where the real-world number is lower. Prices change and vary by Region.</span></div>

## Step 0: See where the money is going

You can't optimize what you can't see, and most teams can't see. Before you touch a single instance, turn on the two things that make the bill legible:

- **Cost allocation tags.** Tag everything — by team, environment, application, or whatever maps to who owns the spend. Untagged cost is unattributable cost, and unattributable cost never gets optimized. This is the single highest-leverage thing on the list and the one everyone skips.
- **Cost Explorer + the Cost and Usage Report (CUR).** Cost Explorer gives you the shape of the spend by service, account, and tag. CUR gives you the line-item detail behind it. If you only ever look at one dashboard, make it the one grouped by your tags — that's where the waste shows up.

<div class="ct"><span class="ico">💡</span><span>The rule I hold myself to: if a cost can't be traced to a tag, it can't be defended in a review. Tagging isn't FinOps bureaucracy — it's what makes every later step on this list possible.</span></div>

## Step 1: Kill the idle waste

This is the fastest payback on the list, because idle resources cost full price and produce nothing. The usual suspects:

- **Underutilized EC2.** Instances averaging single-digit CPU for weeks. I wrote a whole post on automating this — a Bash script that queries CloudWatch for 7-day CPU and memory averages, flags the underutilized ones, and emails the report every morning.
- **Unattached EBS volumes.** Disks orphaned when an instance was deleted. You keep paying for them. They're invisible in the console unless you filter for `available` state.
- **Stale Elastic IPs.** An EIP that isn't associated with a running instance is billed by the hour. Free money left on the table.
- **Idle load balancers and NAT gateways.** Both bill hourly plus per-GB, and both linger after the project that needed them is gone.

<div class="cw"><span class="ico">⚠️</span><span><strong>Don't delete on a hunch.</strong> An instance idle for 7 days might be idle for a reason — a seasonal batch, a DR standby, a quarterly report box. Measure over a window that covers the cycle, confirm with the owner, then act. The goal is to stop paying for waste, not to create an outage.</span></div>

## Step 2: Right-size to measured use

Once the idle stuff is gone, the next lever is instances that are running but oversized. Most estates are provisioned for a peak that moved elsewhere years ago, and nobody downsized because downsizing is scary.

It doesn't have to be. Pull 14–30 days of CPU, memory, and network utilization from CloudWatch, compare it to what the instance is sized for, and step down the family where there's headroom. AWS Compute Optimizer and Trusted Advisor will both suggest rightsizings from measured use — treat them as a shortlist, not a verdict, and validate against your real workload before you commit.

<div class="ct"><span class="ico">💡</span><span>Right-size the family <em>and</em> the architecture. An m5.xlarge running at 8% CPU might not want a smaller m5 — it might want to be a Lambda, a Fargate task, or a Graviton instance. The cheapest instance is the one you didn't need to run.</span></div>

## Step 3: Buy commitments for the steady base

This is where the biggest structural saving lives. If a workload runs 24/7 for a year or more, paying On-Demand is donating money. Savings Plans trade a commitment for a discount that applies automatically:

<div class="tw"><table>
  <thead><tr><th>Plan</th><th>Max discount</th><th>What it covers</th><th>The trade</th></tr></thead>
  <tbody>
    <tr><td>Compute Savings Plans</td><td>Up to 66%</td><td>EC2, Fargate, and Lambda, any family/size/Region/OS</td><td>Most flexible; commitment is an hourly $ spend</td></tr>
    <tr><td>EC2 Instance Savings Plans</td><td>Up to 72%</td><td>One instance family in one Region, any size/OS</td><td>Deeper discount; locked to family + Region</td></tr>
    <tr><td>Database Savings Plans</td><td>Up to 35%</td><td>RDS, Aurora, DynamoDB, ElastiCache</td><td>For the database layer</td></tr>
    <tr><td>SageMaker AI Savings Plans</td><td>Up to 64%</td><td>SageMaker AI usage</td><td>For ML workloads</td></tr>
  </tbody>
</table></div>

Here's the honesty most pricing pages skip: **"up to" is a ceiling you reach only at the extremes.** On a real m7i.large in us-east-1, a 1-year no-upfront Compute plan runs about 27% off On-Demand, and a 3-year no-upfront plan about 49% — not 66%. The deeper numbers need longer terms and upfront payment. Budget off the realistic figure, not the marketing one.

<div class="cw"><span class="ico">⚠️</span><span><strong>Only commit what you're sure you'll run.</strong> A Savings Plan is a 1–3 year hourly spend commitment whether the workload exists or not. Cover your stable baseline — the floor that's always on — and leave the spiky top on On-Demand or Spot. Over-committing is how a "saving" turns into a liability.</span></div>

## Step 4: Put the flexible work on Spot

For work that can tolerate an interruption, Spot is the deepest discount AWS lists — **up to 90% off On-Demand**, no commitment required. The catch is the one caveat: EC2 can reclaim the capacity with a two-minute warning.

That makes Spot wrong for your database and right for almost everything else. The workloads that fit: CI/CD runners, batch and data processing, containerized workers behind a queue, stateless web tiers behind an auto-scaling group, staging and test environments, and anything you can checkpoint.

<div class="ci"><span class="ico">ℹ️</span><span><strong>The real number is lower than 90%.</strong> Across nine common instance types in us-east-1, the Spot Instance Advisor shows 49–65% off, not 90% — and GPU types sit at the low end with the highest interruption risk. Check your specific instance type in the Advisor rather than trusting the headline. And note: Savings Plans don't cover Spot hours, so the two levers don't stack on the same usage.</span></div>

On average Spot is interrupted less than 5% of the time, and an instance EC2 interrupts in its first hour isn't charged for that hour. Design for interruption — stateless, checkpointed, behind a queue or an ASG — and Spot stops being scary and starts being the cheapest capacity you have.

## Step 5: Move to Graviton

If your workloads run on x86 EC2 and you haven't looked at Graviton, you're paying a tax for a processor architecture you don't need. AWS states Graviton-based instances deliver **up to 40% better price-performance** than equivalent non-Graviton instances — and up to 20% lower cost at list price.

Graviton4 (the M8g, R8g, C8g generation) is up to 30% faster than Graviton3 for the same vCPU count, and the newer R8g instances push up to 3x the vCPUs and memory of the previous generation. For most containerized and web workloads, the move is a re-platform — same code, ARM-based instance type — and the saving lands on the next bill.

<div class="ct"><span class="ico">💡</span><span>Graviton isn't free of effort: your build pipeline has to produce ARM artifacts, and a few x86-only dependencies will bite you. Start with the workloads you control end-to-end — containers and anything you compile yourself — and let the savings fund the migration of the rest.</span></div>

## Step 6: Tier the storage

Storage is where quiet, permanent waste accumulates, because nobody revisits a bucket after the first year. Two moves cover most of it.

### S3: stop paying Standard for cold data

S3 Standard is $0.023 per GB-month. The colder classes are 46–96% cheaper — but they charge for everything else (retrieval, minimum duration, minimum object size). The win is a lifecycle policy that moves data down as it cools:

<div class="tw"><table>
  <thead><tr><th>Storage class</th><th>Per GB-month</th><th>Minimum stay</th><th>Best for</th></tr></thead>
  <tbody>
    <tr><td>S3 Standard</td><td>$0.023</td><td>None</td><td>Data you read often</td></tr>
    <tr><td>Intelligent-Tiering</td><td>$0.023 → $0.00099</td><td>None</td><td>Access patterns you can't predict</td></tr>
    <tr><td>Standard-IA</td><td>$0.0125</td><td>30 days</td><td>Backups read about monthly</td></tr>
    <tr><td>Glacier Instant Retrieval</td><td>$0.004</td><td>90 days</td><td>Archive you need back in milliseconds</td></tr>
    <tr><td>Glacier Deep Archive</td><td>$0.00099</td><td>180 days</td><td>Compliance data read once a year</td></tr>
  </tbody>
</table></div>

If you genuinely don't know how often data gets read, Intelligent-Tiering moves objects automatically and charges no retrieval fee — you pay a small monitoring fee ($0.0025 per 1,000 objects) instead of guessing. For data with a known access pattern, a lifecycle rule from Standard to Standard-IA to Glacier is cheaper and more predictable.

### EBS: gp2 to gp3, in place

If your account is more than a couple of years old, some of your EBS volumes are still gp2. Switching to gp3 is **20% cheaper per GB** ($0.08 vs $0.10 in us-east-1), gives every volume 3,000 IOPS and 125 MiB/s regardless of size, and — the part that makes it a no-brainer — the change happens **while the volume stays attached and in use, with no downtime**. One `modify-volume` command.

<div class="cw"><span class="ico">⚠️</span><span>One catch: gp2 volumes between roughly 170 and 334 GiB can burst to 250 MiB/s, and gp3's baseline is 125 MiB/s. If your workload actually uses that throughput, provision it on gp3 (you pay $0.04 per extra MiB/s) — you'll still come out ahead, but check the real throughput before you assume the saving.</span></div>

## Step 7: Catch the spikes automatically

Everything above is about the steady state. The other half of the bill is the spike — the runaway Lambda, the auto-scaling group that never scaled down, the storage class that drifted. You don't catch those by looking at a dashboard; you catch them by being alerted.

**AWS Cost Anomaly Detection** uses machine learning to learn your spend patterns and flags deviations, running about three times a day. When it fires, it ranks up to ten root causes across service, account, Region, and usage type, each with a dollar estimate. And since June 2026, AI-powered cost investigation (via Amazon Q) will tell you in plain language whether the change was *usage-driven* (more resources at the same price) or *rate-driven* (same usage at a different price), and correlate usage-driven changes with the CloudTrail API calls and IAM identities behind them.

<div class="ct"><span class="ico">💡</span><span>Pair it with a budget alarm and a Cost Anomaly Detection alert routed to where your team actually looks — Slack or email, not a console page nobody opens. An alert with no owner is a log entry. The whole point is that the spike gets caught in hours, not at month-end.</span></div>

## Step 8: Keep it that way

Cost optimization isn't a project you finish; it's a habit you keep. The accounts drift back to waste the moment nobody's looking. Three things keep the bill honest:

1. **Tag at creation, not after.** Enforce tags through your IaC and a policy (AWS Config rule or SCP) so untagged resources get flagged or blocked. Untagged cost is waste-in-waiting.
1. **Review the idle report on a schedule.** The same script that found the waste last quarter will find it again. Make it a cron, not a crisis.
1. **Re-check commitments as the estate changes.** A Savings Plan that covered 80% of a year's usage covers a lot less once you've right-sized and moved to Spot. Re-baseline quarterly.

## Final thoughts

There's no single switch that halves an AWS bill. There's a stack — see the spend, kill the idle, right-size, commit the base, Spot the flexible, Graviton the compute, tier the storage, and let anomalies find you. Most of it is unglamorous: tags, lifecycle rules, a `modify-volume` command, an alert with an owner.

The teams that pay the least aren't the ones with the biggest FinOps tooling. They're the ones who look, in this order, and keep looking. Start with the tags today — everything else on this list depends on them.

## Sources

- [AWS Savings Plans](https://aws.amazon.com/savingsplans/) — Compute up to 66%, EC2 Instance up to 72%, Database up to 35%, SageMaker AI up to 64%
- [AWS Savings Plans User Guide: Compute vs EC2 Instance plans](https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-ris.html)
- [Amazon EC2 Spot pricing](https://aws.amazon.com/ec2/spot/pricing/) — up to 90% off On-Demand; [Spot Instance Advisor](https://aws.amazon.com/ec2/spot/instance-advisor/) for real per-type savings
- [AWS Well-Architected: Spot interruption frequency](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/select-the-best-pricing-model.html) — interrupted less than 5% of the time on average
- [AWS Compute Blog: Graviton price-performance](https://aws.amazon.com/blogs/compute/how-potential-performance-upside-with-aws-graviton-helps-reduce-your-costs-further/) — up to 40% better price-performance
- [Amazon EC2 R8g instances](https://aws.amazon.com/ec2/instance-types/r8g/) — Graviton4, up to 30% better performance than Graviton3
- [Amazon S3 pricing](https://aws.amazon.com/s3/pricing/) — storage class rates and retrieval fees
- [Amazon EBS: gp3 vs gp2](https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html) — gp3 20% lower price per GiB, 3,000 IOPS included
- [AWS Cost Anomaly Detection](https://aws.amazon.com/aws-cost-management/aws-cost-anomaly-detection/) — ML-based anomaly detection and root-cause analysis
- [AWS Cloud Financial Management Blog: AI-powered cost investigations](https://aws.amazon.com/blogs/aws-cloud-financial-management/introducing-ai-powered-cost-investigations-for-cost-anomalies/) — Amazon Q root-cause analysis (June 2026)
