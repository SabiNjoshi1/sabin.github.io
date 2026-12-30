---
title: "Designing a PCI-DSS Compliant Platform on AWS"
description: "Architecting a PCI-DSS Level 1 compliant platform on AWS \u2014 featuring network segmentation, encryption everywhere, comprehensive audit logging, and continuous compliance monitoring."
date: 2025-07-13
category: "security"
tags: ["pci-dss", "compliance", "encryption", "audit", "security-hub", "waf"]
readTime: "14 min read"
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

## Understanding PCI-DSS Scope

PCI-DSS applies to any system that stores, processes, or transmits cardholder data (CHD). The most important architectural decision you'll make is **minimizing scope** — the fewer systems that touch CHD, the fewer systems you need to secure and audit.

Our architecture uses tokenization via a third-party vault (Basis Theory) so that our primary application layer never touches raw PANs. Only our payment processing microservice is in-scope for PCI.

<div class="callout callout-tip"><span class="callout-icon">💡</span><span>Tokenize card data before it reaches your application. Use Stripe, Braintree, or a dedicated vault. This keeps the majority of your infrastructure out of PCI scope entirely.</span></div>

## Network Segmentation

PCI Requirement 1 mandates isolation of the cardholder data environment (CDE). We implement this with dedicated VPCs, strict NACLs, and AWS Network Firewall.

<div class="diagram">
  <div class="diagram-title">PCI-DSS Network Segmentation on AWS</div>
  <svg viewBox="0 0 680 420" width="100%" style="max-width:680px;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">
    <defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L9,5 L0,9 Z" fill="#555"/></marker></defs>
    <!-- Internet -->
    <ellipse cx="340" cy="28" rx="80" ry="18" fill="#1c1c1c" stroke="#555" stroke-width="1.2"/>
    <text x="340" y="32" font-family="JetBrains Mono,monospace" font-size="9" fill="#888" text-anchor="middle">Internet</text>
    <!-- WAF / Shield -->
    <rect x="275" y="62" width="130" height="26" rx="3" fill="#1c1c1c" stroke="#ff6b35" stroke-width="1.2"/>
    <text x="340" y="79" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35" text-anchor="middle">WAF + AWS Shield</text>
    <line x1="340" y1="46" x2="340" y2="61" stroke="#555" stroke-width="1.2" marker-end="url(#a)"/>
    <!-- DMZ VPC -->
    <rect x="30" y="108" width="620" height="80" rx="6" fill="none" stroke="#2a2a2a" stroke-width="1.5" stroke-dasharray="5,3"/>
    <text x="46" y="124" font-family="JetBrains Mono,monospace" font-size="8" fill="#555">DMZ VPC (public subnets)</text>
    <rect x="120" y="130" width="110" height="26" rx="3" fill="#161616" stroke="#00ccff" stroke-width="1"/>
    <text x="175" y="147" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">ALB / NLB</text>
    <rect x="450" y="130" width="110" height="26" rx="3" fill="#161616" stroke="#00ccff" stroke-width="1"/>
    <text x="505" y="147" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ccff" text-anchor="middle">VPN Gateway</text>
    <line x1="340" y1="88" x2="175" y2="129" stroke="#555" stroke-width="1" marker-end="url(#a)"/>

    <!-- App VPC -->
    <rect x="30" y="206" width="300" height="90" rx="6" fill="none" stroke="#2a2a2a" stroke-width="1.5" stroke-dasharray="5,3"/>
    <text x="46" y="222" font-family="JetBrains Mono,monospace" font-size="8" fill="#555">App VPC (private subnets)</text>
    <rect x="50" y="230" width="100" height="26" rx="3" fill="#161616" stroke="#888" stroke-width="1"/>
    <text x="100" y="247" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">App Services</text>
    <rect x="180" y="230" width="120" height="26" rx="3" fill="#161616" stroke="#888" stroke-width="1"/>
    <text x="240" y="247" font-family="JetBrains Mono,monospace" font-size="8" fill="#888" text-anchor="middle">Non-PCI workloads</text>
    <line x1="175" y1="156" x2="150" y2="205" stroke="#555" stroke-width="1" stroke-dasharray="3,2" marker-end="url(#a)"/>

    <!-- CDE VPC -->
    <rect x="350" y="206" width="300" height="90" rx="6" fill="none" stroke="#ff6b35" stroke-width="1.5"/>
    <text x="366" y="222" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35">CDE VPC ⚠ PCI scope</text>
    <rect x="370" y="230" width="100" height="26" rx="3" fill="#1c1c1c" stroke="#ff6b35" stroke-width="1.2"/>
    <text x="420" y="247" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35" text-anchor="middle">Payment Svc</text>
    <rect x="520" y="230" width="100" height="26" rx="3" fill="#1c1c1c" stroke="#ff6b35" stroke-width="1.2"/>
    <text x="570" y="247" font-family="JetBrains Mono,monospace" font-size="8" fill="#ff6b35" text-anchor="middle">Token Vault</text>
    <line x1="175" y1="156" x2="420" y2="205" stroke="#ff6b35" stroke-width="1" stroke-dasharray="3,2" marker-end="url(#a)"/>

    <!-- Network Firewall -->
    <rect x="155" y="310" width="200" height="26" rx="3" fill="#1c1c1c" stroke="#c678dd" stroke-width="1.2"/>
    <text x="255" y="327" font-family="JetBrains Mono,monospace" font-size="8" fill="#c678dd" text-anchor="middle">AWS Network Firewall</text>
    <line x1="180" y1="296" x2="230" y2="309" stroke="#555" stroke-width="1" stroke-dasharray="2,2" marker-end="url(#a)"/>
    <line x1="420" y1="296" x2="280" y2="309" stroke="#555" stroke-width="1" stroke-dasharray="2,2" marker-end="url(#a)"/>

    <!-- Logging -->
    <rect x="420" y="310" width="200" height="26" rx="3" fill="#1c1c1c" stroke="#00ff88" stroke-width="1.2"/>
    <text x="520" y="327" font-family="JetBrains Mono,monospace" font-size="8" fill="#00ff88" text-anchor="middle">CloudTrail + Security Hub</text>
    <line x1="570" y1="296" x2="520" y2="309" stroke="#555" stroke-width="1" stroke-dasharray="2,2" marker-end="url(#a)"/>

    <!-- Labels -->
    <text x="340" y="375" font-family="JetBrains Mono,monospace" font-size="8" fill="#555" text-anchor="middle">All cross-VPC traffic via Transit Gateway with firewall inspection</text>
    <text x="340" y="390" font-family="JetBrains Mono,monospace" font-size="8" fill="#555" text-anchor="middle">CDE has zero internet egress — all external calls via PrivateLink</text>
  </svg>
</div>

## Encryption Requirements (Req. 3 & 4)

PCI requires encryption of CHD at rest and in transit. Our implementation:

- **At rest:** All EBS volumes, RDS instances, and S3 buckets encrypted with KMS CMKs. Key rotation enabled with 90-day policy.
- **In transit:** TLS 1.2 minimum enforced at ALB, API Gateway, and all internal service-to-service communication via mTLS.
- **Key management:** AWS KMS with CloudHSM for HSM-backed keys in the CDE.

<pre><code><span class="cmt"># KMS key with automatic rotation</span>
<span class="kw">resource</span> <span class="str">"aws_kms_key"</span> <span class="str">"cde_key"</span> {
  description             = <span class="str">"CDE data encryption key"</span>
  enable_key_rotation     = <span class="prop">true</span>
  deletion_window_in_days = <span class="num">30</span>
  policy = <span class="fn">jsonencode</span>({
    Statement = [{
      Effect    = <span class="str">"Allow"</span>
      Principal = { AWS = <span class="str">"arn:aws:iam::ACCOUNT:root"</span> }
      Action    = [<span class="str">"kms:*"</span>]
      Resource  = <span class="str">"*"</span>
      Condition = {
        StringEquals = {
          <span class="str">"kms:ViaService"</span> = <span class="str">"rds.us-east-1.amazonaws.com"</span>
        }
      }
    }]
  })
}</code></pre>

## Audit Logging (Req. 10)

PCI requires logging all access to system components and cardholder data. We use a centralized logging architecture: CloudTrail feeds into S3 with integrity validation, Athena for querying, and OpenSearch for real-time alerting.

<div class="callout callout-warn"><span class="callout-icon">⚠️</span><span>PCI requires <strong>12 months</strong> of log retention, with the most recent 3 months immediately accessible. S3 Intelligent-Tiering makes this cost-effective — recent logs on Standard, older logs on Glacier Instant Retrieval.</span></div>

## Continuous Compliance with Security Hub

Manual audits aren't enough. We run AWS Security Hub with the PCI-DSS standard enabled, which checks over 200 controls automatically. Failed controls trigger PagerDuty alerts and are tracked in a dedicated compliance dashboard. Our current score: **97.8% passing controls**.

## Working with a QSA

A Qualified Security Assessor (QSA) will audit your environment for Level 1 compliance. Key tips: document your network diagrams meticulously, maintain a data flow diagram showing where CHD moves, and use AWS Artifact to provide compliance reports (SOC 2, ISO 27001) as supporting evidence. The audit process takes 2–3 months; start early.
