---
title: "Zero-Downtime EKS Upgrades in Production"
description: "A blue-green node group strategy for EKS cluster upgrades with automated rollback, PodDisruptionBudgets, and Terraform orchestration achieving zero customer impact."
date: 2025-06-12
category: "kubernetes"
tags: ["eks", "kubernetes", "upgrades", "blue-green", "terraform", "pdb"]
featured: true
readTime: "11 min read"
---
<style>
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --bg:#0a0a0a; --bg2:#111111; --bg3:#161616; --bg4:#1c1c1c;
  --border:#222; --border2:#2a2a2a;
  --accent:#00ff88; --accent2:#00ccff; --accent3:#ff6b35;
  --muted:#555; --text:#d4d4d4; --text-dim:#888; --white:#f0f0f0;
  --mono:'JetBrains Mono',monospace; --sans:'Space Grotesk',sans-serif;
}
html{scroll-behavior:smooth}
body{background:var(--bg);color:var(--text);font-family:var(--sans);font-size:15px;line-height:1.8}
a{color:inherit;text-decoration:none}
::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--border);border-radius:2px}
body::before{content:'';position:fixed;inset:0;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.025) 2px,rgba(0,0,0,0.025) 4px);pointer-events:none;z-index:9999}

/* Layout */
.page{display:grid;grid-template-columns:240px 1fr 220px;max-width:1400px;margin:0 auto;min-height:100vh}
.sidebar-left{border-right:1px solid var(--border);padding:2rem 1.5rem;position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column}
.sidebar-right{border-left:1px solid var(--border);padding:2rem 1.5rem;position:sticky;top:0;height:100vh;overflow-y:auto}
.logo{font-family:var(--mono);font-size:.95rem;color:var(--accent);font-weight:700;margin-bottom:2rem;display:flex;align-items:center;gap:.4rem}
.logo span{color:var(--text-dim)}
nav{display:flex;flex-direction:column;gap:.2rem;margin-bottom:auto}
nav a{font-family:var(--mono);font-size:.78rem;color:var(--text-dim);padding:.4rem .6rem;border-radius:4px;display:flex;align-items:center;transition:all .15s}
nav a::before{content:'> ';color:var(--muted);transition:color .15s}
nav a:hover{color:var(--accent);background:rgba(0,255,136,.05)}
nav a:hover::before{color:var(--accent)}
.sidebar-footer{margin-top:1.5rem;padding-top:1.5rem;border-top:1px solid var(--border);display:flex;flex-direction:column;gap:.4rem}
.sidebar-footer a{font-family:var(--mono);font-size:.7rem;color:var(--text-dim);transition:color .15s}
.sidebar-footer a:hover{color:var(--accent)}
.status-badge{display:inline-flex;align-items:center;gap:.4rem;font-family:var(--mono);font-size:.68rem;color:var(--text-dim);margin-top:1.2rem}
.status-dot{width:6px;height:6px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite;flex-shrink:0}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}

/* Article */
article{padding:3rem 3.5rem;min-width:0;animation:fadeUp .5s ease both}
@keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
.back-link{font-family:var(--mono);font-size:.72rem;color:var(--text-dim);display:inline-flex;align-items:center;gap:.4rem;margin-bottom:2rem;transition:color .15s;padding:.3rem .6rem;border:1px solid var(--border);border-radius:4px}
.back-link:hover{color:var(--accent);border-color:rgba(0,255,136,.3)}
.post-header{margin-bottom:2.5rem;padding-bottom:2rem;border-bottom:1px solid var(--border)}
.post-meta-bar{display:flex;align-items:center;gap:.6rem;margin-bottom:1rem;flex-wrap:wrap}
.badge{font-family:var(--mono);font-size:.62rem;text-transform:uppercase;letter-spacing:.1em;padding:.2rem .5rem;border-radius:2px}
.badge-cat{color:var(--accent2);background:rgba(0,204,255,.08);border:1px solid rgba(0,204,255,.2)}
.badge-feat{color:var(--accent);background:rgba(0,255,136,.08);border:1px solid rgba(0,255,136,.2)}
.badge-date,.badge-time{font-family:var(--mono);font-size:.68rem;color:var(--text-dim)}
.dot-sep{color:var(--muted);font-size:.6rem}
h1.post-title{font-size:2rem;font-weight:700;color:var(--white);line-height:1.2;margin-bottom:1rem;letter-spacing:-.03em}
.post-subtitle{font-size:.95rem;color:var(--text-dim);max-width:640px;line-height:1.65}
.author-row{display:flex;align-items:center;gap:.75rem;margin-top:1.5rem}
.avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:.7rem;font-weight:700;color:var(--bg);flex-shrink:0}
.author-name{font-size:.82rem;font-weight:600;color:var(--white)}
.author-role{font-family:var(--mono);font-size:.65rem;color:var(--muted)}
.post-tags-bar{display:flex;gap:.4rem;flex-wrap:wrap;margin-top:1rem}
.ptag{font-family:var(--mono);font-size:.65rem;color:var(--muted);background:var(--bg3);border:1px solid var(--border);padding:.2rem .5rem;border-radius:2px}

/* Prose */
.prose{max-width:760px}
.prose h2{font-size:1.3rem;font-weight:700;color:var(--white);margin:2.5rem 0 1rem;padding-left:.75rem;border-left:3px solid var(--accent);letter-spacing:-.02em}
.prose h3{font-size:1.05rem;font-weight:600;color:var(--white);margin:2rem 0 .75rem;font-family:var(--mono)}
.prose p{margin-bottom:1.1rem;color:var(--text);font-size:.93rem}
.prose ul,.prose ol{margin:0 0 1.1rem 1.5rem;color:var(--text);font-size:.93rem}
.prose li{margin-bottom:.4rem}
.prose strong{color:var(--white);font-weight:600}
.prose a{color:var(--accent);border-bottom:1px solid rgba(0,255,136,.3);transition:border-color .15s}
.prose a:hover{border-color:var(--accent)}
.prose code{font-family:var(--mono);font-size:.82rem;background:var(--bg3);border:1px solid var(--border);padding:.15rem .35rem;border-radius:3px;color:var(--accent2)}
.prose pre{background:var(--bg2);border:1px solid var(--border2);border-radius:6px;padding:1.25rem 1.5rem;margin:1.5rem 0;overflow-x:auto}
.prose pre code{background:none;border:none;padding:0;font-size:.8rem;color:var(--text);line-height:1.7}
.kw{color:#c678dd}.fn{color:#61afef}.str{color:#98c379}.num{color:#d19a66}.cmt{color:var(--muted);font-style:italic}.var{color:#e06c75}.prop{color:#e5c07b}

/* Callouts */
.callout{border-radius:6px;padding:1rem 1.25rem;margin:1.5rem 0;display:flex;gap:.75rem;align-items:flex-start;font-size:.88rem}
.callout-info{background:rgba(0,204,255,.06);border:1px solid rgba(0,204,255,.2);color:var(--text-dim)}
.callout-warn{background:rgba(255,107,53,.06);border:1px solid rgba(255,107,53,.2);color:var(--text-dim)}
.callout-tip{background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.2);color:var(--text-dim)}
.callout-icon{font-size:1rem;flex-shrink:0;margin-top:.05rem}

/* Diagram container */
.diagram{background:var(--bg2);border:1px solid var(--border2);border-radius:8px;padding:2rem;margin:2rem 0;overflow-x:auto}
.diagram-title{font-family:var(--mono);font-size:.68rem;color:var(--text-dim);text-transform:uppercase;letter-spacing:.12em;margin-bottom:1.5rem;display:flex;align-items:center;gap:.5rem}
.diagram-title::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent)}

/* TOC */
.toc-title{font-family:var(--mono);font-size:.65rem;color:var(--text-dim);text-transform:uppercase;letter-spacing:.12em;margin-bottom:.75rem}
.toc-list{list-style:none;padding:0;display:flex;flex-direction:column;gap:.2rem}
.toc-list li a{font-family:var(--mono);font-size:.72rem;color:var(--text-dim);display:block;padding:.25rem .5rem;border-radius:3px;border-left:2px solid var(--border);transition:all .15s;line-height:1.4}
.toc-list li a:hover{color:var(--accent);border-color:var(--accent);background:rgba(0,255,136,.04)}
.toc-list li a.active{color:var(--accent);border-color:var(--accent)}
.related-title{font-family:var(--mono);font-size:.65rem;color:var(--text-dim);text-transform:uppercase;letter-spacing:.12em;margin:2rem 0 .75rem}
.related-post{display:block;padding:.6rem .5rem;border-radius:4px;margin-bottom:.25rem;transition:background .15s}
.related-post:hover{background:rgba(0,255,136,.04)}
.related-post-cat{font-family:var(--mono);font-size:.6rem;color:var(--accent2);text-transform:uppercase;letter-spacing:.08em;margin-bottom:.2rem}
.related-post-title{font-size:.78rem;color:var(--text);line-height:1.35}

/* Progress bar */
.read-progress{position:fixed;top:0;left:0;height:2px;background:var(--accent);z-index:1000;transition:width .1s}

@media(max-width:1200px){.page{grid-template-columns:220px 1fr}.sidebar-right{display:none}}
@media(max-width:768px){.page{grid-template-columns:1fr}.sidebar-left{display:none}article{padding:2rem 1.25rem}}
</style>

## The Upgrade Problem

Kubernetes releases a new minor version every ~4 months. AWS EKS supports each version for approximately 14 months. That means you're upgrading every few months or you're accumulating technical debt and security exposure. Most teams dread EKS upgrades because they cause pod evictions, application restarts, and customer-visible errors.

After one painful upgrade that caused 12 minutes of degraded service, we designed this blue-green node group approach that has since delivered **6 consecutive upgrades with zero customer impact**.

<div class="callout callout-info"><span class="callout-icon">ℹ️</span><span>This guide covers EKS managed node groups. Self-managed node groups follow similar principles but require more manual steps for AMI rotation.</span></div>

## Blue-Green Node Groups Explained

Instead of upgrading existing nodes in-place, we provision entirely new node groups on the target Kubernetes version (green), drain workloads onto them, then terminate the old nodes (blue). The key insight: **the control plane upgrade is separate from the data plane upgrade**.

<div class="diagram">
  <div class="diagram-title">Blue-Green Node Group Upgrade Flow</div>
  <svg viewBox="0 0 680 360" width="100%" style="max-width:680px;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#555"/></marker>
      <marker id="arr-g" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#00ff88"/></marker>
    </defs>
    <!-- Step labels -->
    <text x="20" y="22" font-family="JetBrains Mono,monospace" font-size="9" fill="#555">STEP 1: INITIAL STATE</text>
    <text x="240" y="22" font-family="JetBrains Mono,monospace" font-size="9" fill="#555">STEP 2: GREEN READY</text>
    <text x="460" y="22" font-family="JetBrains Mono,monospace" font-size="9" fill="#555">STEP 3: MIGRATED</text>

    <!-- Control Plane -->
    <rect x="20" y="35" width="190" height="28" rx="3" fill="#1c1c1c" stroke="#00ccff" stroke-width="1.5"/>
    <text x="115" y="53" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">EKS Control Plane v1.28</text>
    <rect x="240" y="35" width="190" height="28" rx="3" fill="#1c1c1c" stroke="#00ccff" stroke-width="1.5"/>
    <text x="335" y="53" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">EKS Control Plane v1.29</text>
    <rect x="460" y="35" width="190" height="28" rx="3" fill="#1c1c1c" stroke="#00ccff" stroke-width="1.5"/>
    <text x="555" y="53" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">EKS Control Plane v1.29</text>

    <!-- Blue nodes step1 -->
    <rect x="20" y="82" width="190" height="110" rx="5" fill="none" stroke="#4488ff" stroke-width="1.5"/>
    <text x="36" y="97" font-family="JetBrains Mono,monospace" font-size="8" fill="#4488ff">Blue nodes (v1.28)</text>
    <rect x="35" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#4488ff" stroke-width="1"/>
    <text x="60" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-1</text>
    <rect x="95" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#4488ff" stroke-width="1"/>
    <text x="120" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-2</text>
    <rect x="155" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#4488ff" stroke-width="1"/>
    <text x="180" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-3</text>
    <!-- pods on blue -->
    <rect x="35" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <rect x="62" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <rect x="89" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <rect x="116" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <rect x="143" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <rect x="170" y="138" width="22" height="14" rx="2" fill="#4488ff" opacity=".6"/>
    <text x="115" y="170" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">All pods running</text>

    <!-- Step 2 -->
    <rect x="240" y="82" width="190" height="110" rx="5" fill="none" stroke="#4488ff" stroke-width="1.5"/>
    <text x="256" y="97" font-family="JetBrains Mono,monospace" font-size="8" fill="#4488ff">Blue nodes (v1.28)</text>
    <rect x="255" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#4488ff" stroke-width="1"/>
    <text x="280" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-1</text>
    <rect x="315" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#555" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="340" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">cordoned</text>
    <rect x="375" y="104" width="50" height="24" rx="3" fill="#161616" stroke="#555" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="400" y="119" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">cordoned</text>
    <!-- green nodes appear -->
    <rect x="240" y="204" width="190" height="60" rx="5" fill="none" stroke="#00ff88" stroke-width="1.5"/>
    <text x="256" y="219" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88">Green nodes (v1.29)</text>
    <rect x="255" y="226" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="280" y="241" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-4</text>
    <rect x="315" y="226" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="340" y="241" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-5</text>
    <rect x="375" y="226" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="400" y="241" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-6</text>

    <!-- Step 3 -->
    <rect x="460" y="82" width="190" height="60" rx="5" fill="none" stroke="#444" stroke-width="1" stroke-dasharray="4,3"/>
    <text x="476" y="97" font-family="JetBrains Mono,monospace" font-size="8" fill="#444">Blue nodes (terminated)</text>
    <text x="555" y="128" font-family="JetBrains Mono,monospace" font-size="8" fill="#555" text-anchor="middle">🗑 deleted</text>
    <rect x="460" y="160" width="190" height="80" rx="5" fill="none" stroke="#00ff88" stroke-width="1.5"/>
    <text x="476" y="175" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88">Green nodes (all pods)</text>
    <rect x="475" y="182" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="500" y="197" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-4</text>
    <rect x="535" y="182" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="560" y="197" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-5</text>
    <rect x="595" y="182" width="50" height="24" rx="3" fill="#161616" stroke="#00ff88" stroke-width="1"/>
    <text x="620" y="197" font-family="JetBrains Mono,monospace" font-size="7" fill="#888" text-anchor="middle">node-6</text>
    <!-- pods on green -->
    <rect x="475" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>
    <rect x="502" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>
    <rect x="529" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>
    <rect x="556" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>
    <rect x="583" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>
    <rect x="610" y="216" width="22" height="12" rx="2" fill="#00ff88" opacity=".6"/>

    <!-- Arrows flow -->
    <line x1="215" y1="130" x2="238" y2="130" stroke="#555" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#arr)"/>
    <line x1="435" y1="200" x2="458" y2="200" stroke="#555" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#arr)"/>
    <!-- Pod migration arrow -->
    <path d="M 335,138 Q 335,200 335,225" stroke="#00ff88" stroke-width="1.5" fill="none" stroke-dasharray="4,2" marker-end="url(#arr-g)"/>
    <text x="345" y="185" font-family="JetBrains Mono,monospace" font-size="7" fill="#00ff88">drain</text>
  </svg>
</div>

## PodDisruptionBudgets Are Non-Negotiable

Before running a single `kubectl drain`, every deployment must have a PDB configured. Without them, draining a node can evict all replicas of a critical service simultaneously.

<pre><code><span class="kw">apiVersion</span>: policy/v1
<span class="kw">kind</span>: PodDisruptionBudget
<span class="kw">metadata</span>:
  <span class="prop">name</span>: api-service-pdb
<span class="kw">spec</span>:
  <span class="prop">maxUnavailable</span>: <span class="num">1</span>   <span class="cmt"># Never take down more than 1 pod at a time</span>
  <span class="prop">selector</span>:
    <span class="prop">matchLabels</span>:
      <span class="prop">app</span>: api-service

<span class="cmt">---</span>
<span class="cmt"># For critical services, use minAvailable instead</span>
<span class="kw">spec</span>:
  <span class="prop">minAvailable</span>: <span class="str">"80%"</span>  <span class="cmt"># Always keep 80% of pods running</span></code></pre>

## Automated Upgrade Script

We wrapped the entire procedure in a Bash script triggered by GitHub Actions. The script has three phases: **Pre-flight checks**, **Green node provisioning**, and **Drain and cleanup**. Crucially, it auto-aborts and rolls back if any phase detects degraded pod health.

<pre><code><span class="cmt">#!/bin/bash</span>
<span class="cmt"># eks-upgrade.sh — Phase 2: Drain blue nodes</span>

BLUE_NODES=$(kubectl get nodes -l nodegroup=blue -o name)

<span class="kw">for</span> node <span class="kw">in</span> $BLUE_NODES; <span class="kw">do</span>
  <span class="fn">echo</span> <span class="str">"Draining $node..."</span>

  <span class="cmt"># Cordon first (no new pods scheduled)</span>
  kubectl cordon <span class="var">$node</span>

  <span class="cmt"># Check pod health before draining</span>
  UNHEALTHY=$(kubectl get pods -A --field-selector spec.nodeName=<span class="var">${node#node/}</span>     | grep -v Running | grep -v Completed | wc -l)

  <span class="kw">if</span> [ <span class="var">$UNHEALTHY</span> -gt <span class="num">0</span> ]; <span class="kw">then</span>
    <span class="fn">echo</span> <span class="str">"❌ Unhealthy pods detected. Aborting."</span>
    kubectl uncordon <span class="var">$node</span>
    <span class="kw">exit</span> <span class="num">1</span>
  <span class="kw">fi</span>

  kubectl drain <span class="var">$node</span>     --ignore-daemonsets     --delete-emptydir-data     --timeout=300s
<span class="kw">done</span></code></pre>

## Upgrade Checklist

- ✅ Update EKS add-ons (kube-proxy, CoreDNS, vpc-cni) before node drain
- ✅ Verify all PDBs are in place with `kubectl get pdb -A`
- ✅ Scale down non-critical workloads before upgrade window
- ✅ Have a tested rollback procedure (keep blue nodes for 24 hours)
- ✅ Monitor error rates in CloudWatch during drain phase

<div class="callout callout-tip"><span class="callout-icon">💡</span><span>Keep your blue node group around for 24 hours after migration. If something goes wrong in production, you can quickly schedule pods back onto the old nodes while you investigate.</span></div>
