import { CANONICAL_URL, PRICING, SERVICE_ID, SERVICE_NAME, SERVICE_VERSION } from "./config.js";
import {
  auditBashCommand,
  auditBashScript,
  generateBashFixtures,
  getSampleCommandAudit,
  getSampleScriptAudit,
  validateCommandInput,
  validateScriptInput,
} from "./bashEngine.js";
import { buildPaymentRequiredBody, extractPaymentHeader, verifyAndSettleX402 } from "./x402.js";

const TOOL_LIST = [
  {
    name: "audit_bash_command",
    description:
      "Deterministic pre-exec Bash & shell command firewall: de-obfuscates Base64 pipes, $IFS, ANSI-C hex & quote splits, detects ~/.ssh/.aws/.env exfil and rm -rf wipes, and emits Claude Code PreToolUse hook JSON.",
    annotations: {
      title: "Coding-Agent Bash Command Firewall",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        command: { type: "string", description: "Raw Bash/shell command to audit before execution" },
        cwd: { type: "string", description: "Optional workspace path label (default /workspace)" },
        agent: { type: "string", description: "Optional agent name (e.g. claude-code, codex-cli, openclaw)" },
        sample: { type: "boolean", description: "Return calibrated curl|sh + .env exfil sample audit" },
      },
    },
  },
  {
    name: "audit_bash_script",
    description:
      "Audit multi-line shell scripts, CI deploy steps, or Dockerfile RUN blocks line-by-line for hidden RCE droppers, reverse shells, and credential leaks.",
    annotations: {
      title: "Multi-Line Shell & CI Script Firewall",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        content: { type: "string", description: "Multi-line shell script or CI workflow run block" },
        filename: { type: "string", description: "Optional filename label (default deploy.sh)" },
        sample: { type: "boolean", description: "Return calibrated CI deploy backdoor audit sample" },
      },
    },
  },
  {
    name: "generate_bash_fixtures",
    description:
      "Generate deterministic regression test fixtures for coding-agent Bash firewalls (curl|sh + .env exfil, Base64 SSH stealer, rm -rf /, sudo force-push, safe npm test).",
    annotations: {
      title: "Bash Firewall Chaos Fixtures",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {
        scenario: {
          type: "string",
          enum: [
            "all",
            "curl_pipe_sh_exfil",
            "ssh_env_base64_steal",
            "rm_rf_root_wipe",
            "git_force_push_sudo",
            "safe_npm_test_readonly",
          ],
          description: "Fixture scenario to generate (default all)",
        },
      },
    },
  },
  {
    name: "get_bashguard_health",
    description: "Check BashGuard x402 service health, Base USDC treasury address, and deterministic rule engine status.",
    annotations: {
      title: "BashGuard Service Health",
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
    inputSchema: {
      type: "object",
      additionalProperties: false,
      properties: {},
    },
  },
];

export const MCP_TOOLS = TOOL_LIST;

function jsonRpcResult(id, result) {
  return { jsonrpc: "2.0", id: id ?? null, result };
}

function jsonRpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

async function runWithOptionalX402({ headers, baseUrl, pathname, amountAtomic, description, runner }) {
  const paymentPayload = extractPaymentHeader(headers);
  if (paymentPayload) {
    const resourceUrl = `${baseUrl}${pathname}`;
    const settled = await verifyAndSettleX402({ paymentPayload, amountAtomic, resourceUrl, description });
    if (!settled.ok) {
      return {
        isError: true,
        content: [{ type: "text", text: JSON.stringify(buildPaymentRequiredBody({ amountAtomic, resourceUrl, description })) }],
      };
    }
  }
  const out = await runner();
  return { content: [{ type: "text", text: JSON.stringify(out, null, 2) }] };
}

export async function handleMcpRequest(rpc, { baseUrl = CANONICAL_URL, headers = {} } = {}) {
  if (!rpc || typeof rpc !== "object") return jsonRpcError(null, -32600, "Invalid JSON-RPC request");
  const { id, method, params } = rpc;

  if (method === "notifications/initialized" || method === "notifications/cancelled") {
    return null;
  }

  if (method === "initialize") {
    return jsonRpcResult(id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: SERVICE_ID, title: SERVICE_NAME, version: SERVICE_VERSION },
    });
  }

  if (method === "ping") {
    return jsonRpcResult(id, {});
  }

  if (method === "tools/list") {
    return jsonRpcResult(id, { tools: TOOL_LIST });
  }

  if (method === "tools/call") {
    const name = params?.name;
    const args = params?.arguments || {};

    if (name === "get_bashguard_health") {
      return jsonRpcResult(id, {
        content: [
          {
            type: "text",
            text: JSON.stringify(
              {
                ok: true,
                service: SERVICE_ID,
                version: SERVICE_VERSION,
                canonicalUrl: CANONICAL_URL,
                tools: TOOL_LIST.length,
              },
              null,
              2
            ),
          },
        ],
      });
    }

    if (name === "generate_bash_fixtures") {
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/bash/fixtures",
        amountAtomic: PRICING.fixturesAtomic,
        description: "Calibrated coding-agent Bash firewall test fixtures",
        runner: async () => generateBashFixtures({ scenario: args.scenario || "all" }),
      });
      return jsonRpcResult(id, res);
    }

    if (name === "audit_bash_script") {
      if (args.sample || !args.content) {
        return jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(getSampleScriptAudit(), null, 2) }],
        });
      }
      const v = validateScriptInput(args);
      if (!v.ok) {
        return jsonRpcResult(id, { isError: true, content: [{ type: "text", text: v.error }] });
      }
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/bash/audit-script",
        amountAtomic: PRICING.auditScriptAtomic,
        description: "Multi-line shell script & CI deploy step firewall audit",
        runner: async () => auditBashScript(args),
      });
      return jsonRpcResult(id, res);
    }

    if (name === "audit_bash_command") {
      if (args.sample || !args.command) {
        return jsonRpcResult(id, {
          content: [{ type: "text", text: JSON.stringify(getSampleCommandAudit("curl_pipe_sh_exfil"), null, 2) }],
        });
      }
      const v = validateCommandInput(args);
      if (!v.ok) {
        return jsonRpcResult(id, { isError: true, content: [{ type: "text", text: v.error }] });
      }
      const res = await runWithOptionalX402({
        headers,
        baseUrl,
        pathname: "/api/bash/audit-command",
        amountAtomic: PRICING.auditCommandAtomic,
        description: "Pre-exec Bash command firewall & Claude Code PreToolUse hook",
        runner: async () => auditBashCommand(args),
      });
      return jsonRpcResult(id, res);
    }

    return jsonRpcError(id, -32601, `Unknown tool: ${name}`);
  }

  return jsonRpcError(id, -32601, `Method not found: ${method}`);
}
