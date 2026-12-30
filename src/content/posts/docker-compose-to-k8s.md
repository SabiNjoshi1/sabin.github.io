---
title: "From Docker Compose to Kubernetes: A Production Migration Guide"
description: "Migrating workloads from Docker Compose to Kubernetes \u2014 translating services to Deployments, handling secrets and ConfigMaps, setting up Ingress, health checks, resource limits, and HPA for auto-scaling."
date: 2025-08-28
category: "devops"
tags: ["docker", "kubernetes", "devops", "migration", "helm", "ingress", "hpa"]
readTime: "9 min read"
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
.prose code{font-family:var(--mono);font-size:.82rem;background:var(--bg3);border:1px solid var(--border);padding:.15rem .35rem;border-radius:3px;color:var(--accent2)}
.prose pre{background:var(--bg2);border:1px solid var(--border2);border-radius:6px;padding:1.25rem 1.5rem;margin:1.5rem 0;overflow-x:auto}
.prose pre code{background:none;border:none;padding:0;font-size:.8rem;color:var(--text);line-height:1.7}
.kw{color:#c678dd}.fn{color:#61afef}.str{color:#98c379}.num{color:#d19a66}.cmt{color:var(--muted);font-style:italic}.var{color:#e06c75}.prop{color:#e5c07b}
.cl{border-radius:6px;padding:1rem 1.25rem;margin:1.5rem 0;display:flex;gap:.75rem;align-items:flex-start;font-size:.88rem}
.ci{background:rgba(0,204,255,.06);border:1px solid rgba(0,204,255,.2);color:var(--dim)}
.cw{background:rgba(255,107,53,.06);border:1px solid rgba(255,107,53,.2);color:var(--dim)}
.ct{background:rgba(0,255,136,.06);border:1px solid rgba(0,255,136,.2);color:var(--dim)}
.ico{font-size:1rem;flex-shrink:0;margin-top:.05rem}
.dg{background:var(--bg2);border:1px solid var(--border2);border-radius:8px;padding:2rem;margin:2rem 0;overflow-x:auto}
.dt{font-family:var(--mono);font-size:.68rem;color:var(--dim);text-transform:uppercase;letter-spacing:.12em;margin-bottom:1.5rem;display:flex;align-items:center;gap:.5rem}
.dt::before{content:'';display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent)}
.sg{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:1rem;margin:1.5rem 0}
.sc{background:var(--bg2);border:1px solid var(--border);border-radius:6px;padding:1rem;text-align:center}
.sn{font-family:var(--mono);font-size:1.6rem;font-weight:700;color:var(--accent);line-height:1}
.sl2{font-size:.75rem;color:var(--dim);margin-top:.35rem}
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

## When to Make the Jump

Docker Compose is excellent for local development and simple single-host deployments. But it has hard limits: no built-in high availability, no auto-scaling, manual rolling updates, and limited health check orchestration. If you're running more than 3–4 services in production and need reliability, Kubernetes is the right next step.

<div class="cl ci"><span class="ico">ℹ️</span><span>Don't migrate to Kubernetes because it's fashionable. Migrate when you need: multi-host deployment, automated failover, auto-scaling, or more sophisticated rolling update strategies.</span></div>

## Compose → Kubernetes Mapping

<div class="dg">
  <div class="dt">Docker Compose to Kubernetes Concept Mapping</div>
  <svg viewBox="0 0 680 310" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>{arr('a','#555')}{arr('ag','#00ff88')}</defs>
    <!-- Left column headers -->
    <rect x="20" y="20" width="280" height="35" rx="4" fill="#1c1c1c" stroke="#00ccff" stroke-width="1.5"/>
    <text x="160" y="42" font-family="JetBrains Mono,monospace" font-size="9" fill="#00ccff" text-anchor="middle">Docker Compose</text>
    <!-- Right column headers -->
    <rect x="380" y="20" width="280" height="35" rx="4" fill="#1c1c1c" stroke="#00ff88" stroke-width="1.5"/>
    <text x="520" y="42" font-family="JetBrains Mono,monospace" font-size="9" fill="#00ff88" text-anchor="middle">Kubernetes</text>
    <!-- Rows -->
    <rect x="20" y="70" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="90" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">service</text>
    <rect x="380" y="70" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="90" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">Deployment + Service</text>
    <line x1="300" y1="86" x2="379" y2="86" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>

    <rect x="20" y="112" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="132" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">environment: variables</text>
    <rect x="380" y="112" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="132" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">ConfigMap + env:</text>
    <line x1="300" y1="128" x2="379" y2="128" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>

    <rect x="20" y="154" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="174" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">secrets:</text>
    <rect x="380" y="154" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="174" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">Secret + envFrom:</text>
    <line x1="300" y1="170" x2="379" y2="170" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>

    <rect x="20" y="196" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="216" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">volumes:</text>
    <rect x="380" y="196" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="216" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">PersistentVolumeClaim</text>
    <line x1="300" y1="212" x2="379" y2="212" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>

    <rect x="20" y="238" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="258" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">ports: "80:80"</text>
    <rect x="380" y="238" width="280" height="32" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="258" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">Ingress + Service</text>
    <line x1="300" y1="254" x2="379" y2="254" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>

    <rect x="20" y="278" width="280" height="22" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="160" y="293" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">deploy.replicas: 2</text>
    <rect x="380" y="278" width="280" height="22" rx="3" fill="#161616" stroke="#222" stroke-width="1"/>
    <text x="520" y="293" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">Deployment.replicas + HPA</text>
    <line x1="300" y1="289" x2="379" y2="289" stroke="#00ff88" stroke-width="1.5" marker-end="url(#ag)"/>
  </svg>
</div>

## Translating a Service

<pre><code><span class="cmt"># docker-compose.yml (before)</span>
services:
  api:
    image: myorg/api:latest
    ports: [<span class="str">"3000:3000"</span>]
    environment:
      DATABASE_URL: postgres://db:5432/app
    secrets: [db_password]
    deploy:
      replicas: 2
      resources:
        limits: { cpus: '0.5', memory: 512M }

<span class="cmt">---</span>
<span class="cmt"># kubernetes/deployment.yaml (after)</span>
<span class="kw">apiVersion</span>: apps/v1
<span class="kw">kind</span>: Deployment
<span class="kw">metadata</span>: { <span class="prop">name</span>: api }
<span class="kw">spec</span>:
  <span class="prop">replicas</span>: <span class="num">2</span>
  <span class="prop">selector</span>: { <span class="prop">matchLabels</span>: { <span class="prop">app</span>: api } }
  <span class="prop">template</span>:
    <span class="prop">metadata</span>: { <span class="prop">labels</span>: { <span class="prop">app</span>: api } }
    <span class="prop">spec</span>:
      <span class="prop">containers</span>:
      - <span class="prop">name</span>: api
        <span class="prop">image</span>: myorg/api:1.2.3  <span class="cmt"># pinned tag, not latest!</span>
        <span class="prop">ports</span>: [{ <span class="prop">containerPort</span>: <span class="num">3000</span> }]
        <span class="prop">env</span>:
        - { <span class="prop">name</span>: DATABASE_URL, <span class="prop">value</span>: <span class="str">"postgres://db:5432/app"</span> }
        <span class="prop">envFrom</span>:
        - <span class="prop">secretRef</span>: { <span class="prop">name</span>: api-secrets }
        <span class="prop">resources</span>:
          <span class="prop">limits</span>:   { <span class="prop">cpu</span>: 500m, <span class="prop">memory</span>: 512Mi }
          <span class="prop">requests</span>: { <span class="prop">cpu</span>: 100m, <span class="prop">memory</span>: 128Mi }  <span class="cmt"># always set requests!</span>
        <span class="prop">livenessProbe</span>:
          <span class="prop">httpGet</span>: { <span class="prop">path</span>: /health, <span class="prop">port</span>: <span class="num">3000</span> }
          <span class="prop">initialDelaySeconds</span>: <span class="num">10</span>
        <span class="prop">readinessProbe</span>:
          <span class="prop">httpGet</span>: { <span class="prop">path</span>: /ready, <span class="prop">port</span>: <span class="num">3000</span> }
          <span class="prop">initialDelaySeconds</span>: <span class="num">5</span></code></pre>

## Horizontal Pod Autoscaler

<pre><code><span class="kw">apiVersion</span>: autoscaling/v2
<span class="kw">kind</span>: HorizontalPodAutoscaler
<span class="kw">metadata</span>: { <span class="prop">name</span>: api-hpa }
<span class="kw">spec</span>:
  <span class="prop">scaleTargetRef</span>:
    <span class="prop">apiVersion</span>: apps/v1
    <span class="prop">kind</span>: Deployment
    <span class="prop">name</span>: api
  <span class="prop">minReplicas</span>: <span class="num">2</span>
  <span class="prop">maxReplicas</span>: <span class="num">20</span>
  <span class="prop">metrics</span>:
  - <span class="prop">type</span>: Resource
    <span class="prop">resource</span>:
      <span class="prop">name</span>: cpu
      <span class="prop">target</span>: { <span class="prop">type</span>: Utilization, <span class="prop">averageUtilization</span>: <span class="num">70</span> }</code></pre>

## Use Helm for Packaging

Once you have more than 3–4 YAML files per service, Helm charts become essential. They let you template environment-specific values, manage upgrades with rollback, and share service patterns across teams. Use `helm create` to bootstrap a chart from your existing YAML.

<div class="cl cw"><span class="ico">⚠️</span><span>Never use <code>image: latest</code> in Kubernetes. Always pin to a specific tag or digest. <code>imagePullPolicy: Always</code> with <code>latest</code> means your deployment can change behavior between pod restarts — this has caused production incidents.</span></div>
