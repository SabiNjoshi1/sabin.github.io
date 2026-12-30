---
title: "What's New with AWS \u2014 July 2026: The Month in Review"
description: "A themed roundup of every headline launch AWS shipped in July 2026 \u2014 back-to-back Anthropic model drops (Claude Sonnet 5 then Claude Opus 5), OpenAI's GPT-5.6 family on Bedrock, Graviton5 compute-optimized instances, up to 60% lower GPU management fees, and a wave of serverless and security releases. Every item links back to the original announcement."
date: 2026-08-01
category: "cloud"
tags: ["aws", "whats-new", "bedrock", "claude", "graviton5", "serverless", "roundup"]
featured: true
readTime: "12 min read"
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
.prose li{margin-bottom:.55rem}
.prose strong{color:var(--white);font-weight:600}
.prose a.lnk{color:var(--accent2);border-bottom:1px solid rgba(0,204,255,.25);transition:all .15s}
.prose a.lnk:hover{color:var(--accent);border-color:rgba(0,255,136,.4)}
.prose code{font-family:var(--mono);font-size:.82rem;background:var(--bg3);border:1px solid var(--border);padding:.15rem .35rem;border-radius:3px;color:var(--accent2)}
.prose pre{background:var(--bg2);border:1px solid var(--border2);border-radius:6px;padding:1.25rem 1.5rem;margin:1.5rem 0;overflow-x:auto}
.prose pre code{background:none;border:none;padding:0;font-size:.8rem;color:var(--text);line-height:1.7}
.cl{border-radius:6px;padding:1rem 1.25rem;margin:1.5rem 0;display:flex;gap:.75rem;align-items:flex-start;font-size:.88rem}
.ci{background:rgba(0,204,255,.06);border:1px solid rgba(0,204,255,.2);color:var(--dim)}
.cw{background:rgba(255,107,53,.06);border:1px solid rgba(255,107,53,.2);color:var(--dim)}
.ct{background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.2);color:var(--dim)}
.ico{font-size:1rem;flex-shrink:0;margin-top:.05rem}
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1rem;margin:1.5rem 0}
.sc{background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:1rem;text-align:center}
.sn{font-family:var(--mono);font-size:1.6rem;font-weight:700;color:var(--accent);line-height:1}
.sl2{font-size:.75rem;color:var(--dim);margin-top:.35rem}
/* launch item */
.li{background:var(--bg2);border:1px solid var(--border);border-left:3px solid var(--border2);border-radius:6px;padding:1rem 1.25rem;margin-bottom:.9rem;transition:border-color .15s}
.li:hover{border-left-color:var(--accent)}
.li h4{font-size:.95rem;font-weight:600;color:var(--white);margin-bottom:.4rem;font-family:var(--sans);display:flex;align-items:baseline;gap:.5rem;flex-wrap:wrap}
.li h4 a{color:var(--white);transition:color .15s}
.li h4 a:hover{color:var(--accent)}
.li p{font-size:.86rem;color:var(--dim);margin:0;line-height:1.6}
.li .src{font-family:var(--mono);font-size:.6rem;color:var(--accent2);text-transform:uppercase;letter-spacing:.08em;white-space:nowrap}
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

After June's AWS Summit fireworks, July 2026 settled into a steadier — but no less busy — rhythm. There was no single mega-event this month; instead, the story was a remarkable **Anthropic model cadence on AWS**, with Claude Sonnet 5 landing early in the month and the flagship **Claude Opus 5** arriving by month's end. Around that, AWS shipped OpenAI's GPT-5.6 family on Bedrock, its first Graviton5 compute-optimized instances, a meaningful **GPU cost cut**, and a deep bench of serverless, security, and developer-tooling launches.

Below is a roundup of the month's most notable launches, grouped by theme. Every item links straight to its original announcement.

<div class="cl ci"><span class="ico">ℹ️</span><div><strong>A note on scope.</strong> AWS pushes far more to its <em>What's New</em> feed than any single post can capture — often dozens of items a week, many of them regional expansions or incremental availability updates. This covers the headline, developer-relevant launches AWS itself highlighted in its weekly roundups for the month. For the exhaustive, item-by-item list, the canonical source is the <a class="lnk" href="https://aws.amazon.com/new/">What's New with AWS</a> page.</div></div>

<div class="sg">
  <div class="sc"><div class="sn">4</div><div class="sl2">weekly roundups</div></div>
  <div class="sc"><div class="sn">2</div><div class="sl2">new Claude models on AWS</div></div>
  <div class="sc"><div class="sn">60%</div><div class="sl2">lower GPU management fees</div></div>
  <div class="sc"><div class="sn">2</div><div class="sl2">new Local Zones</div></div>
</div>

## The Headline: Anthropic's Model Cadence on AWS

July bookended the month with two Claude launches — a capable new Sonnet at the start and the flagship Opus at the end.

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/claude-opus-5-aws/">Claude Opus 5 on AWS</a> <span class="src">bedrock</span></h4><p>Anthropic's most advanced Opus model yet, matching Claude Fable 5's top-tier intelligence in many domains at Opus-tier pricing. On Amazon Bedrock it ships with zero data retention (ZDR) enabled by default, and it's available through both Bedrock and Claude Platform on AWS.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/openai-gpt-5-6-sol-terra-and-luna-are-now-generally-available-on-amazon-bedrock/">OpenAI GPT-5.6 — Sol, Terra &amp; Luna on Bedrock</a> <span class="src">bedrock</span></h4><p>OpenAI's smartest family yet arrives on Bedrock's next-gen inference engine, spanning capability tiers from flagship reasoning (Sol) to balanced performance (Terra) to fast, cost-efficient inference (Luna) — all through the Responses API.</p></div>

## Agentic AI &amp; Model Tooling

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/introducing-claude-apps-gateway-for-aws/">Claude apps gateway for AWS</a> <span class="src">claude</span></h4><p>A self-hosted control plane giving organizations centralized control over access, cost, and policy for Claude Code and Claude Desktop. It connects to any OIDC identity provider, enforces managed settings on every request, routes inference to Bedrock or Claude Platform on AWS, and supports per-user and per-group spend caps.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/opensource/building-secure-ai-agents-at-scale-introducing-loom-for-aws/">Loom for AWS (open source)</a> <span class="src">open-source</span></h4><p>An open-source enterprise platform for building agents with Strands Agents and deploying them on Bedrock AgentCore Runtime — with a unified management UI, identity-provider integration, RBAC/ABAC multi-tenant security, automated cost-attribution tagging, and AWS Agent Registry integration.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-bedrock-agentcore-unified-observability-single-log-group/">Bedrock AgentCore — unified observability</a> <span class="src">agentcore</span></h4><p>Agent traces and prompts now land in the same CloudWatch log group as your agent's logs, so debugging a single invocation happens in one place — with fine-grained access control and CMK encryption at the individual agent level.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/sagemaker-studio-hugging-face-integration/">SageMaker Studio — one-click Hugging Face deployment</a> <span class="src">sagemaker</span></h4><p>Go from discovering a model on Hugging Face to customizing or deploying it in SageMaker Studio in a single click. New customers get a Studio environment in seconds; verified customers get default GPU access to G5, G6, and G4dn without quota requests.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/06/sagemakerai-inf-scale-out-time">SageMaker AI — faster inference scale-out</a> <span class="src">sagemaker</span></h4><p>Container image caching enables up to 2× faster end-to-end scaling for generative AI models during scale-out events.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/cloudwatch-coding-agent-insights/">Amazon CloudWatch — coding agent insights</a> <span class="src">cloudwatch</span></h4><p>Gives engineering leaders visibility into how AI coding tools drive value. It integrates with the Claude apps gateway to collect telemetry from Claude Code without extra instrumentation, and also supports Codex and GitHub Copilot — metrics built on OpenTelemetry.</p></div>

## Serverless &amp; Developer Experience

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/aws-lambda-prompt-coding-agents/">One-click Lambda setup prompt for coding agents</a> <span class="src">lambda</span></h4><p>A prompt that configures your coding agent with AWS Serverless skills and the Serverless MCP server, embedding best practices from the start — with install support for Claude Code, Kiro, Cursor, GitHub Copilot, Codex, Devin Desktop, and OpenCode.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/lambdadf-dotnet/">AWS Lambda durable execution SDK for .NET (GA)</a> <span class="src">lambda</span></h4><p>Build resilient, long-running workflows in C# with Lambda durable functions — no custom progress tracking or external orchestration. It checkpoints automatically and can pause for up to a year, ideal for payment pipelines, agent orchestration, and human-in-the-loop approvals.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/lambda-self-managed-code-storage/">Self-managed code storage on AWS Lambda</a> <span class="src">lambda</span></h4><p>Reference source code directly from your own S3 buckets without Lambda creating intermediate copies — removing code storage limits and cutting activation time after creates and updates.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/accelerate-your-infrastructure-deployments-by-up-to-4x-with-aws-cloudformation-express-mode/">AWS CloudFormation Express mode</a> <span class="src">cloudformation</span></h4><p>Up to 4× faster infrastructure deployment, so AI agents and developers get deployment confirmation in seconds and iterate faster — available in all commercial Regions at no additional cost.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/upgrade-amazon-eks-clusters-with-confidence-using-kubernetes-version-rollbacks/">Amazon EKS — Kubernetes version rollbacks</a> <span class="src">eks</span></h4><p>Reverse a cluster upgrade within seven days with no cluster rebuilds — turning Kubernetes version upgrades into a reversible, low-risk operation.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/aws-lambda-agent-setup.md">Amazon SQS turns 20</a> <span class="src">sqs</span></h4><p>Two decades on from its July 2006 public launch, SQS's core function — decoupling producers from consumers — remains the reason customers reach for it. A nice milestone for one of AWS's foundational services.</p></div>

## Compute &amp; Infrastructure

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/amazon-ec2-c9g-and-c9gd-instances-powered-by-aws-graviton5-processors-are-now-available/">Amazon EC2 C9g and C9gd — Graviton5 compute-optimized</a> <span class="src">ec2</span></h4><p>Up to 25% better compute performance than Graviton4 instances, a 5× larger cache, the fastest memory of any cloud processor instances, and local NVMe storage options (C9gd).</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-ecs-managed-instances-gpu-price/">EKS Auto Mode &amp; ECS Managed Instances — GPU fees down up to 60%</a> <span class="src">containers</span></h4><p>From July 1, management fees for accelerated instances drop: G-series down 35%, and P-series and AWS Trainium down 60%. The reductions apply automatically to existing clusters, no action required.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/aws-local-zone-athens-greece/">AWS Local Zone in Athens, Greece</a> <span class="src">infrastructure</span></h4><p>The second Local Zone in EMEA with Amazon S3 and EBS Local Snapshots support, letting you process and store data in-country (EC2 C7i/M7i/R7i, S3 One Zone-IA, EBS, ECS) with single-digit millisecond latency.</p></div>

## Storage, Data &amp; Analytics

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/s3-removes-30-day-transitions-standard-ia-one-zone-ia/">Amazon S3 — same-day transitions to Standard-IA and One Zone-IA</a> <span class="src">s3</span></h4><p>Transition objects to S3 Standard-IA and One Zone-IA the same day they're created, dropping the previous 30-day minimum — up to 40% lower storage cost for backups, log analytics, and compliance data that goes cold within hours.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-opensearch-service-optimized-log-analytics">Amazon OpenSearch Service — optimized for log analytics</a> <span class="src">opensearch</span></h4><p>A new engine purpose-built for log analytics delivers up to 4× better price-performance on internal benchmarks while keeping full-text search — aggregations and precise text search in one place.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-aurora-dsql-cdc-ga/">Amazon Aurora DSQL change data capture (GA)</a> <span class="src">aurora</span></h4><p>Stream insert/update/delete change events to Kinesis Data Streams to sync microservices, trigger Lambda, or deliver changes to S3, Redshift, and OpenSearch via Data Firehose — with zero impact on database performance and no infrastructure to manage.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-sagemaker-unified/">SageMaker Unified Studio — OpenSearch support</a> <span class="src">sagemaker</span></h4><p>Query and analyze OpenSearch search and log data alongside Redshift, S3, and relational sources in one governed environment — useful for correlating operational search data with transactional data.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/database/introducing-open-source-bulk-executor-for-amazon-dynamodb/">Open-source Bulk Executor for Amazon DynamoDB</a> <span class="src">dynamodb</span></h4><p>Run bulk operations across all items in a table — <code>count</code>, <code>find</code>, <code>delete</code>, <code>update</code> — with no custom code, even at large scale.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-cloudwatch-log-alarms/">Amazon CloudWatch — alarms from log queries</a> <span class="src">cloudwatch</span></h4><p>Create alarms directly on log query results and set thresholds in a single workflow, without first building metric filters or custom metrics.</p></div>

## Security &amp; Identity

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/aws-security-hub-network-scanning/">AWS Security Hub — Network Scanning</a> <span class="src">security-hub</span></h4><p>Probes your resources from the internet to detect actual reachability — discovering public IPs, VMs, and load balancers across AWS and Azure, identifying reachable ports and the services behind them, and correlating findings for broader risk. Included with Security Hub Essentials at no extra cost.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/06/aws-security-hub-supports-monitoring-microsoft-azure/">Security Hub extends to Microsoft Azure</a> <span class="src">security-hub</span></h4><p>Unified posture, vulnerability management, and response across both clouds — auto-discovering Azure VMs, container images, Function Apps, and identities, with AWS and Azure findings in the same prioritized view.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/security/introducing-oauth-support-for-aws-mcp-server/">OAuth support for AWS MCP Server</a> <span class="src">mcp</span></h4><p>Connect agents to the AWS MCP Server using browser-based OAuth with the same credentials you use for the Console or CLI — supporting IAM federation, IAM Identity Center, and short-lived tokens with automatic management, plus a non-interactive flow for headless use.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/automate-public-tls-certificate-issuance-with-acme-support-in-aws-certificate-manager/">ACM — ACME protocol support</a> <span class="src">acm</span></h4><p>AWS Certificate Manager now supports the ACME protocol, automating issuance and renewal of public TLS certificates with standard, widely adopted tooling.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-cognito-password-hash-import/">Amazon Cognito — import users with password hashes</a> <span class="src">cognito</span></h4><p>Include password hashes in CSV user imports so migrated users can sign in immediately with existing credentials, instead of resetting on first sign-in.</p></div>

## Customer Experience

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-connect-agentic-voice/">Amazon Connect — more natural agentic voice</a> <span class="src">connect</span></h4><p>Agentic voice experiences across 50+ languages with 100+ new voice options, adapting to a caller's tone and sentiment across voice and digital channels — so AI interactions sound more fluid in far more of the languages customers actually speak.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/07/amazon-workspaces-ai/">Amazon WorkSpaces for AI agents (GA)</a> <span class="src">workspaces</span></h4><p>AI agents can now securely access and operate desktop applications through managed WorkSpaces environments — no application modernization or custom integrations required.</p></div>

<div class="cl cw"><span class="ico">⚠️</span><div>A note on the model timeline: Claude Opus 5 (July 27) explicitly positions itself against <strong>Claude Fable 5</strong>, matching much of its intelligence at Opus-tier pricing with zero data retention on by default. Fable 5 itself had launched on Bedrock back in June before access was revoked under a US export-control directive — so Opus 5 effectively became the practical way to get near-Fable-5 capability on AWS this month. Also note the quarterly <strong>AWS Service Availability</strong> update landed July 6, moving several services (including Amazon Bedrock Agents, now "Agents Classic," Kendra, and Q Business) into maintenance.</div></div>

## The Month in a Paragraph

July 2026 was a model-cadence month for AWS. Where June had a Summit to anchor it, July's throughline was Anthropic: **Claude Sonnet 5** opened the month and the flagship **Claude Opus 5** closed it — the latter matching much of Fable 5's intelligence at Opus pricing with zero data retention by default — while OpenAI's **GPT-5.6 (Sol, Terra, Luna)** filled out the Bedrock catalog. The tooling around those models matured in step, with the self-hosted Claude apps gateway, the open-source Loom platform, unified AgentCore observability, and CloudWatch coding-agent insights. Underneath the AI layer, AWS kept shipping the fundamentals: the first Graviton5 **compute-optimized** C9g instances, a welcome **GPU management-fee cut** of up to 60%, Lambda durable execution for .NET, same-day S3-IA transitions, a log-optimized OpenSearch engine, Aurora DSQL CDC, and a broader Security Hub that now scans from the internet and reaches into Azure. No single blockbuster — just a deep, steady month that pushed both the frontier and the plumbing forward.
