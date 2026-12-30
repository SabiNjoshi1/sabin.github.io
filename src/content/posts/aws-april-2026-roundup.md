---
title: "What's New with AWS \u2014 April 2026: The Month in Review"
description: "A themed roundup of every headline launch AWS shipped in April 2026 \u2014 the GA of AWS's first frontier agents, a deep wave of Anthropic/Claude milestones, AWS Interconnect reaching general availability, and a run of serverless, storage, and security releases. Every item links back to the original announcement."
date: 2026-05-01
category: "cloud"
tags: ["aws", "whats-new", "bedrock", "agents", "claude", "interconnect", "roundup"]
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

April 2026 was a heavily AI-flavored month. The marquee moment was AWS's first two **frontier agents** — the DevOps Agent and Security Agent — reaching general availability, but close behind was a dense run of Anthropic milestones: **Claude Opus 4.7** and the gated **Claude Mythos Preview** arriving in Amazon Bedrock, Claude training on AWS Trainium and Graviton, and Claude Cowork landing in Bedrock. Networking got a headline too, with **AWS Interconnect** reaching GA.

Below is a roundup of the month's most notable launches, grouped by theme. Every item links straight to its original announcement.

<div class="cl ci"><span class="ico">ℹ️</span><div><strong>A note on scope.</strong> AWS pushes far more to its <em>What's New</em> feed than any single post can capture — often dozens of items a week, many of them regional expansions or incremental availability updates. This covers the headline, developer-relevant launches AWS itself highlighted in its weekly roundups for the month. For the exhaustive, item-by-item list, the canonical source is the <a class="lnk" href="https://aws.amazon.com/new/">What's New with AWS</a> page.</div></div>

<div class="sg">
  <div class="sc"><div class="sn">4</div><div class="sl2">weekly roundups</div></div>
  <div class="sc"><div class="sn">2</div><div class="sl2">frontier agents GA</div></div>
  <div class="sc"><div class="sn">1M</div><div class="sl2">Claude Opus 4.7 context</div></div>
  <div class="sc"><div class="sn">GA</div><div class="sl2">AWS Interconnect</div></div>
</div>

## The Headline: Frontier Agents Go GA

At re:Invent 2025 AWS introduced the concept of *frontier agents* — agents that work autonomously across many steps until a job is done. In April, the first two reached general availability after preview.

<div class="li"><h4><a href="https://aws.amazon.com/blogs/mt/announcing-general-availability-of-aws-devops-agent/">AWS DevOps Agent (GA)</a> <span class="src">devops</span></h4><p>An autonomous teammate for cloud operations — investigating incidents, reducing time to resolution, and heading off issues before they happen. Preview customers reported up to 75% lower MTTR and 3–5× faster resolution; at Western Governors University, resolution dropped from hours to minutes. Works across AWS, multicloud, and on-prem.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/security/aws-security-agent-on-demand-penetration-testing-now-generally-available/">AWS Security Agent (GA)</a> <span class="src">security</span></h4><p>Continuous, context-aware penetration testing brought into the development lifecycle, operating like a human pen tester. LG CNS estimated 50%+ faster testing and ~30% lower costs with significantly fewer false positives.</p></div>

## Anthropic on AWS: A Deepening Collaboration

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/introducing-anthropics-claude-opus-4-7-model-in-amazon-bedrock/">Claude Opus 4.7 in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>Anthropic's most intelligent Opus model — 64.3% on SWE-bench Pro and 87.6% on SWE-bench Verified — running on Bedrock's next-gen inference engine with adaptive thinking, high-resolution image support, and the full 1M-token context window. Available at launch in N. Virginia, Tokyo, Ireland, and Stockholm.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-bedrock-claude-mythos/">Claude Mythos Preview in Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>Anthropic's most sophisticated model to date, available as a gated research preview through Project Glasswing. Mythos introduces a model class focused on cybersecurity — identifying sophisticated vulnerabilities and analyzing large codebases. Access is limited to allowlisted organizations, prioritizing internet-critical companies and open-source maintainers.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/from-developer-desks-to-the-whole-organization-running-claude-cowork-in-amazon-bedrock/">Claude Cowork in Amazon Bedrock, plus Claude on Trainium &amp; Graviton</a> <span class="src">bedrock</span></h4><p>AWS and Anthropic deepened their collaboration: Anthropic is now training its most advanced models on AWS Trainium and Graviton, co-engineering at the silicon level with Annapurna Labs. Claude Cowork is now deployable inside your Bedrock environment for team-based AI workflows, and a unified <em>Claude Platform on AWS</em> was announced as coming soon.</p></div>

<div class="li"><h4><a href="https://www.aboutamazon.com/news/aws/meta-aws-graviton-ai-partnership">Meta signs agreement to power agentic AI on AWS Graviton</a> <span class="src">graviton</span></h4><p>Meta will deploy AWS Graviton at scale — starting with tens of millions of cores — to power CPU-intensive agentic AI workloads like real-time reasoning, code generation, search, and multi-step task orchestration.</p></div>

## AI, Agents &amp; Bedrock

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/agentcore-new-features-to-build-agents-faster/">Bedrock AgentCore — managed harness, CLI, and skills</a> <span class="src">agentcore</span></h4><p>Go from idea to working agent faster: a managed harness (preview) runs an agent from just a model, system prompt, and tools with no orchestration code (exportable to Strands code later), plus a new AgentCore CLI that deploys with infrastructure-as-code (CDK now, Terraform coming) across 14 Regions.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aws-agent-registry-in-agentcore-preview/">AWS Agent Registry (preview)</a> <span class="src">agentcore</span></h4><p>A private catalog in Bedrock AgentCore for discovering and governing AI agents, tools, skills, MCP servers, and custom resources — with semantic/keyword search, approval workflows, and CloudTrail audit trails, queryable from the console, CLI, SDK, and as an MCP server.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/agentcore-evaluations-generally-available/">Bedrock AgentCore Evaluations (GA)</a> <span class="src">agentcore</span></h4><p>Systematically evaluate agent quality and behavior in production, now generally available.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/bedrock-iam-cost-allocation/">Amazon Bedrock cost allocation by IAM user and role</a> <span class="src">bedrock</span></h4><p>Tag IAM principals with attributes like team or cost center, activate them in Billing, and see model-inference spend flow into Cost Explorer and the Cost and Usage Report — clear line of sight into AI spend by team, project, or department.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aws-transform-kiro-vscode/">AWS Transform in Kiro and VS Code</a> <span class="src">transform</span></h4><p>The agentic migration and modernization factory is now available as a Kiro Power and a VS Code extension, running custom transformations (Java/Python/Node.js upgrades, SDK migrations) from your IDE with job state shared across web, CLI, and IDE.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/03/transform-custom-new-codebase-analysis/">AWS Transform Custom — automated codebase analysis (GA)</a> <span class="src">transform</span></h4><p>Automated codebase analysis for custom transformations reaches general availability, helping teams understand and modernize large, unfamiliar codebases.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/machine-learning/amazon-sagemaker-ai-now-supports-optimized-generative-ai-inference-recommendations/">SageMaker AI — optimized generative-AI inference recommendations</a> <span class="src">sagemaker</span></h4><p>Automatically identify optimized deployment configurations — instance type, container, and inference parameters — taking the guesswork out of tuning inference infrastructure for cost and latency.</p></div>

## Networking

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/aws-interconnect-is-now-generally-available-with-a-new-option-to-simplify-last-mile-connectivity/">AWS Interconnect is now generally available</a> <span class="src">networking</span></h4><p>Two managed private-connectivity capabilities hit GA. <strong>Multicloud</strong> gives Layer 3 private connections between AWS VPCs and other clouds (Google Cloud now; Azure and OCI later in 2026) over private backbones with MACsec encryption — with the spec published on GitHub under Apache 2.0. <strong>Last Mile</strong> auto-provisions 4 redundant connections across 2 locations, configures BGP, and offers 1–100 Gbps adjustable from the console, launching in US East (N. Virginia) with Lumen.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-ecr-pull-through-cache-referrers/">Amazon ECR pull-through cache — referrer discovery and sync</a> <span class="src">ecr</span></h4><p>The pull-through cache now automatically discovers and syncs OCI referrers (signatures, SBOMs, attestations) from upstream registries, so image-signature verification and SBOM workflows work without client-side workarounds.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-cloudfront-sha-256-signed-urls/">Amazon CloudFront — SHA-256 for signed URLs and cookies</a> <span class="src">cloudfront</span></h4><p>Signed URLs and signed cookies now support SHA-256, a stronger hashing option for securing private content delivery.</p></div>

## Compute &amp; Serverless

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-ec2-c8in-c8ib-instances-ga/">Amazon EC2 C8in and C8ib instances (GA)</a> <span class="src">ec2</span></h4><p>On custom 6th-gen Intel Xeon Scalable processors and 6th-gen Nitro cards — up to 43% higher performance than C6in. C8in offers 600 Gbps networking (highest among enhanced-networking EC2), C8ib up to 300 Gbps EBS bandwidth, scaling to 384 vCPUs.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aws-lambda-amazon-s3/">AWS Lambda can mount S3 buckets as file systems (S3 Files)</a> <span class="src">lambda</span></h4><p>Functions can perform standard file operations on S3 data without downloading it first. Built on Amazon EFS, multiple functions can share a common workspace — especially useful for AI/ML pipelines where agents persist memory and share state across steps.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/announcing-managed-daemon-support-for-amazon-ecs-managed-instances/">Amazon ECS — Managed Daemons for Managed Instances</a> <span class="src">ecs</span></h4><p>Run sidecar-style daemon workloads (monitoring, logging, security agents) on ECS Managed Instances without managing the underlying host.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-eks-hybrid-nodes-gateway/">Amazon EKS Hybrid Nodes gateway</a> <span class="src">eks</span></h4><p>Automates networking between your EKS cluster VPC and pods on Hybrid Nodes — no need to make on-prem pod networks routable. Enables pod-to-pod traffic across cloud and on-prem, control-plane-to-webhook comms, and ALB connectivity, at no additional charge.</p></div>

## Storage &amp; Data

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-s3-files/">Amazon S3 Files — buckets as file systems</a> <span class="src">s3</span></h4><p>Transforms S3 buckets into shared file systems connecting any AWS compute directly to your S3 data. Built on EFS, it delivers full file-system semantics with low latency, caches active data, and provides multiple TB/s of aggregate read throughput — accessible via both file-system and S3 APIs simultaneously, no migration.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aurora-serverless-smarter-scaling/">Amazon Aurora Serverless — up to 30% better performance</a> <span class="src">aurora</span></h4><p>A smarter scaling algorithm for workloads where tasks compete for resources — busy APIs and agentic AI apps with bursts and long idle windows — with up to 30% better performance and still scaling to zero. Available in platform version 4 at no extra cost.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aurora-dsql-connector-for-php/">Aurora DSQL connector for PHP</a> <span class="src">dsql</span></h4><p>A PHP connector (PDO_PGSQL) that auto-generates IAM tokens, handles SSL, manages connection pooling, and offers opt-in optimistic-concurrency retry with exponential backoff.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/opensearch-managed-prometheus-agent-tracing/">Amazon OpenSearch Service — Managed Prometheus and agent tracing</a> <span class="src">opensearch</span></h4><p>A unified observability platform consolidating metrics, logs, traces, and AI-agent tracing — native Prometheus with PromQL, RED metrics, and OpenTelemetry GenAI semantic conventions for LLM execution visibility, so teams correlate slow traces to logs without tool-switching.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/storage/accelerate-development-workflows-with-amazon-ebs-volume-clones/">Amazon EBS Volume Clones</a> <span class="src">ebs</span></h4><p>Create instant, point-in-time copies of EBS volumes that are immediately usable without waiting for data transfer — handy for dev/test refreshes, DR testing, and CI/CD acceleration.</p></div>

## Security &amp; Identity

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aws-secrets-manager-post-quantum-tls/">AWS Secrets Manager — hybrid post-quantum TLS</a> <span class="src">secrets-manager</span></h4><p>Hybrid post-quantum key exchange using ML-KEM protects secrets against current and future quantum threats — automatically enabled in Secrets Manager Agent 2.0.0+, Lambda Extension v19+, and the CSI Driver 2.0.0+.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-quick-document-level-access-controls-google-drive/">Amazon Q — document-level access controls for Google Drive</a> <span class="src">amazon-q</span></h4><p>Enforces document-level permissions for Google Drive knowledge bases, combining indexed ACL replication for fast pre-retrieval filtering with real-time permission checks at query time.</p></div>

## Management, Operations &amp; Sustainability

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/announcing-the-aws-sustainability-console-programmatic-access-configurable-csv-reports-and-scope-1-3-reporting-in-one-place/">New AWS Sustainability console — Scope 1–3 in one place</a> <span class="src">sustainability</span></h4><p>Programmatic access, configurable CSV reports, and Scope 1–3 emissions reporting consolidated in a single console.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/cloudwatch-otel-container-insights-eks/">CloudWatch — OpenTelemetry Container Insights for EKS (preview)</a> <span class="src">cloudwatch</span></h4><p>OpenTelemetry-based Container Insights for Amazon EKS, giving standardized, vendor-neutral container observability.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/workspaces-advisor-ai-troubleshooting/">Amazon WorkSpaces Advisor — AI-powered troubleshooting</a> <span class="src">workspaces</span></h4><p>A generative-AI admin tool that analyzes WorkSpaces Personal configurations, detects problems automatically, and provides actionable recommendations to restore service and optimize performance.</p></div>

## Quantum

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-braket-rigetti-cepheus/">Amazon Braket adds Rigetti's 108-qubit Cepheus QPU</a> <span class="src">braket</span></h4><p>Access to Rigetti's Cepheus-1-108Q — the first 100+ qubit superconducting processor on Braket, built from twelve 9-qubit chiplets with CZ gates. Supports Braket SDK, Qiskit, CUDA-Q, and Pennylane, with pulse-level control.</p></div>

## Learning &amp; Community

<div class="li"><h4><a href="https://aws.amazon.com/blogs/training-and-certification/microcredentials-from-aws-are-now-free-heres-why-that-matters/">AWS microcredentials are now free</a> <span class="src">training</span></h4><p>Hands-on, scenario-based assessments (configure, troubleshoot, and optimize in a live AWS environment) are now available at no cost through AWS Skill Builder in all supported countries.</p></div>

<div class="li"><h4><a href="https://kiro.dev/blog/bringing-back-startup-credits/">Kiro startup credits program returns</a> <span class="src">kiro</span></h4><p>Kiro is relaunching startup credits, offering eligible early-stage companies up to a year of Kiro Pro+ across three tiers (Starter, Growth, Scale) for 2–30 users, with rolling global applications.</p></div>

<div class="cl cw"><span class="ico">⚠️</span><div>AWS capped the month with <strong>What's Next with AWS</strong> on April 28 — a virtual event with AWS CEO Matt Garman, SVP Colleen Aubrey, and OpenAI leaders. Its announcements (an Amazon Quick desktop app and new plans, Amazon Connect updates, and a deeper OpenAI partnership) landed right at the month boundary and were detailed in the following week's roundup, so they sit just outside this month's window.</div></div>

## The Month in a Paragraph

April 2026 was the month AWS's agent strategy got real: the first two **frontier agents** — the DevOps Agent and Security Agent — reached general availability, with preview customers already reporting sharply lower incident-resolution times and faster security testing. Running right alongside was an unusually deep stretch of **Anthropic milestones**: Claude Opus 4.7 arriving in Amazon Bedrock with a 1M-token context window, the gated Claude Mythos Preview for cybersecurity work, Claude Cowork inside Bedrock, and Claude now training on AWS Trainium and Graviton — plus a Meta agreement to run agentic AI on Graviton at scale. Networking had its own headline in the GA of **AWS Interconnect** (multicloud and last-mile private connectivity), and the serverless and storage stack kept improving with S3 Files, a faster Aurora Serverless, EKS Hybrid Nodes gateway, and new C8in/C8ib instances. The through-line for the month was unmistakable: making agents — and the infrastructure, governance, and models behind them — first-class on AWS.
