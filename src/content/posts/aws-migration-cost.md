---
title: "What an AWS Migration Actually Costs \u2014 and the Lines You Can Cut Before You Sign"
description: "Migration labor runs from under $10K for ten simple servers to more than $10M for a thousand complex ones, while AWS's own migration tools cost almost nothing. Here's where the money actually goes, what drives the number, and which lines you can remove before anyone sends you a quote."
date: 2026-12-28
category: "cloud"
tags: ["aws", "migration", "cost", "cloudmigration", "finops"]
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

Every AWS migration quote starts with a range, and the range is usually so wide it's useless. "Anywhere from ten thousand to ten million dollars" is technically true and practically worthless. So here's what actually moves that number: what each cost line is, what AWS charges for its own tools, what the labor really costs, and — the part most guides skip — which lines you can cut before you ever sign a statement of work.

The short version: the AWS invoice is the small part of the first number. The big lines are people time, running two environments side by side, and the licenses that keep renewing while the move drags on. Some of those come with your estate. The rest are added by the way the migration is run — and those are the ones you can design out.

<div class="sg">
  <div class="sc"><div class="sn">$10K+</div><div class="sl2">smallest simple rehost (labor)</div></div>
  <div class="sc"><div class="sn">2,160</div><div class="sl2">free MGN replication hrs / server</div></div>
  <div class="sc"><div class="sn">72%</div><div class="sl2">max Savings Plans discount</div></div>
  <div class="sc"><div class="sn">3 yr</div><div class="sl2">window for the cost comparison</div></div>
</div>

<div class="cl ci"><span class="ico">ℹ️</span><span><strong>A note on every number below.</strong> Prices are AWS on-demand list prices for US East (N. Virginia), read off the public pricing pages in December 2026. They change, they vary by Region, and they exclude tax. Labor figures are arithmetic on AWS's indicative person-hours and US median wages — a sanity check, not a quote. Your number will move with scope.</span></div>

## What's actually in the bill

An AWS migration has two costs: a one-time bill to move, and a new run-rate once you've moved. The one-time bill pays for discovery, design, conversion, the months both systems run in parallel, and the work of switching the old one off. The run-rate is what AWS, your remaining licenses, and your team cost each year afterward.

Most cost calculators stop at the run-rate, because that's the part they can price. The overruns I've watched blow budgets almost always sit in the one-time lines — discovery and parallel running above all.

<div class="tw"><table>
  <thead><tr><th>Cost line</th><th>One-time or recurring</th><th>What sets it</th></tr></thead>
  <tbody>
    <tr><td>Discovery &amp; assessment</td><td>One-time</td><td>How much of the estate has to be counted, and how it's counted</td></tr>
    <tr><td>Design &amp; landing zone</td><td>One-time</td><td>Accounts, network, identity, and the data platform</td></tr>
    <tr><td>Conversion &amp; migration work</td><td>One-time</td><td>The strategy per workload, and the logic inside code and databases</td></tr>
    <tr><td>Replication &amp; test infrastructure</td><td>One-time</td><td>AWS resources running while servers replicate and test instances run</td></tr>
    <tr><td>Parallel running</td><td>One-time, open-ended without exit criteria</td><td>How long both environments stay live</td></tr>
    <tr><td>Licenses &amp; support during the move</td><td>Recurring until retired</td><td>Renewal dates that fall inside the program</td></tr>
    <tr><td>Team readiness</td><td>One-time</td><td>Training and the hours your people spend on the move</td></tr>
    <tr><td>Retirement</td><td>One-time</td><td>Decommission work and contract end dates</td></tr>
    <tr><td>AWS run-rate</td><td>Recurring</td><td>Sizing, pricing model, and how spend is governed after cutover</td></tr>
  </tbody>
</table></div>

The run-rate drifts too unless tagging, budgets, and anomaly alerts are live before the first workload lands. That's the point where cost optimization takes over from the migration plan — and it's a topic for another post.

## The numbers, with receipts

AWS publishes list prices for its own migration services, and most of them are small next to the people time, the parallel run, and the licenses. Here's what each line actually costs.

<div class="tw"><table>
  <thead><tr><th>Cost factor</th><th>Tentative range</th><th>What moves it</th></tr></thead>
  <tbody>
    <tr><td>Discovery &amp; assessment</td><td>AWS tools $0; labor ~$11K–$265K if two to six people spend two to twelve weeks</td><td>Estate size, and whether it's counted from run history or from interviews</td></tr>
    <tr><td>Landing zone &amp; design</td><td>Control Tower: no charge, plus a few cents of Config and CloudTrail; design labor sits with discovery</td><td>Accounts, network, identity, compliance scope</td></tr>
    <tr><td>Migration labor, rehost</td><td>~$900–$4,600 per server (13–50 person-hours)</td><td>Databases, clustering, integrations, data volume</td></tr>
    <tr><td>Migration labor, replatform</td><td>~$950–$10,100 per server (14–110 person-hours)</td><td>A version upgrade versus a change of database technology</td></tr>
    <tr><td>Refactor</td><td>Estimated application by application</td><td>Code size and how much logic has to move</td></tr>
    <tr><td>Server replication (MGN)</td><td>$0 for the first 2,160 hrs per server, then $0.042 per server-hour (~$30/mo)</td><td>How long servers replicate before cutover</td></tr>
    <tr><td>Database replication (DMS)</td><td>~$0.07–$0.71/hr per replication instance; storage $0.115/GB-month</td><td>Database size, change rate, Multi-AZ</td></tr>
    <tr><td>Data transfer (DataSync)</td><td>$0.0125–$0.015 per GB — so 50 TB runs ~$640–$770</td><td>Volume, bandwidth, deadline</td></tr>
    <tr><td>Bulk transfer (Snowball)</td><td>$1,800–$3,200 per job (210 TB), then $250/day</td><td>Volume and deadline</td></tr>
    <tr><td>Private link (Direct Connect)</td><td>$0.30–$22.50 per port-hour; data in is $0.00/GB</td><td>Bandwidth and term</td></tr>
    <tr><td>AWS Support</td><td>Business+ from $29/mo or 9% of spend; Enterprise from $5,000/mo</td><td>Plan level and monthly AWS spend</td></tr>
    <tr><td>Certification exams</td><td>$100–$300 per attempt</td><td>Team size and the roles you certify</td></tr>
    <tr><td>AWS run-rate</td><td>Savings Plans take up to 72% off On-Demand</td><td>Sizing, commitments, governance</td></tr>
  </tbody>
</table></div>

<div class="cl cw"><span class="ico">⚠️</span><span><strong>Don't budget off this table.</strong> Every figure is a US East list price as of December 2026. Prices change, they differ by Region, and they exclude tax. Use these to sanity-check a quote, not to replace one.</span></div>

### Labor by estate size

AWS's application portfolio guidance gives indicative person-hours per server for a trained team on a medium-to-large portfolio: 10–14 hours to rehost a low-complexity server, 16–24 for a medium one, and 26–38 for a high-complexity one — before you add time for high-availability and disaster-recovery testing. Replatforming adds more again when it changes a server's database technology.

The BLS puts 2025 median pay for the roles that do this work — from network and systems administrators to network architects — at $47.66 to $64.45 an hour. Benefits and overhead push a loaded in-house hour to roughly $65–$90. Do the arithmetic and you get the spread that makes every migration quote look like a lottery ticket:

<div class="tw"><table>
  <thead><tr><th>Estate</th><th>Person-hours</th><th>Labor at $65–$90 an hour</th></tr></thead>
  <tbody>
    <tr><td>10 low-complexity servers, rehosted</td><td>100–140</td><td>About $6,500–$12,600</td></tr>
    <tr><td>100 medium-complexity servers, rehosted</td><td>1,600–2,400</td><td>About $104,000–$216,000</td></tr>
    <tr><td>100 medium-complexity servers, replatformed to a new DB engine</td><td>3,200–4,800</td><td>About $208,000–$432,000</td></tr>
    <tr><td>1,000 high-complexity servers, replatformed to a new DB engine</td><td>66,000–98,000</td><td>About $4.3M–$8.8M</td></tr>
  </tbody>
</table></div>

Those figures cover the moving work only. Discovery, parallel running, licenses, and refactoring sit on top. With a spread that runs from under $10K to more than $8M before anything else is added, no calculator can price your migration for you — which is exactly why you should be suspicious of any quote that arrives before someone has counted your estate.

## What actually drives the number

Six things drive AWS migration cost: the size and shape of your estate, the mix of strategies you pick, the logic buried in code and databases, data volume and history, compliance scope, and the delivery model doing the work. The first five come with your estate. The sixth is a choice — and it decides how many hours you pay for the first five.

<div class="tw"><table>
  <thead><tr><th>Driver</th><th>Why it moves the number</th><th>Who controls it</th></tr></thead>
  <tbody>
    <tr><td>Estate size &amp; shape</td><td>Every app, database, job, and integration has to be counted, mapped, and moved or retired</td><td>Your estate</td></tr>
    <tr><td>Strategy mix</td><td>Rehosting is cheap to move, refactoring costs more up front, retiring costs least</td><td>You</td></tr>
    <tr><td>Embedded logic</td><td>Stored procedures, PL/SQL, and ETL mappings take longer to convert than plain SQL</td><td>Your estate</td></tr>
    <tr><td>Data volume &amp; history</td><td>More history means longer loads and more to reconcile before sign-off</td><td>Your estate</td></tr>
    <tr><td>Compliance depth</td><td>PHI, card data, and regulated reports add access testing, evidence, and reconciliation cycles</td><td>Your regulators</td></tr>
    <tr><td>Delivery model</td><td>Hourly analysis turns every driver into billable hours</td><td>The partner you choose</td></tr>
  </tbody>
</table></div>

<div class="cl ct"><span class="ico">💡</span><span>The delivery model is the driver most cost guides leave out. Traditional consulting is priced as a pyramid — a large junior pool running analysis that's billed by the hour — so a bigger estate means a bigger bill whether or not the extra hours change a single decision. When you're comparing quotes, ask how much of the discovery is automated versus staffed.</span></div>

## The 7 Rs, priced

Each of the 7 Rs moves cost between the one-time bill and the run-rate. Rehosting is the cheapest to move and often the most expensive to keep. Replatforming is where license lines come off. Refactoring costs the most up front and lowers the cost of every later change. Retiring is the cheapest line on any plan.

<div class="tw"><table>
  <thead><tr><th>Strategy</th><th>One-time cost</th><th>Run-rate effect</th><th>When it pays</th></tr></thead>
  <tbody>
    <tr><td>Retire</td><td>Lowest: decommissioning only</td><td>Removes the workload's cost entirely</td><td>Nobody uses it, or another system already does the job</td></tr>
    <tr><td>Retain</td><td>None for now</td><td>Keeps today's cost and its renewals</td><td>You have a dated reason to stay where it is</td></tr>
    <tr><td>Rehost</td><td>Low: 10–38 person-hours per server</td><td>Carries today's sizing and licenses into AWS</td><td>A building or lease deadline you have to beat</td></tr>
    <tr><td>Relocate</td><td>Lower than a simple rehost</td><td>Close to today's, on AWS infrastructure</td><td>VMware estates that move as they are</td></tr>
    <tr><td>Repurchase</td><td>Varies with the data to move</td><td>Swaps a license for a subscription</td><td>A SaaS product already does the job</td></tr>
    <tr><td>Replatform</td><td>Medium: rehost plus upgrade time</td><td>Takes commercial database and OS license lines off</td><td>A license renewal is coming up</td></tr>
    <tr><td>Refactor</td><td>Highest: estimated per application</td><td>Lowest cost for every change afterward</td><td>Systems the business is betting the next few years on</td></tr>
  </tbody>
</table></div>

The cost rule I use is short: rehost what has to leave a building, replatform what pays license tax, and save refactoring for the systems the business is betting on.

<div class="cl cw"><span class="ico">⚠️</span><span><strong>The common mistake</strong> is rehosting everything to hit a date, then paying data-center sizing at cloud prices. A lift-and-shift drags idle capacity and license-included instances with it, so the run-rate saving the business case promised never shows up.</span></div>

## The lines you can cut before you sign

Eight cost lines come from the way a migration is run, not from your estate. Each can be designed out before the statement of work is signed.

<div class="tw"><table>
  <thead><tr><th>Removable cost</th><th>Where it comes from</th><th>How to remove it</th></tr></thead>
  <tbody>
    <tr><td>Discovery billed by the hour</td><td>Interviews and spreadsheets that age before the plan is signed</td><td>Discovery from run history and code, run by automation</td></tr>
    <tr><td>A second discovery</td><td>One firm writes the strategy, another re-runs it before building</td><td>One team scopes, builds, and signs off</td></tr>
    <tr><td>Idle capacity moved as-is</td><td>Servers sized for a peak that moved elsewhere years ago</td><td>Right-size from measured use before the wave plan</td></tr>
    <tr><td>Renewals signed by default</td><td>Oracle, VMware, or support contracts that renew mid-program</td><td>Sequence the waves backward from each renewal date</td></tr>
    <tr><td>Rework from late decisions</td><td>Zone, permission, or architecture choices unwound after build</td><td>Prove the riskiest assumption first, then sign the design</td></tr>
    <tr><td>An open-ended parallel run</td><td>No written exit criteria, so both environments keep billing</td><td>Exit criteria and tolerances agreed before build</td></tr>
    <tr><td>Delays nobody owns</td><td>Hourly contracts where every slip adds hours to your bill</td><td>A dated contract where the partner carries its own delays</td></tr>
    <tr><td>A legacy system left running</td><td>Retirement treated as a later project</td><td>Decommission and license end dates written into the scope</td></tr>
  </tbody>
</table></div>

<div class="cl cw"><span class="ico">⚠️</span><span>Discovery that drags past six weeks, a parallel run nobody is allowed to end, and a license renewal signed out of habit — that's what usually blows the budget. None of those are your estate's fault. They're all choices.</span></div>

## A typical migration, worked through

Here's what that looks like on a realistic mid-size estate. Picture a ~120-server retail business whose colocation lease is up for renewal in nine months. Half the servers are straightforward rehosts; the rest run a commercial database that's due for a renewal inside the program window.

<div class="sg">
  <div class="sc"><div class="sn">~120</div><div class="sl2">servers in the estate</div></div>
  <div class="sc"><div class="sn">9 mo</div><div class="sl2">until the lease renews</div></div>
  <div class="sc"><div class="sn">~60</div><div class="sl2">straight rehosts</div></div>
  <div class="sc"><div class="sn">~60</div><div class="sl2">replatforms (DB renewal)</div></div>
</div>

1. **Count the estate from run history, not interviews.** Sixty rehosts at 10–14 hours is roughly 600–840 person-hours; sixty replatforms at 26–38 hours plus database-conversion time is roughly 2,500–4,000. At a loaded $65–$90 an hour, the moving labor alone lands somewhere between ~$200K and ~$430K before discovery, parallel running, or licenses.
1. **Sequence the waves backward from the renewal dates.** The database renewal is the funding event. Replatform those workloads *before* the renewal so the budget you were going to spend anyway pays for the move.
1. **Right-size before you replicate.** Half the estate is probably sized for a peak that moved elsewhere years ago. Measured use first, then replicate — otherwise you're paying data-center sizing at cloud prices forever.
1. **Write the parallel-run exit criteria before build.** One to two months of the new AWS bill per wave, on top of the old estate. Without a written end date, both environments keep billing indefinitely.
1. **Put retirement in the scope.** Decommissioning the old systems and ending their licenses goes into the statement of work, because a migration that leaves the old estate running has moved a cost, not removed one.

<div class="cl ci"><span class="ico">ℹ️</span><span><strong>Why this example is illustrative.</strong> The arithmetic is real and the ranges come from AWS's own guidance and BLS wage data, but the scenario is a composite, not a named client. The point isn't the specific numbers — it's the order of operations: count first, sequence against renewals, right-size, then replicate.</span></div>

## Estimating before you commit

Estimate it as a three-year comparison: what your current estate costs to run, change, and keep safe — against the same three lines on AWS — plus the one-time migration cost. Before discovery, that comparison is an estimate. Once discovery has counted the estate, it should become a fixed scope, a date, and a fee you can sign.

AWS gives you four ways to put numbers on the run side, and each one leaves out the work of moving:

<div class="tw"><table>
  <thead><tr><th>Tool</th><th>What it estimates</th><th>What it leaves out</th></tr></thead>
  <tbody>
    <tr><td>AWS Pricing Calculator</td><td>Monthly AWS cost for an architecture you describe</td><td>Anything that isn't an AWS service</td></tr>
    <tr><td>Migration Evaluator</td><td>A business case from discovered servers, with over-provisioning flagged and license options compared</td><td>Conversion effort and parallel running</td></tr>
    <tr><td>Optimization &amp; Licensing Assessment</td><td>Right-sized instances and licensing options from measured use</td><td>The migration labor itself</td></tr>
    <tr><td>AWS Transform assessment</td><td>Discovery, financial modeling, and the migration plan</td><td>Decisions about what to retire or refactor</td></tr>
  </tbody>
</table></div>

None of these price the work of moving. That's why the assessment that matters is the one that counts the estate — and why a quote that arrives before anyone has measured your servers is a guess wearing a suit.

## How much of it can AWS fund?

Three sources, and only one of them is a program you apply for.

- **The AWS Migration Acceleration Program (MAP).** Runs in three phases — Assess, Mobilize, and Migrate &amp; Modernize — and provides tools, training, partner expertise, and financial investment to offset initial migration costs. It has tracks for Microsoft, VMware, SAP, and mainframe workloads. Terms are set per opportunity, so have your AWS account team confirm eligibility while the scope is being written.
- **Free tooling.** AWS Transform lists its assessment, its cloud migration agent, and its Windows and mainframe modernization agents at no cost. Rehosting with AWS Transform MGN is free for the first 2,160 hours of replication per server — about 90 days — though the AWS infrastructure it provisions for replication and for test and cutover instances is billed.
- **The renewal calendar.** An Oracle renewal, a VMware contract, or a premium support tier that falls inside the program is budget you already spend. Moving before the renewal turns it into funding for the move. This is the cheapest money on the list and the one most teams ignore.

<div class="cl ct"><span class="ico">💡</span><span>Give every promised saving an owner before the build starts, and pin it to something real — the next database license renewal, the end of a colocation lease. A saving with no date and no owner is a wish.</span></div>

## What changes in 2027

Infrastructure budgets keep growing faster than services budgets, agents take on more of the migration work, and AI capacity constraints start to shape where workloads can move. Gartner forecasts infrastructure-as-a-service spending to grow 25.7% in 2027, against 4.9% for IT services — so more of the budget goes to running on the cloud and less to the people moving you there.

<div class="tw"><table>
  <thead><tr><th>2027 trend</th><th>Evidence</th><th>What it means for your migration cost</th></tr></thead>
  <tbody>
    <tr><td>Services budgets tighten</td><td>Gartner: IT services grow 4.9% in 2027, against 25.7% for IaaS</td><td>Spend the moving budget on automation-heavy delivery and a fixed fee</td></tr>
    <tr><td>Agents run discovery and planning</td><td>AWS Transform: no-cost assessment and migration agents</td><td>Discovery hours shrink, so they shouldn't fill the quote</td></tr>
    <tr><td>AI capacity limits placement</td><td>Gartner: up to 50% of enterprises with AI inference will defer, descope, or relocate a deployment</td><td>Confirm Region capacity before the wave plan is signed</td></tr>
    <tr><td>Physical constraints raise costs</td><td>Forrester: prepare for capacity shortages, delays, and rising costs</td><td>Lock dates and exit terms early</td></tr>
    <tr><td>Renewals and leases set deadlines</td><td>Colocation leases, database renewals, and hardware refreshes keep arriving on schedule</td><td>Map every renewal to a wave and plan backward from it</td></tr>
  </tbody>
</table></div>

## Questions to ask before you sign

Ask who carries the cost when something moves: the scope, the date, the parallel run, and the old estate. Seven questions separate a quote that holds from one that grows.

<div class="tw"><table>
  <thead><tr><th>Question</th><th>Strong answer</th><th>Warning sign</th></tr></thead>
  <tbody>
    <tr><td>When is the fee fixed?</td><td>At the end of discovery, against a measured scope</td><td>A range that never closes</td></tr>
    <tr><td>Who pays for a delay?</td><td>The partner, for delays inside its control</td><td>Every slip becomes a change order</td></tr>
    <tr><td>Is retirement in scope?</td><td>Yes, with decommission and license end dates</td><td>Retirement is left for a later project</td></tr>
    <tr><td>What ends the parallel run?</td><td>Exit criteria written before build</td><td>It runs until everyone feels comfortable</td></tr>
    <tr><td>What is automated?</td><td>Discovery, mapping, conversion drafts, and reconciliation</td><td>Weeks of interviews billed by the hour</td></tr>
    <tr><td>Has AWS funding been modeled?</td><td>Your AWS account team confirmed it during scoping</td><td>A flat percentage quoted from memory</td></tr>
    <tr><td>How do scope changes work?</td><td>A change order with its own price and signature</td><td>Changes folded into hours without notice</td></tr>
  </tbody>
</table></div>

## Final thoughts

An AWS migration is not one price — it's a stack of lines, and most of them are negotiable before you sign. Count the estate from run history, price the run-rate against a three-year comparison, sequence the waves against your renewal dates, right-size before you replicate, and put retirement in the scope. The quotes that grow are the ones signed before anyone measured anything. The ones that hold are the ones that did.

Bring the renewal or lease date that's forcing the decision, and work the plan backward from it. That's the whole trick.

## Sources

- [AWS Transform MGN pricing](https://aws.amazon.com/application-migration-service/pricing/) — free for 2,160 hours per server, then $0.042 per server-hour
- [AWS DMS pricing](https://aws.amazon.com/dms/pricing/) — replication instances, storage, and homogeneous migration rates
- [AWS DataSync pricing](https://aws.amazon.com/datasync/pricing/) — $0.0125 per GB Basic, $0.015 per GB Enhanced
- [AWS Snowball pricing](https://aws.amazon.com/snowball/pricing/) — $1,800–$3,200 per job, then $250/day
- [AWS Direct Connect pricing](https://aws.amazon.com/directconnect/pricing/) — $0.30–$22.50 per port-hour, data in $0.00/GB
- [AWS Control Tower pricing](https://aws.amazon.com/controltower/pricing/) — no additional charge for the service
- [AWS Support plans](https://aws.amazon.com/premiumsupport/pricing/) — Business+, Enterprise, and Unified Operations
- [AWS Certification exam prices](https://aws.amazon.com/certification/policies/before-testing/) — $100 Foundational, $150 Associate, $300 Professional/Specialty
- [AWS Savings Plans](https://aws.amazon.com/savingsplans/) — up to 72% off On-Demand
- [AWS application portfolio assessment guide](https://docs.aws.amazon.com/prescriptive-guidance/latest/application-portfolio-assessment-guide/directional-business-case.html) — indicative person-hours per server
- [BLS Occupational Outlook: Computer &amp; IT occupations](https://www.bls.gov/ooh/computer-and-information-technology/home.htm) — 2025 median pay
- [AWS Migration Evaluator](https://aws.amazon.com/migration-evaluator/)
- [AWS Optimization and Licensing Assessment](https://aws.amazon.com/optimization-and-licensing-assessment/)
- [AWS Migration Acceleration Program](https://aws.amazon.com/migration-acceleration-program/)
- [Gartner: Worldwide IT spending to grow 15% in 2027](https://www.gartner.com/en/newsroom/press-releases/2026-10-21-gartner-forecasts-worldwide-it-spending-to-grow-15-percent-in-2027-totaling-7-point-35-trillion) — IaaS +25.7%, IT services +4.9%
