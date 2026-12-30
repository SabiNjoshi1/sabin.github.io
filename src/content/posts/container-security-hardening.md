---
title: "Container Security Hardening: Docker, Kubernetes & Supply Chain"
description: "Complete container security guide \u2014 Dockerfile hardening, Trivy image scanning, Kubernetes Pod Security Standards, OPA Gatekeeper, runtime security with Falco, and software supply chain with cosign + SBOM."
date: 2025-08-25
category: "security"
tags: ["containers", "docker", "kubernetes", "security", "trivy", "falco", "opa", "supply-chain", "sbom"]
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

## Container Threat Model

Container security spans four layers: **image** (what's in it), **registry** (who can push/pull), **runtime** (what it can do), and **supply chain** (proving what you built is what deployed). Ignore any layer and you have a gap.

## Dockerfile Hardening

<pre><code><span class="cmt"># ❌ Insecure — common mistakes</span>
<span class="kw">FROM</span> node:latest                      <span class="cmt"># mutable tag</span>
<span class="kw">COPY</span> . /app                           <span class="cmt"># copies .env and secrets</span>
<span class="kw">RUN</span> npm install                       <span class="cmt"># installs dev deps, runs as root</span>
<span class="kw">CMD</span> [<span class="str">"node"</span>, <span class="str">"server.js"</span>]              <span class="cmt"># runs as root</span>

<span class="cmt"># ✅ Hardened</span>
<span class="kw">FROM</span> node:<span class="num">20.17</span>.0-alpine3.20          <span class="cmt"># pinned + minimal OS</span>
<span class="kw">WORKDIR</span> /app
<span class="kw">COPY</span> package*.json ./
<span class="kw">RUN</span> npm ci --only=production && npm cache clean --force
<span class="kw">COPY</span> --chown=node:node src/ ./src/
<span class="kw">USER</span> node                             <span class="cmt"># never root</span>
<span class="kw">EXPOSE</span> <span class="num">3000</span>
<span class="kw">CMD</span> [<span class="str">"node"</span>, <span class="str">"--max-old-space-size=256"</span>, <span class="str">"src/server.js"</span>]</code></pre>

## Image Scanning Pipeline

<div class="dg">
  <div class="dt">Container Security CI Pipeline</div>
  <svg viewBox="0 0 700 230" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>{arr('a','#555')}{arr('ar','#ff6b35')}{arr('ag','#00ff88')}</defs>
    <rect x="10" y="85" width="75" height="45" rx="4" fill="#1c1c1c" stroke="#555" stroke-width="1.2"/>
    <text x="47" y="107" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">Git Push</text>
    <rect x="105" y="75" width="90" height="65" rx="4" fill="#1c1c1c" stroke="#00ccff" stroke-width="1.2"/>
    <text x="150" y="100" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">docker build</text>
    <text x="150" y="114" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">multi-stage</text>
    <text x="150" y="127" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">hadolint</text>
    <line x1="85" y1="108" x2="104" y2="108" stroke="#555" stroke-width="1.2" marker-end="url(#a)"/>
    <rect x="215" y="75" width="90" height="65" rx="4" fill="#1c1c1c" stroke="#ff6b35" stroke-width="1.5"/>
    <text x="260" y="100" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35" text-anchor="middle">Trivy Scan</text>
    <text x="260" y="114" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">CVE + secrets</text>
    <text x="260" y="127" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">CRITICAL → fail</text>
    <line x1="195" y1="108" x2="214" y2="108" stroke="#555" stroke-width="1.2" marker-end="url(#a)"/>
    <rect x="325" y="75" width="90" height="65" rx="4" fill="#1c1c1c" stroke="#c678dd" stroke-width="1.2"/>
    <text x="370" y="100" font-family="JetBrains Mono,monospace" font-size="8" fill="#c678dd" text-anchor="middle">SBOM + Sign</text>
    <text x="370" y="114" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">syft + cosign</text>
    <text x="370" y="127" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">attest image</text>
    <line x1="305" y1="108" x2="324" y2="108" stroke="#555" stroke-width="1.2" marker-end="url(#a)"/>
    <rect x="435" y="75" width="90" height="65" rx="4" fill="#1c1c1c" stroke="#00ff88" stroke-width="1.5"/>
    <text x="480" y="100" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">ECR Push</text>
    <text x="480" y="114" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">immutable tags</text>
    <text x="480" y="127" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">scan on push</text>
    <line x1="415" y1="108" x2="434" y2="108" stroke="#00ff88" stroke-width="1.2" marker-end="url(#ag)"/>
    <rect x="545" y="85" width="90" height="45" rx="4" fill="#1c1c1c" stroke="#555" stroke-width="1.2"/>
    <text x="590" y="107" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">Deploy</text>
    <text x="590" y="121" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">sig verified</text>
    <line x1="525" y1="108" x2="544" y2="108" stroke="#555" stroke-width="1.2" marker-end="url(#a)"/>
    <!-- Fail path -->
    <line x1="260" y1="140" x2="260" y2="175" stroke="#ff6b35" stroke-width="1.5" stroke-dasharray="4,2" marker-end="url(#ar)"/>
    <rect x="205" y="175" width="110" height="35" rx="4" fill="#1c1c1c" stroke="#ff6b35" stroke-width="1"/>
    <text x="260" y="192" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35" text-anchor="middle">BLOCK + Slack Alert</text>
    <text x="260" y="205" font-family="JetBrains Mono,monospace" font-size="7" fill="#555" text-anchor="middle">PR comment + ticket</text>
  </svg>
</div>

## Kubernetes Pod Security Standards

Apply the `restricted` PSS profile to all namespaces. It enforces non-root, read-only root filesystem, dropped capabilities, and seccomp profiles.

<pre><code>kubectl label namespace production   pod-security.kubernetes.io/enforce=restricted   pod-security.kubernetes.io/warn=restricted

<span class="cmt">---</span>
<span class="cmt"># Compliant pod securityContext</span>
<span class="prop">securityContext</span>:
  <span class="prop">runAsNonRoot</span>: <span class="prop">true</span>
  <span class="prop">runAsUser</span>: <span class="num">1000</span>
  <span class="prop">readOnlyRootFilesystem</span>: <span class="prop">true</span>
  <span class="prop">allowPrivilegeEscalation</span>: <span class="prop">false</span>
  <span class="prop">seccompProfile</span>: { <span class="prop">type</span>: RuntimeDefault }
  <span class="prop">capabilities</span>: { <span class="prop">drop</span>: [<span class="str">"ALL"</span>] }</code></pre>

## Runtime Security with Falco

Falco monitors kernel syscalls to detect suspicious behavior at runtime — container spawning a shell, reading sensitive files, unexpected outbound connections. It's the IDS for your Kubernetes cluster.

<pre><code><span class="cmt"># Alert if container spawns a shell</span>
- rule: Shell spawned in container
  condition: spawned_process and container and shell_procs
  output: >
    Shell in container
    (user=%user.name img=%container.image.repository
     cmd=%proc.cmdline)
  priority: WARNING</code></pre>

<div class="cl ct"><span class="ico">💡</span><span>Run Falco in warning-only mode for two weeks first. You'll discover legitimate behaviors (sidecar init scripts) that need allowlisting before enabling prevention mode.</span></div>

## Supply Chain Security with cosign

Sign images with cosign and use OPA Gatekeeper to reject pods whose images aren't signed by your CI pipeline. Even if an attacker gains registry access, they cannot deploy unsigned images.

<pre><code><span class="cmt"># Sign with cosign (keyless, OIDC-based)</span>
cosign sign   --certificate-identity=https://github.com/org/app/.github/workflows/build.yml@refs/heads/main   --certificate-oidc-issuer=https://token.actions.githubusercontent.com   $ECR/$IMAGE:$TAG

<span class="cmt"># Verify before deployment</span>
cosign verify   --certificate-identity=...   --certificate-oidc-issuer=...   $ECR/$IMAGE:$TAG</code></pre>
