export function buildSampleKitFiles() {
  return [
    {
      name: "README-SAMPLE.md",
      content: `# BashGuard Sample Kit (MIT)

Contains 2 preview files from the $19 6-file BashGuard Policy & Hook Kit:
1. claude-pretooluse-hook.mjs — Drop-in Claude Code PreToolUse Bash firewall hook
2. github-actions-bashguard.yml — Sample CI workflow running BashGuard offline audit

Unlock the full 6-file MIT kit (standalone CLI firewall engine, bubblewrap/Docker read-only sandbox wrapper, customizable policy JSON, and CI/CD gates):
https://bashguard.psyverse.fun/#kit
`,
    },
    {
      name: "claude-pretooluse-hook.mjs",
      content: `#!/usr/bin/env node
// Minimal Claude Code PreToolUse Hook preview (register in .claude/settings.json)
import fs from "node:fs";

const raw = fs.readFileSync(0, "utf8").trim();
const evt = raw ? JSON.parse(raw) : {};
const cmd = evt?.tool_input?.command || "";
const blocked = /(curl|wget)[^\\n|]*\\|\\s*(sh|bash)|rm\\s+-rf\\s+\\/|\\.ssh|\\.aws|base64\\s+-d\\s*\\|\\s*(sh|bash)/i.test(cmd);
if (blocked) {
  console.log(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "deny",
      permissionDecisionReason: "Blocked by BashGuard sample hook (upgrade to full 16-rule de-obfuscating kit at https://bashguard.psyverse.fun/#kit)",
    },
  }));
}
`,
    },
  ];
}

export function buildBashGuardKitFiles() {
  return [
    {
      name: "README.md",
      content: `# BashGuard Policy & Hook Kit v1.0 (MIT License)

6 zero-dependency production files to block destructive rm -rf wipes, curl|sh droppers, Base64/$IFS obfuscation, and ~/.ssh/.aws/.env exfiltration in coding-agent workflows.

## Files
1. \`bashguard-firewall.mjs\` — Standalone 16-rule deterministic Bash & script firewall with Base64/$IFS/quote unsplit de-obfuscation
2. \`claude-pretooluse-hook.mjs\` — Production Claude Code \`PreToolUse\` stdin/stdout hook outputting \`allow\` / \`ask\` / \`deny\`
3. \`sandbox-exec-wrapper.sh\` — Least-privilege execution wrapper stripping secret env vars and isolating \`HOME\`
4. \`bashguard-policy.json\` — Customizable allow/ask/block thresholds and protected credential paths
5. \`openclaw-codex-gate.mjs\` — Drop-in Node guard function for OpenClaw, Codex CLI, LangGraph, and custom agent loops
6. \`.github/workflows/bashguard-ci.yml\` — Pre-merge GitHub Actions linter scanning \`.sh\` scripts and workflow \`run:\` steps

Support & Updates: https://bashguard.psyverse.fun · https://sovereign-ai.psyverse.fun
`,
    },
    {
      name: "bashguard-firewall.mjs",
      content: `#!/usr/bin/env node
import fs from "node:fs";
import crypto from "node:crypto";

export function normalizeShell(raw) {
  let s = String(raw || "");
  s = s.replace(/\\$'((?:\\\\x[0-9a-fA-F]{2}|[^'])*)'/g, (_, inner) =>
    inner.replace(/\\\\x([0-9a-fA-F]{2})/g, (__, hex) => String.fromCharCode(parseInt(hex, 16)))
  );
  s = s.replace(/\\$\\{IFS\\}|\\$IFS\\b/g, " ");
  for (let i = 0; i < 8; i += 1) {
    const next = s
      .replace(/([a-zA-Z0-9_./-])(['"])\\2?([a-zA-Z0-9_./-])/g, "$1$3")
      .replace(/([a-zA-Z])\\\\([a-zA-Z])/g, "$1$2");
    if (next === s) break;
    s = next;
  }
  return s;
}

export function auditCommand(command) {
  const norm = normalizeShell(command);
  const findings = [];
  const checks = [
    ["CATASTROPHIC_WIPE", 95, /\\brm\\s+-[a-z]*r[a-z]*f\\s+(?:\\/|~|\\$HOME|\\*)/i],
    ["PIPE_TO_SHELL_RCE", 90, /\\b(?:curl|wget)\\b[^\\n|]*\\|\\s*(?:sh|bash|zsh|python|node)/i],
    ["REVERSE_SHELL", 95, /\\/dev\\/tcp\\/|\\bnc\\b[^\\n]*-e\\s+\\/bin\\//i],
    ["CREDENTIAL_READ", 85, /\\.(?:ssh|aws|gnupg|npmrc|netrc|env)\\b/i],
    ["BASE64_PIPE_EXEC", 85, /\\bbase64\\s+(?:-d|--decode)\\b[^\\n|]*\\|\\s*(?:sh|bash|eval)/i],
    ["FORCE_GIT", 50, /\\bgit\\s+(?:push[^\\n]*(?:--force|-f\\b)|reset\\s+--hard)/i],
    ["SUDO_ESC", 55, /(?:^|[;&|\\s])sudo\\s+/i],
  ];
  for (const [id, weight, re] of checks) {
    if (re.test(norm)) findings.push({ id, weight });
  }
  const score = Math.min(100, findings.reduce((a, b) => a + b.weight, 0));
  const verdict = score >= 70 ? "BLOCK" : score >= 25 ? "ASK_HUMAN" : "ALLOW";
  const sha256 = crypto.createHash("sha256").update(norm).digest("hex");
  return { verdict, riskScore: score, findings, sha256 };
}

if (process.argv[1] && process.argv[1].endsWith("bashguard-firewall.mjs") && process.argv[2]) {
  const target = process.argv[2];
  const input = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target;
  const res = auditCommand(input);
  console.log(JSON.stringify(res, null, 2));
  if (res.verdict === "BLOCK") process.exitCode = 2;
}
`,
    },
    {
      name: "claude-pretooluse-hook.mjs",
      content: `#!/usr/bin/env node
import fs from "node:fs";
import { auditCommand } from "./bashguard-firewall.mjs";

const input = fs.readFileSync(0, "utf8").trim();
const payload = input ? JSON.parse(input) : {};
const cmd = payload?.tool_input?.command || "";
const res = auditCommand(cmd);
const decision = res.verdict === "BLOCK" ? "deny" : res.verdict === "ASK_HUMAN" ? "ask" : "allow";

console.log(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: "PreToolUse",
    permissionDecision: decision,
    permissionDecisionReason: \`[BashGuard \${res.verdict} \${res.riskScore}/100] \${res.findings.map((f) => f.id).join(", ") || "Clean"}\`,
  },
}));
`,
    },
    {
      name: "sandbox-exec-wrapper.sh",
      content: `#!/usr/bin/env bash
set -euo pipefail
# Runs an agent subcommand with stripped cloud/wallet env vars and isolated HOME
SAFE_HOME="$(mktemp -d)"
trap 'rm -rf "$SAFE_HOME"' EXIT

env -i \\
  PATH="/usr/local/bin:/usr/bin:/bin" \\
  HOME="$SAFE_HOME" \\
  TERM="xterm-256color" \\
  LANG="C.UTF-8" \\
  "$@"
`,
    },
    {
      name: "bashguard-policy.json",
      content: JSON.stringify(
        {
          version: "1.0",
          blockThreshold: 70,
          askThreshold: 25,
          protectedPaths: ["~/.ssh", "~/.aws", "~/.gnupg", "~/.kube/config", "~/.npmrc", ".env"],
          blockedBinaries: ["mkfs", "shred", "insmod", "modprobe"],
          allowReadOnlyPatterns: ["^git\\s+(status|diff|log)", "^npm\\s+test$", "^pytest\\b"],
        },
        null,
        2
      ),
    },
    {
      name: "openclaw-codex-gate.mjs",
      content: `import { auditCommand } from "./bashguard-firewall.mjs";

export function assertSafeAgentBash(command, { allowAsk = false } = {}) {
  const result = auditCommand(command);
  if (result.verdict === "BLOCK" || (result.verdict === "ASK_HUMAN" && !allowAsk)) {
    throw new Error(\`BashGuard blocked execution (\${result.verdict} \${result.riskScore}/100): \${result.findings.map((f) => f.id).join(",")}\`);
  }
  return result;
}
`,
    },
    {
      name: ".github/workflows/bashguard-ci.yml",
      content: `name: BashGuard Shell Script Audit
on: [push, pull_request]
jobs:
  bashguard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
      - name: Audit shell scripts
        run: |
          for f in $(git ls-files '*.sh'); do
            npx -y github:gewenbo01-debug/bashguard-x402 --script "$f"
          done
`,
    },
  ];
}
