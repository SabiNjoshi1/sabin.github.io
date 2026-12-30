---
title: "What's New with AWS \u2014 February 2026: The Month in Review"
description: "A themed roundup of every headline launch AWS shipped in February 2026 \u2014 new EC2 families, database and security defaults, a wave of Bedrock/agentic AI releases, and a landmark Amazon\u2013OpenAI partnership. Every item links back to the original announcement."
date: 2026-03-02
category: "cloud"
tags: ["aws", "whats-new", "bedrock", "ec2", "databases", "security", "roundup"]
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

February 2026 was a busy month across AWS — a steady stream of new compute instances, database and security enhancements, and (no surprise) a wave of AI and agentic-development launches. It closed with one of the biggest pieces of industry news of the year: a multi-year strategic partnership between Amazon and OpenAI.

Below is a roundup of the month's most notable launches, grouped by theme. Every item links straight to its original announcement.

<div class="cl ci"><span class="ico">ℹ️</span><div><strong>A note on scope.</strong> AWS pushes far more to its <em>What's New</em> feed than any single post can capture — often dozens of items a week, many of them regional expansions or incremental availability updates. This covers the headline, developer-relevant launches AWS itself highlighted in its weekly roundups for the month. For the exhaustive, item-by-item list, the canonical source is the <a class="lnk" href="https://aws.amazon.com/new/">What's New with AWS</a> page.</div></div>

<div class="sg">
  <div class="sc"><div class="sn">5</div><div class="sl2">new EC2 families</div></div>
  <div class="sc"><div class="sn">8+</div><div class="sl2">AI / Bedrock launches</div></div>
  <div class="sc"><div class="sn">1,160+</div><div class="sl2">EC2 instance types now</div></div>
  <div class="sc"><div class="sn">$50B</div><div class="sl2">Amazon → OpenAI</div></div>
</div>

## Artificial Intelligence &amp; Agentic Development

AI was, once again, the busiest category of the month.

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/2/claude-opus-4.6-available-amazon-bedrock/">Claude Opus 4.6 in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>Anthropic's most capable model at the time landed in Bedrock, targeting coding, enterprise agents, and demanding professional workloads that need deep reasoning and reliability.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/claude-sonnet-4.6-available-in-amazon-bedrock/">Claude Sonnet 4.6 in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>A lower-cost sibling that approaches Opus 4.6-level intelligence, tuned for high-volume coding and knowledge work where throughput matters.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/2/claude-opus-4.6-available-amazon-bedrock/">Structured outputs in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>Bedrock can now force model responses to conform to a defined JSON schema — no more prompting for valid JSON and bolting on extra validation in application code.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-bedrock-adds-support-six-open-weights-models/">Six new open-weights models in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>Fully managed support for DeepSeek V3.2, MiniMax M2.1, GLM 4.7, GLM 4.7 Flash, Kimi K2.5, and Qwen3 Coder Next — spanning frontier reasoning and agentic-coding workloads, powered by Project Mantle with out-of-the-box OpenAI API compatibility.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-bedrock-expands-aws-privatelink-support-openai-api-endpoints/">Bedrock PrivateLink for the <code>bedrock-mantle</code> endpoint</a> <span class="src">bedrock</span></h4><p>AWS PrivateLink support extended to the OpenAI-API-compatible Mantle endpoint (in addition to <code>bedrock-runtime</code>), across 14 AWS Regions.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/announcing-amazon-sagemaker-inference-for-custom-amazon-nova-models/">Amazon SageMaker Inference for custom Amazon Nova models</a> <span class="src">sagemaker</span></h4><p>Tune instance types, auto-scaling policies, and concurrency settings when deploying customized Nova models.</p></div>

<div class="li"><h4><a href="https://kiro.dev/blog/introducing-govcloud/">Kiro in AWS GovCloud (US) Regions</a> <span class="src">kiro</span></h4><p>AWS's agentic AI development tool arrived in GovCloud, bringing spec-driven development to teams working under stricter government security controls.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/developer/introducing-agent-plugins-for-aws/">Agent Plugins for AWS</a> <span class="src">dev-tools</span></h4><p>A set of open-source plugins that extend coding agents with AWS deployment skills. The <code>deploy-on-aws</code> plugin generates architecture recommendations, cost estimates, and infrastructure-as-code straight from your coding agent.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-location-service-introduces-kiro-power-claude-skill-llm-context/">Amazon Location Service adds "LLM Context"</a> <span class="src">location</span></h4><p>Curated AI-agent context for location features shipped as a Kiro power, a Claude Code plugin, and an agent skill in the open Agent Skills format.</p></div>

## Compute &amp; Networking

<div class="cl ct"><span class="ico">⚡</span><div>AWS noted it now offers <strong>over 1,160 EC2 instance types</strong> — and February added five new families alone.</div></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-ec2-c8id-m8id-r8id-instances/">Amazon EC2 C8id, M8id, and R8id instances</a> <span class="src">ec2</span></h4><p>Powered by custom Intel Xeon 6 processors — up to 43% higher performance and 3.3× more memory bandwidth than the previous generation.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-m8azn-instances-generally-available/">Amazon EC2 M8azn instances (GA)</a> <span class="src">ec2</span></h4><p>General-purpose, high-frequency instances on 5th-gen AMD EPYC with the highest maximum CPU frequency in the cloud at 5 GHz — up to 2× the compute, 4.3× the memory bandwidth, and a 10× larger L3 cache versus M5zn.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/amazon-ec2-hpc8a-instances-powered-by-5th-gen-amd-epyc-processors-are-now-available/">Amazon EC2 Hpc8a instances</a> <span class="src">ec2</span></h4><p>Also on 5th-gen AMD EPYC — up to 40% higher performance and 300 Gbps Elastic Fabric Adapter networking for tightly coupled HPC and engineering simulation workloads.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-ec2-nested-virtualization-on-virtual/">Nested virtualization on virtual EC2 instances</a> <span class="src">ec2</span></h4><p>Run KVM or Hyper-V <em>inside</em> virtual EC2 instances — useful for mobile-app emulators, in-vehicle hardware simulation, and Windows Subsystem for Linux on Windows workstations.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-ecs-nlb-linear-canary-deployments/">Amazon ECS adds NLB support for linear &amp; canary deployments</a> <span class="src">ecs</span></h4><p>Managed, incremental traffic shifting now works natively from ECS for Network Load Balancer workloads (TCP/UDP, low-latency, static-IP use cases).</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-eks-auto-mode-enhanced-logging/">Amazon EKS Auto Mode enhanced logging</a> <span class="src">eks</span></h4><p>Auto Mode capabilities (autoscaling, storage, load balancing, pod networking) can now be configured as CloudWatch Vended Logs delivery sources at a reduced price, delivering to CloudWatch Logs, S3, or Data Firehose.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-eks-node-monitoring-agent-open-source/">Amazon EKS Node Monitoring Agent goes open source</a> <span class="src">eks</span></h4><p>The agent is now on GitHub for visibility, customization, and community contributions.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-network-firewall-new-price-reduction/">AWS Network Firewall price reductions</a> <span class="src">networking</span></h4><p>Added hourly and data-processing discounts for NAT Gateways service-chained with Network Firewall secondary endpoints, and removed extra data-processing charges for Advanced (TLS) Inspection.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/01/amazon-cloudfront-mutual-tls-for-origins/">Amazon CloudFront mutual TLS (mTLS) for origins</a> <span class="src">cloudfront</span></h4><p>Certificate-based authentication so only verified CloudFront distributions can connect to backend origins — AWS, on-premises, third-party cloud, or external CDNs.</p></div>

## Databases

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/dynamodb-gt-multi-account/">Amazon DynamoDB global tables — cross-account replication</a> <span class="src">dynamodb</span></h4><p>Global tables can now replicate across AWS accounts (as well as Regions), improving resiliency, workload isolation, and account-level security/governance.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-rds-provides-enhanced-console-experience/">Amazon RDS enhanced console connect experience</a> <span class="src">rds</span></h4><p>Ready-made, auth-aware code snippets (Java, Python, Node.js, <code>psql</code>, and more) plus integrated CloudShell access directly from the RDS console.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/rds-aurora-backup-configuration-restoring-snapshots/">RDS/Aurora backup configuration on snapshot restore</a> <span class="src">rds</span></h4><p>View and set the backup retention period and preferred backup window before and during a restore, instead of only after it completes. Available across all RDS engines and Aurora editions, at no extra cost.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-aurora-server-side-encryption-at-rest/">Server-side encryption by default in Amazon Aurora</a> <span class="src">aurora</span></h4><p>All new Aurora clusters are now automatically encrypted at rest using AWS-owned keys — fully managed, transparent, and with no cost or performance impact.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/amazon-opensearch-serverless-supports-collection-groups/">Amazon OpenSearch Serverless Collection Groups</a> <span class="src">opensearch</span></h4><p>Share OpenSearch Compute Units across collections that use different KMS keys — reducing OCU cost while preserving collection-level security and adding guaranteed minimum-OCU capacity.</p></div>

## Security, Identity &amp; Management

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-builder-id-sign-in-apple/">AWS Builder ID now supports Sign in with Apple</a> <span class="src">identity</span></h4><p>Adds Apple as a social login option (alongside Google) for AWS Builder Center, Training &amp; Certification, re:Post, Startups, and Kiro.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/01/aws-sts-supports-validation-identity-provider-claims/">AWS STS validation of identity-provider-specific claims</a> <span class="src">iam</span></h4><p>Validate select custom claims from Google, GitHub, CircleCI, and OCI as condition keys in IAM role trust policies and resource control policies, for finer-grained federated access control.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/console-displays-account-name-on-nav-bar/">AWS Management Console shows Account Name in the nav bar</a> <span class="src">console</span></h4><p>A simple but welcome quality-of-life change that makes it far easier to tell accounts apart at a glance.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-config-new-resource-types/">AWS Config adds 30 new resource types</a> <span class="src">config</span></h4><p>Broader coverage across services including Amazon EKS, Amazon Q, and AWS IoT for discovery, assessment, audit, and remediation.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/aws-security-hub-extended-offers-full-stack-enterprise-security-with-curated-partner-solutions/">AWS Security Hub Extended</a> <span class="src">security-hub</span></h4><p>A new plan that simplifies procurement, deployment, and integration of full-stack partner security solutions (CrowdStrike, Okta, Splunk, Zscaler, SailPoint, Proofpoint, and more) with AWS as seller of record, pay-as-you-go pricing, a single bill, and unified operations in Security Hub.</p></div>

## Media, Developer Tools &amp; Operations

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/transform-live-video-for-mobile-audiences-with-aws-elemental-inference/">AWS Elemental Inference</a> <span class="src">media</span></h4><p>A fully managed AI service that transforms live and on-demand video for mobile and social platforms in real time — AI-powered vertical cropping for TikTok, Instagram Reels, and YouTube Shorts, plus automatic highlight extraction at 6–10 second latency. Fox Sports was an early adopter.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-mediaconvert-introduces-video-probe/">AWS Elemental MediaConvert video Probe API</a> <span class="src">media</span></h4><p>A new free API that reads media header metadata to return codec, pixel-format, and color-space details without processing the video.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/02/aws-appconfig-new-relic-for-automated-rollback/">AWS AppConfig integrates with New Relic</a> <span class="src">appconfig</span></h4><p>Integration with New Relic Workflow Automation enables automated, intelligent rollbacks during feature-flag deployments, cutting detection-to-remediation time from minutes to seconds.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/opensource/introducing-strands-labs-get-hands-on-today-with-state-of-the-art-experimental-approaches-to-agentic-development/">Strands Labs</a> <span class="src">open-source</span></h4><p>A new open-source Git organization for experimental agentic-AI projects, launching with three projects: Robots, Robots Sim, and AI Functions.</p></div>

## The Big One: Amazon &amp; OpenAI Announce a Strategic Partnership

Late in the month, Amazon and OpenAI announced a multi-year strategic partnership to accelerate AI innovation. Amazon committed to invest **$50 billion** in OpenAI — an initial $15 billion, followed by a further $35 billion once certain conditions are met.

The two companies are co-creating a **Stateful Runtime Environment** powered by OpenAI models and delivered through Amazon Bedrock, and AWS will act as the exclusive third-party cloud distribution provider for **OpenAI Frontier**. They also expanded an existing $38 billion multi-year compute agreement by a further $100 billion over eight years, with OpenAI committing to roughly 2 gigawatts of AWS Trainium capacity spanning Trainium3 and next-generation Trainium4 chips.

<div class="cl cw"><span class="ico">⚠️</span><div>The partnership was announced in the final week of February. A few closely related Bedrock features — such as the OpenAI-compatible <em>Projects API</em> — followed in early March, so they sit just outside this month's window.</div></div>

## The Month in a Paragraph

February 2026 was one of AWS's busiest months in a while, and it ended on the biggest note: a **multi-year strategic partnership between Amazon and OpenAI** — a landmark deal that will shape a lot of what comes next. Around that headline, the month leaned hard into **AI everywhere**, with Claude Opus 4.6 and Sonnet 4.6 landing in Amazon Bedrock, six new open-weights models, custom Amazon Nova inference on SageMaker, and agentic tooling via Kiro (now in GovCloud) and Agent Plugins. On the infrastructure side came **more and faster compute** — three new Intel-based EC2 families, two new AMD EPYC families, and nested virtualization — alongside a clear push toward **security and resilience by default**, including Aurora encryption-at-rest, DynamoDB cross-account replication, and Security Hub Extended. A dense, AI-heavy month that set the tone for the rest of the year.
