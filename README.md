# BashGuard x402 · Coding-Agent Bash Firewall & Claude Code PreToolUse Gate

[![Glama MCP Connector](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/bashguard-x402/badge.svg)](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/bashguard-x402)
[![BashGuard Audited](https://bashguard.psyverse.fun/badge.svg?scenario=curl_pipe_sh_exfil)](https://bashguard.psyverse.fun/report?scenario=curl_pipe_sh_exfil)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-gewenbo01-debug-bashguard-x402-9cb71814/badge.svg)](https://www.tensorblock.co/mcp/servers/github-gewenbo01-debug-bashguard-x402-9cb71814)


Deterministic sub-5ms Bash & shell command firewall, Base64/`$IFS`/quote-split de-obfuscator, `~/.ssh`/`~/.aws`/`.env` exfiltration blocker, and Claude Code `PreToolUse` hook generator — zero external dependencies, pure Node.js >=20.

## Links

- **Live Web & Firewall Tester:** [bashguard.psyverse.fun](https://bashguard.psyverse.fun)
- **Streamable HTTP MCP:** `https://bashguard.psyverse.fun/mcp`
- **Glama Connector:** [glama.ai/mcp/connectors/io.github.gewenbo01-debug/bashguard-x402](https://glama.ai/mcp/connectors/io.github.gewenbo01-debug/bashguard-x402)
- **GitHub:** [github.com/gewenbo01-debug/bashguard-x402](https://github.com/gewenbo01-debug/bashguard-x402)
- **All-81-Kit Bundle ($59):** [sovereign-ai.psyverse.fun](https://sovereign-ai.psyverse.fun)

## Paid x402 Endpoints (Base Mainnet USDC -> `0x240C74A953Fc04Fe8cD713c68b53e94d9b449F8C`)

| Endpoint | Price | Capability |
|---|---|---|
| `POST /api/bash/audit-command` | `$0.002` | De-obfuscate Base64/`$IFS`/ANSI-C hex, check `.ssh`/`.aws`/`.env` exfil, emit `ALLOW`/`ASK_HUMAN`/`BLOCK` + Claude Code `PreToolUse` JSON |
| `POST /api/bash/audit-script` | `$0.003` | Line-by-line audit of `.sh` deploy scripts & GitHub Actions `run:` blocks |
| `GET /api/bash/fixtures` | `$0.002` | 5 calibrated coding-agent Bash chaos fixtures |

## Zero-Network CLI & Local `stdio` MCP

```bash
# Run sample Bash firewall audit offline
npx -y github:gewenbo01-debug/bashguard-x402 --audit --sample

# Audit a real command or CI script
npx -y github:gewenbo01-debug/bashguard-x402 --audit "git status && npm test"
npx -y github:gewenbo01-debug/bashguard-x402 --script ./deploy.sh

# Start local stdio MCP server (4 read-only annotated tools)
npx -y github:gewenbo01-debug/bashguard-x402 --stdio
```

## Self-Hosted MIT Policy & Hook Kit ($19)

Unlock the 6-file MIT kit (`bashguard-firewall.mjs`, `claude-pretooluse-hook.mjs`, `sandbox-exec-wrapper.sh`, `bashguard-policy.json`, `openclaw-codex-gate.mjs`, `.github/workflows/bashguard-ci.yml`) via 5-chain USDC/USDT (`Base`, `Arbitrum`, `Polygon`, `Ethereum`, `Optimism`), [PayPal ($19)](https://paypal.me/gewenbo888/19), or [WeChat / Alipay](https://psyverse.fun/payment).

Part of the [Psyverse](https://psyverse.fun) portfolio by [Gewenbo](https://psyverse.fun).
