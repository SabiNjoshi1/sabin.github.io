---
title: "What's New with AWS \u2014 May 2026: The Month in Review"
description: "A themed roundup of every headline launch AWS shipped in May 2026 \u2014 the What's Next with AWS event, agents that can pay for things, the Agent Toolkit and AWS MCP Server, Claude Platform on AWS reaching GA, and a run of compute, database, and security releases. Every item links back to the original announcement."
date: 2026-06-01
category: "cloud"
tags: ["aws", "whats-new", "bedrock", "agents", "openai", "claude", "roundup"]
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

May 2026 kept the agentic-AI momentum going and then some. The month opened with the **What's Next with AWS** event — a packed slate spanning Amazon Quick, a reimagined Amazon Connect, and a deeper OpenAI partnership on Bedrock — and rolled on through a genuine first for the platform: **agents that can pay for things**, via Amazon Bedrock AgentCore payments. Along the way, AWS shipped the Agent Toolkit and a GA AWS MCP Server, brought Claude Platform on AWS to general availability, and celebrated AWS Transform's first birthday.

Below is a roundup of the month's most notable launches, grouped by theme. Every item links straight to its original announcement.

<div class="cl ci"><span class="ico">ℹ️</span><div><strong>A note on scope.</strong> AWS pushes far more to its <em>What's New</em> feed than any single post can capture — often dozens of items a week, many of them regional expansions or incremental availability updates. This covers the headline, developer-relevant launches AWS itself highlighted in its weekly roundups for the month. For the exhaustive, item-by-item list, the canonical source is the <a class="lnk" href="https://aws.amazon.com/new/">What's New with AWS</a> page.</div></div>

<div class="sg">
  <div class="sc"><div class="sn">4</div><div class="sl2">weekly roundups</div></div>
  <div class="sc"><div class="sn">4</div><div class="sl2">Amazon Connect solutions</div></div>
  <div class="sc"><div class="sn">1st</div><div class="sl2">agent payments on Bedrock</div></div>
  <div class="sc"><div class="sn">GA</div><div class="sl2">Claude Platform on AWS</div></div>
</div>

## The Headline: What's Next with AWS

On April 28, AWS CEO Matt Garman, SVP Colleen Aubrey, CMO Julia White, and OpenAI leaders took the stage to show how customers are reshaping their businesses with agents. The announcements landed at the start of May.

<div class="li"><h4><a href="https://www.aboutamazon.com/news/aws/amazon-quick-desktop-ai-assistant">Amazon Quick — desktop app, new plans, and visual generation</a> <span class="src">amazon-quick</span></h4><p>Quick, the AI assistant for work, added a desktop app (Preview) that stays connected to your local files, calendar, and communications. It can now generate polished documents, presentations, infographics, and images from chat, with new integrations (Google Workspace, Zoom, Airtable, Dropbox, Microsoft Teams) and a natural-language "Build custom apps" capability.</p></div>

<div class="li"><h4><a href="https://www.aboutamazon.com/news/aws/amazon-connect-ai-business-set">Amazon Connect becomes four agentic AI solutions</a> <span class="src">connect</span></h4><p>Connect expanded from one product into four: <strong>Decisions</strong> (supply-chain planning built on 30 years of Amazon operational science), <strong>Talent</strong> (agentic hiring, Preview), <strong>Customer</strong> (the former Connect, now standing up conversational AI in weeks), and <strong>Health</strong> (agentic patient verification, documentation, and coding).</p></div>

<div class="li"><h4><a href="https://www.aboutamazon.com/news/aws/bedrock-openai-models">AWS and OpenAI expand across Amazon Bedrock</a> <span class="src">bedrock</span></h4><p>In limited preview: the latest OpenAI models (GPT-5.5 and GPT-5.4) on the Bedrock APIs you already use, <strong>Codex on Amazon Bedrock</strong> (authenticating with AWS credentials and applying usage to your AWS commitments), and <strong>Bedrock Managed Agents powered by OpenAI</strong> for production OpenAI-powered agents built with the OpenAI harness.</p></div>

## Agents That Transact

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-bedrock-agentcore-payments-preview/">Amazon Bedrock AgentCore payments (preview)</a> <span class="src">agentcore</span></h4><p>The first managed payment capabilities that let AI agents autonomously access and pay for APIs, MCP servers, web content, and other agents. Built with Coinbase and Stripe, you connect a Coinbase CDP or Stripe Privy wallet, set session-level spending limits, and the agent transacts during execution — think a research agent paying for real-time data, or a coding agent calling paid APIs mid-task.</p></div>

## Agent Tooling for AWS

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/agent-toolkit/">Agent Toolkit for AWS</a> <span class="src">dev-tools</span></h4><p>A production-ready, no-cost suite of tools and guidance that helps AI coding agents build on AWS with fewer errors, lower token costs, and enterprise-grade security controls. It's the successor to the MCP servers, plugins, and skills on AWS Labs.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/the-aws-mcp-server-is-now-generally-available/">AWS MCP Server (GA)</a> <span class="src">mcp</span></h4><p>A managed remote Model Context Protocol server giving AI agents and coding assistants secure, authenticated access to all AWS services through a small, fixed set of tools — part of the Agent Toolkit for AWS.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/modernize-your-workflows-amazon-workspaces-now-gives-ai-agents-their-own-desktop-preview/">Amazon WorkSpaces for AI agents (Preview)</a> <span class="src">workspaces</span></h4><p>Give AI agents their own managed WorkSpaces desktop to securely access and operate desktop applications — automating everyday workflows at scale while keeping enterprise governance and compliance.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/bedrock-agentcore-optimization-preview/">Bedrock AgentCore optimization (preview)</a> <span class="src">agentcore</span></h4><p>Closes the observe-evaluate-improve loop: recommendations analyze production traces to propose better system prompts and tool descriptions, validated with batch evaluations or A/B tests against live traffic — every change requires your approval.</p></div>

## Anthropic on AWS

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/claude-platform-aws/">Claude Platform on AWS (GA)</a> <span class="src">claude</span></h4><p>Direct access to Anthropic's native Claude Platform — APIs, console, and early-access beta features — through your existing AWS account, with no separate accounts or billing to manage. Operated by Anthropic; customer data is processed outside the AWS security boundary.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-transform-agent-builder-toolkit/">AWS Transform turns one — now in Kiro, Claude, Cursor &amp; Codex</a> <span class="src">transform</span></h4><p>In 12 months, customers migrated hundreds of thousands of servers, saved 1.6M+ hours, and processed 4.5B+ lines of code with AWS Transform. For its anniversary, Transform agents are now available across Kiro, Claude, Cursor, and Codex, plus a Kiro power for building customized transformation agents.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/amazon-bedrock-introduces-new-advanced-prompt-optimization-and-migration-tool/">Amazon Bedrock — Advanced Prompt Optimization</a> <span class="src">bedrock</span></h4><p>Optimize prompts for any Bedrock model and compare original vs. optimized prompts across up to five models at once — handy when migrating to a new model or squeezing more out of your current one.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-security-agent-full-repository-code-review/">AWS Security Agent — full-repository code scanning (preview)</a> <span class="src">security</span></h4><p>Deep, context-aware security analysis of your entire codebase that generates code remediation tied to the exact file and line — available at no additional charge to existing Security Agent customers during preview.</p></div>

## Compute &amp; Networking

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/amazon-ec2-m3-ultra-mac-instances-generally-available/">Amazon EC2 M3 Ultra Mac instances (GA)</a> <span class="src">ec2-mac</span></h4><p>Built on Apple M3 Ultra Mac Studio (28-core CPU, 60-core GPU, 32-core Neural Engine, 256GB unified memory). Versus M4 Max Mac instances: 2× the unified memory, 1.75× CPU cores, 1.5× GPU cores, and 2× Neural Engine cores — more parallel Xcode simulators and faster on-device ML.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-ec2-m8in-m8ib/">Amazon EC2 M8in / M8ib and R8in / R8ib (GA)</a> <span class="src">ec2</span></h4><p>General-purpose and memory-optimized instances on custom 6th-gen Intel Xeon Scalable and 6th-gen Nitro — up to 43% higher performance, with 600 Gbps networking (M8in/R8in) or up to 300 Gbps EBS bandwidth (M8ib/R8ib). R-family suits large databases and SAP HANA.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/ec2-c8ine-m8ine/">Amazon EC2 C8ine and M8ine (GA)</a> <span class="src">ec2</span></h4><p>Network-optimized instances with up to 2.5× higher packet performance per vCPU and 2× higher throughput through internet gateways vs. C6in/M6in — built for virtual firewalls, load balancers, and 5G UPF workloads.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/04/aws-lambda-adds-ruby/">AWS Lambda adds Ruby 4.0</a> <span class="src">lambda</span></h4><p>The latest Ruby LTS as a managed runtime and container base image, with advanced logging controls (JSON structured logs, configurable levels, target log group) across all Regions including China and GovCloud (US).</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-announces-AWS-interconnect-multicloud-oci-preview/">AWS Interconnect — multicloud with Oracle Cloud Infrastructure (preview)</a> <span class="src">networking</span></h4><p>OCI becomes the latest cloud to adopt the open Interconnect spec, joining Google Cloud (GA) and Azure (later in 2026) for consistent private multicloud connectivity.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-local-zones-istanbul-turkiye/">AWS Local Zones now open in Istanbul, Türkiye</a> <span class="src">infrastructure</span></h4><p>A new Local Zone brings AWS compute, storage, and networking to one of Europe's largest metros — single-digit millisecond latency and in-country data residency for finance, government, telecom, and healthcare.</p></div>

## Databases &amp; Analytics

<div class="li"><h4><a href="https://aws.amazon.com/blogs/aws/amazon-redshift-introduces-aws-graviton-based-rg-instances-with-an-integrated-data-lake-query-engine/">Amazon Redshift RG instances on AWS Graviton</a> <span class="src">redshift</span></h4><p>Up to 2.4× faster than previous-gen RA3 at 30% lower price per vCPU, with a custom vectorized data-lake query engine that processes Apache Iceberg and Parquet directly on cluster nodes.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-extenddb-dynamodb/">ExtendDB — open-source DynamoDB-compatible adapter</a> <span class="src">dynamodb</span></h4><p>Use the DynamoDB API and data model on top of alternative backend storage — great for local development and testing without a live AWS connection, and for teams wanting DynamoDB semantics with more control over storage.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/database/announcing-valkey-9-0-for-amazon-elasticache/">Valkey 9.0 in Amazon ElastiCache</a> <span class="src">elasticache</span></h4><p>Valkey turned two — past 100M Docker pulls (17× YoY) and 225+ contributors — and its latest 9.0 release is now available in ElastiCache.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/amazon-sagemaker-ai-openai-apis/">Amazon SageMaker AI — OpenAI-compatible inference APIs</a> <span class="src">sagemaker</span></h4><p>Call SageMaker AI inference endpoints using OpenAI-compatible APIs, so teams that prototyped on OpenAI can migrate with no SDK changes — point existing code at your SageMaker endpoint.</p></div>

## Security &amp; Operations

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-security-hub-extended/">AWS Security Hub Extended — 21 partner solutions</a> <span class="src">security-hub</span></h4><p>Now integrates 21 curated partner security solutions across 9 categories (endpoint protection, CSPM, threat intelligence, and more), delivering consolidated, prioritized findings without custom integrations.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/secrets-manager-agent-prefetch-and-role-assumption/">Secrets Manager Agent — pre-fetch and IAM role assumption</a> <span class="src">secrets-manager</span></h4><p>Preload secrets at startup and assume IAM roles to retrieve them, eliminating cold-start latency for latency-sensitive apps and making the agent easier to share across workloads with different permission boundaries.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/about-aws/whats-new/2026/05/aws-sam-cli-cloudformation/">AWS SAM CLI — CloudFormation Language Extensions</a> <span class="src">sam</span></h4><p>Use transforms, dynamic references, and other CloudFormation language features locally, closing a long-standing gap between local testing and production for serverless development.</p></div>

## Developer Experience &amp; Community

<div class="li"><h4><a href="https://kiro.dev/blog/introducing-kiro-web/">Kiro Web</a> <span class="src">kiro</span></h4><p>Kiro's spec-driven development, AI chat, and agent capabilities now run in the browser — no desktop install needed for a quick review, prototyping from a new machine, or onboarding a team.</p></div>

<div class="li"><h4><a href="https://aws.amazon.com/blogs/developer/announcing-updated-retry-behavior-for-aws-sdks-and-tools/">Updated retry behavior across AWS SDKs and tools</a> <span class="src">sdk</span></h4><p>Smarter backoff and better throttling handling improve resilience to transient errors out of the box — no configuration changes required.</p></div>

<div class="li"><h4><a href="https://builder.aws.com/content/3D5gTWIjP2zvKncBZBCs849xRqn/aws-10000-aideas-competition-meet-the-winners">AWS 10,000 AIdeas Competition — winners announced</a> <span class="src">community</span></h4><p>The 20 winners of the global challenge — AI apps built entirely with Kiro and the AWS Free Tier, from 115 countries — were named across Global, Regional, Innovation, and Creative categories.</p></div>

<div class="cl cw"><span class="ico">⚠️</span><div>A couple of items sit right on the month boundary: the <strong>Amazon Q Developer end-of-support</strong> notice (IDE plugins and paid subscriptions retire April 30, 2027, with a 12-month runway to Kiro), and <strong>Claude Opus 4.8 on AWS</strong>, which landed in the following week's roundup and so falls into early June.</div></div>

## The Month in a Paragraph

May 2026 was defined by AWS pushing agents from "build them" to "run them everywhere and let them act." It opened with the **What's Next with AWS** event — Amazon Quick's desktop app and visual generation, Amazon Connect splitting into four agentic solutions, and OpenAI's latest models, Codex, and managed agents arriving on Bedrock — and hit a genuine milestone with **AgentCore payments**, the first managed way for agents to autonomously pay for APIs and services (built with Coinbase and Stripe). The tooling layer filled in fast, too: the **Agent Toolkit for AWS**, a GA **AWS MCP Server**, WorkSpaces desktops for agents, and **Claude Platform on AWS** reaching general availability. Underneath the AI story, the fundamentals kept advancing — M3 Ultra Mac and 6th-gen Intel EC2 instances, Redshift on Graviton, open-source ExtendDB, a broader Security Hub Extended, and a new Istanbul Local Zone. If April was about agents going GA, May was about giving them a wallet, a desktop, and a place to live.
