---
title: "What's New with AWS \u2014 March 2026: The Month in Review"
description: "A themed roundup of every headline launch AWS shipped in March 2026 \u2014 Amazon S3's 20th birthday, the general availability of Route 53 Global Resolver, a deep wave of agentic-AI and Bedrock releases, faster Aurora and Lambda serverless, and the return of the AWS AI &amp; ML Scholars program. Every item links back to the original announcement."
date: 2026-04-01
category: "cloud"
tags: ["aws", "whats-new", "s3", "bedrock", "serverless", "agentic-ai", "roundup"]
featured: true
readTime: "11 min read"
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

After a blockbuster February, March 2026 kept up a steady pace — and opened with a moment worth pausing on: **Amazon S3 turned 20**. Around that milestone, AWS shipped the general availability of **Amazon Route 53 Global Resolver**, a dense run of agentic-AI and Amazon Bedrock releases, meaningful Aurora and AWS Lambda serverless improvements, and closed the month by reopening the **AWS AI &amp; ML Scholars** program to 100,000 learners.

Below is a roundup of the month's most notable launches, grouped by theme. Every item links straight to its original announcement.

<div class="cl ci"><span class="ico">ℹ️</span><div><strong>A note on scope.</strong> AWS pushes far more to its <em>What's New</em> feed than any single post can capture — often dozens of items a week, many of them regional expansions or incremental availability updates. This covers the headline, developer-relevant launches AWS itself highlighted in its weekly roundups for the month. For the exhaustive, item-by-item list, the canonical source is the <a class="lnk" href="https://aws.amazon.com/new/">What's New with AWS</a> page.</div></div>

<div class="sg">
  <div class="sc"><div class="sn">4</div><div class="sl2">weekly roundups</div></div>
  <div class="sc"><div class="sn">20 yrs</div><div class="sl2">Amazon S3</div></div>
  <div class="sc"><div class="sn">GA</div><div class="sl2">Route 53 Global Resolver</div></div>
  <div class="sc"><div class="sn">100K</div><div class="sl2">AI &amp; ML Scholars learners</div></div>
</div>

## Milestone: Amazon S3 Turns 20

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/twenty-years-of-amazon-s3-and-building-whats-next/">Twenty years of Amazon S3</a> <span class="src">s3</span></h4><p>Amazon S3 launched publicly on March 14, 2006. Two decades on, it stores more than 500 trillion objects, serves over 200 million requests per second across hundreds of exabytes, and has dropped to just over 2 cents per GB — roughly an 85% price reduction since launch.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/introducing-account-regional-namespaces-for-amazon-s3-general-purpose-buckets/">Account regional namespaces for S3 general purpose buckets</a> <span class="src">s3</span></h4><p>Create general purpose buckets in your own account regional namespace by appending your account's unique suffix, so your desired names are always reserved for your account. Enforce adoption org-wide with IAM and SCPs via the new <code>s3:x-amz-bucket-namespace</code> condition key.</p></div>

## Networking &amp; DNS

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-route-53-global-resolver/">Amazon Route 53 Global Resolver is now generally available</a> <span class="src">route-53</span></h4><p>An internet-reachable anycast DNS resolver that gives authorized clients DNS resolution of public and Route 53 private-hosted-zone domains from any location — not just inside a specific VPC or Region. GA across 30 Regions with IPv4/IPv6 support, DNS query filtering (including DNS tunneling, DGA, and now Dictionary DGA threats), and centralized query logging.</p></div>

## AI, Agents &amp; Bedrock

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/policy-amazon-bedrock-agentcore-generally-available/">Policy in Amazon Bedrock AgentCore (GA)</a> <span class="src">agentcore</span></h4><p>Centralized, fine-grained controls for agent-tool interactions that operate outside your agent code. Security and compliance teams define tool access and input-validation rules in natural language that automatically converts to Cedar, the AWS open-source policy language.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-bedrock-agentcore-runtime-stateful-mcp/">AgentCore Runtime adds stateful MCP server support</a> <span class="src">agentcore</span></h4><p>Build MCP servers that use elicitation, sampling, and progress notifications. Each user session runs in a dedicated microVM with isolated resources and maintains context across interactions via an <code>Mcp-Session-Id</code> header.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-bedrock-nemotron-3-super/">NVIDIA Nemotron 3 Super on Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>A high-performance model optimized for text generation, complex reasoning, summarization, and code — now invokable alongside other foundation models through the unified Bedrock API, with no infrastructure to manage.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/introducing-nova-forge-sdk-a-seamless-way-to-customize-nova-models-for-enterprise-ai/">Nova Forge SDK</a> <span class="src">nova</span></h4><p>A streamlined way to fine-tune and customize Amazon Nova models for enterprise use cases, then deploy them directly within Amazon Bedrock — handling the heavy lifting of model customization so you focus on business logic.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/introducing-openclaw-on-amazon-lightsail-to-run-your-autonomous-private-ai-agents/">OpenClaw on Amazon Lightsail</a> <span class="src">lightsail</span></h4><p>Deploy a private AI assistant on your own cloud infrastructure with sandboxed agent sessions, one-click HTTPS, and device-pairing auth. Amazon Bedrock is the default model provider, with connectors for Slack, Telegram, WhatsApp, and Discord.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/agent-plugin-aws-serverless/">Agent Plugin for AWS Serverless</a> <span class="src">serverless</span></h4><p>Build, deploy, troubleshoot, and manage serverless apps using AI coding assistants like Kiro, Claude Code, and Cursor. The plugin packages skills, sub-agents, and MCP servers into one modular unit that auto-loads guidance for production-ready serverless apps.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-sagemaker-studio-kiro-cursor/">SageMaker Studio supports Kiro and Cursor as remote IDEs</a> <span class="src">sagemaker</span></h4><p>Remotely connect from Kiro and Cursor to SageMaker Studio — keep your existing setup, spec-driven development, and conversational coding while tapping Studio's scalable compute.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/lambda-durable-kiro-power/">Kiro power for Lambda durable functions</a> <span class="src">lambda</span></h4><p>AI agent-assisted development for resilient, long-running multi-step apps and AI workflows — dynamically loading guidance on replay models, step/wait operations, concurrency, error handling, and deployment best practices.</p></div>

## Compute &amp; Serverless

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/lambda-32-gb-memory-16-vcpus/">AWS Lambda — up to 32 GB memory and 16 vCPUs on Managed Instances</a> <span class="src">lambda</span></h4><p>Run compute-intensive workloads like data processing, media transcoding, and scientific simulations without managing infrastructure — and tune the memory-to-vCPU ratio (2:1, 4:1, or 8:1) to fit the workload.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/aws-Lambda-file-descriptors-increase-4096/">Lambda raises the file-descriptor limit to 4,096</a> <span class="src">lambda</span></h4><p>A 4× increase (from 1,024) for functions on Lambda Managed Instances — enabling high-concurrency web services and file-heavy data pipelines without hitting descriptor limits.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/lambda-availability-zone-metadata/">AWS Lambda now exposes Availability Zone metadata</a> <span class="src">lambda</span></h4><p>Identify which AZ your function is running in for better observability, more informed architecture choices, and simpler troubleshooting of latency-sensitive, multi-AZ workloads.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-eks-announces-sla-8xl-scaling-tier/">Amazon EKS — 99.99% SLA and new 8XL scaling tier</a> <span class="src">eks</span></h4><p>A 99.99% SLA for clusters on Provisioned Control Plane (up from 99.95%), plus an 8XL tier that doubles API-server request capacity over 4XL — ideal for AI/ML training, HPC, and large-scale data processing.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/elastic-beanstalk-ai-analysis/">AWS Elastic Beanstalk — AI-powered environment analysis</a> <span class="src">beanstalk</span></h4><p>When environment health degrades, Beanstalk can collect recent events, instance health, and logs, send them to Amazon Bedrock, and return step-by-step troubleshooting recommendations tailored to the current state.</p></div>

## Databases &amp; Analytics

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/announcing-amazon-aurora-postgresql-serverless-database-creation-in-seconds/">Aurora PostgreSQL serverless creation in seconds</a> <span class="src">aurora</span></h4><p>New express configuration ships preconfigured defaults so you can launch and connect to an Aurora PostgreSQL serverless database in just two clicks — with settings adjustable during or after creation.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-aurora-postgresql-aws-free-tier/">Aurora PostgreSQL now on the AWS Free Tier</a> <span class="src">aurora</span></h4><p>New AWS customers get $100 in credits at sign-up and can earn another $100 by using services like Amazon RDS — a much lower barrier to trying Aurora.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/aurora-dsql-connector-for-ruby/">Aurora DSQL connector for Ruby</a> <span class="src">dsql</span></h4><p>The Ruby connector (pg gem) simplifies auth by automatically generating a token per connection — removing traditional password risk while staying fully compatible with existing pg gem features.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-redshift-increases-performance-for-new-queries/">Amazon Redshift — up to 7× faster first-run queries</a> <span class="src">redshift</span></h4><p>Queries run for the first time (without cached results) now execute significantly faster, cutting wait times for interactive dashboards and accelerating ETL — especially for high-variability workloads where cache hits are rare.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-redshift-reusable-templates-copy/">Amazon Redshift — reusable COPY templates</a> <span class="src">redshift</span></h4><p>Store and reuse frequently used COPY parameters for consistent data ingestion, less repetitive effort, and simpler maintenance — available in all Regions including GovCloud (US).</p></div>

## Industry &amp; Customer Experience

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-connect-health-agentic-ai-healthcare/">Amazon Connect Health (GA)</a> <span class="src">connect</span></h4><p>Agentic AI built for healthcare, GA with five purpose-built agents: patient verification, appointment management, patient insights, ambient documentation, and medical coding. All features are HIPAA-eligible and deployable within existing clinical workflows in days.</p></div>

## Security, Identity &amp; Management

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/vpc-encryption-controls-pricing/">VPC Encryption Controls pricing announced</a> <span class="src">vpc</span></h4><p>Starting March 1, VPC Encryption Controls moved from free preview to a paid feature. Audit and enforce encryption-in-transit for all traffic within and across VPCs in a Region — monitor mode detects unencrypted traffic, enforce mode prevents it.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/aws-builder-id-sign-in-github-amazon/">AWS Builder ID — Sign in with GitHub and Amazon</a> <span class="src">builder-id</span></h4><p>Two new social login options join Google and Apple, letting developers reach Builder Center, Training and Certification, and Kiro with existing GitHub or Amazon credentials.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/aws-simplifies-iam-role-creation-and-setup/">Simplified IAM role creation inside service workflows</a> <span class="src">iam</span></h4><p>Create and configure IAM roles directly within service workflows through a new in-console panel — no switching to the IAM console. Supports EC2, Lambda, EKS, ECS, Glue, CloudFormation, and more.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/customize-your-aws-management-console-experience-with-visual-settings-including-account-color-region-and-service-visibility/">Visual customization for the AWS Management Console</a> <span class="src">console</span></h4><p>Set an account color and control which Regions and services you see. Hiding unused Regions and services reduces cognitive load and scrolling — handy for telling accounts apart and working faster.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/dbsp-opensearch-service-neptune-analytics/">Database Savings Plans add OpenSearch Service and Neptune Analytics</a> <span class="src">savings-plans</span></h4><p>Save up to 35% on eligible serverless and provisioned usage with a one-year commitment that applies automatically regardless of engine, instance family, size, or Region.</p></div>

## Developer Tools, Media &amp; Operations

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-corretto-26-generally-available/">Amazon Corretto 26 (GA)</a> <span class="src">corretto</span></h4><p>The latest LTS release of the no-cost, production-ready OpenJDK distribution — newest Java language features, performance improvements, and security patches, backed by long-term AWS support across Linux, Windows, macOS, and Docker.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/cloudwatch-http-log-collector/">CloudWatch Logs — HTTP-based log ingestion</a> <span class="src">cloudwatch</span></h4><p>Send logs to CloudWatch Logs over a standard HTTP protocol — no custom agents or extra SDK integrations required — lowering the barrier to centralized log management.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/introducing-amazon-polly-bidirectional-streaming-real-time-speech-synthesis-for-conversational-ai/">Amazon Polly — Bidirectional Streaming API</a> <span class="src">polly</span></h4><p>Built for conversational AI: instead of request-response, you can start synthesizing audio before the full text is available — ideal for incrementally generated LLM responses.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-gamelift-servers-ddos-protection/">Amazon GameLift Servers — DDoS Protection</a> <span class="src">gamelift</span></h4><p>Protect session-based multiplayer games with a co-located relay network that authenticates client traffic via access tokens and enforces per-player traffic limits — at no additional cost to GameLift Servers customers.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/amazon-workspaces-windows-server-2025/">Amazon WorkSpaces supports Windows Server 2025</a> <span class="src">workspaces</span></h4><p>New Personal and Core bundles on Windows Server 2025 with TPM 2.0, UEFI Secure Boot, Secured-core server, Credential Guard, HVCI, and DNS-over-HTTPS. Existing 2016/2019/2022 bundles remain available.</p></div>

## Learning &amp; Community

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/our-impact/scholars/">2026 AWS AI &amp; ML Scholars program</a> <span class="src">training</span></h4><p>Free AI education for up to 100,000 learners worldwide: a Challenge phase teaching foundational generative-AI skills, then a fully funded three-month Udacity Nanodegree for the top 4,500. Open to anyone 18+ with no prior AI/ML experience; applications close June 24, 2026.</p></div>

<div class="li"><h4><a href="https://kiro.dev/students/">Kiro for students</a> <span class="src">kiro</span></h4><p>Kiro's AI-powered, spec-driven development tools are now available to students at no cost — hands-on experience building with AI from day one.</p></div>

## The Month in a Paragraph

March 2026 opened on a milestone: **Amazon S3 turned 20**, having grown from a simple object store in 2006 into infrastructure holding 500+ trillion objects at roughly an 85% lower price per gigabyte. The month's marquee technical launch was the general availability of **Amazon Route 53 Global Resolver**, bringing anycast DNS resolution and query filtering to authorized clients anywhere. Beyond that, the theme was **agentic AI maturing** — AgentCore Policy and stateful MCP going GA, Nemotron 3 Super and the Nova Forge SDK landing in Bedrock, and an Agent Plugin for Serverless plus Kiro/Cursor support in SageMaker Studio wiring AI assistants deeper into the build loop. Serverless got faster and bigger (Aurora PostgreSQL creation in seconds and on the Free Tier, larger Lambda Managed Instances, a 99.99% EKS SLA), and AWS closed the month by reopening the **AWS AI &amp; ML Scholars** program to 100,000 learners. A milestone month with a clear through-line: making agents, and the people who build them, first-class citizens on AWS.
