import {
  BASE_USDC_ADDRESS,
  BASHGUARD_GUIDES,
  CANONICAL_URL,
  GITHUB_REPO_URL,
  HUB_URL,
  PAYMENT_PORTAL,
  PAY_TO_ADDRESS,
  PRICING,
  SERVICE_ID,
  SERVICE_NAME,
  SERVICE_VERSION,
} from "./config.js";
import { generateBashFixtures, getSampleCommandAudit, getSampleScriptAudit } from "./bashEngine.js";

function buildAccept(amountAtomic, description, resourceUrl) {
  return [
    {
      scheme: "exact",
      network: "eip155:8453",
      amount: String(amountAtomic),
      asset: BASE_USDC_ADDRESS,
      payTo: PAY_TO_ADDRESS,
      maxTimeoutSeconds: 120,
      extra: {
        name: "USD Coin",
        version: "2",
        resource: resourceUrl,
        description,
      },
    },
  ];
}

export function buildX402Catalog(baseUrl = CANONICAL_URL) {
  const endpoints = [
    {
      method: "POST",
      url: `${baseUrl}/api/bash/audit-command`,
      pricing: "$0.002 USDC (Base)",
      description:
        "Deterministic pre-exec coding-agent Bash firewall: Base64/$IFS/quote de-obfuscation, ~/.ssh/.env exfil check, blast-radius score & Claude Code PreToolUse hook JSON ($0.002 Base USDC)",
      accepts: buildAccept(
        PRICING.auditCommandAtomic,
        "Pre-exec Bash command firewall & Claude Code PreToolUse hook ($0.002 Base USDC)",
        `${baseUrl}/api/bash/audit-command`
      ),
    },
    {
      method: "POST",
      url: `${baseUrl}/api/bash/audit-script`,
      pricing: "$0.003 USDC (Base)",
      description:
        "Line-by-line shell script & CI workflow run-step security audit for RCE droppers, reverse shells, and credential leaks ($0.003 Base USDC)",
      accepts: buildAccept(
        PRICING.auditScriptAtomic,
        "Multi-line shell script & CI deploy step firewall audit ($0.003 Base USDC)",
        `${baseUrl}/api/bash/audit-script`
      ),
    },
    {
      method: "GET",
      url: `${baseUrl}/api/bash/fixtures`,
      pricing: "$0.002 USDC (Base)",
      description:
        "Generate 5 calibrated coding-agent Bash chaos fixtures (curl|sh + .env exfil, Base64 SSH stealer, rm -rf /, sudo force-push, safe npm test) ($0.002 Base USDC)",
      accepts: buildAccept(
        PRICING.fixturesAtomic,
        "Calibrated coding-agent Bash firewall test fixtures ($0.002 Base USDC)",
        `${baseUrl}/api/bash/fixtures`
      ),
    },
  ];

  return {
    version: "x402/2",
    x402Version: 2,
    service: `${SERVICE_NAME} — Deterministic Coding-Agent Bash Firewall & PreToolUse Gate`,
    payTo: PAY_TO_ADDRESS,
    network: "eip155:8453",
    sampleUrl: `${baseUrl}/api/sample/command`,
    resources: [
      `${baseUrl}/api/bash/audit-command`,
      `${baseUrl}/api/bash/audit-script`,
      `${baseUrl}/api/bash/fixtures`,
    ],
    accepts: endpoints[0].accepts,
    endpoints,
    discovery: {
      mcp: `${baseUrl}/mcp`,
      mcpManifest: `${baseUrl}/.well-known/mcp.json`,
      openapi: `${baseUrl}/openapi.json`,
      llms: `${baseUrl}/llms.txt`,
    },
    hub: HUB_URL,
  };
}

export function buildMcpManifest(baseUrl = CANONICAL_URL) {
  return {
    name: SERVICE_ID,
    displayName: SERVICE_NAME,
    version: SERVICE_VERSION,
    description:
      "Pre-execution Bash & shell firewall, Base64/$IFS de-obfuscator, credential exfiltration detector, and Claude Code PreToolUse gate.",
    url: baseUrl,
    remotes: [{ type: "streamable-http", url: `${baseUrl}/mcp` }],
    x402: {
      network: "eip155:8453",
      asset: BASE_USDC_ADDRESS,
      payTo: PAY_TO_ADDRESS,
      endpoints: [
        { path: "/api/bash/audit-command", method: "POST", priceUsd: "0.002", amountAtomic: PRICING.auditCommandAtomic },
        { path: "/api/bash/audit-script", method: "POST", priceUsd: "0.003", amountAtomic: PRICING.auditScriptAtomic },
        { path: "/api/bash/fixtures", method: "GET", priceUsd: "0.002", amountAtomic: PRICING.fixturesAtomic },
      ],
    },
    repository: GITHUB_REPO_URL,
  };
}

export function buildOpenApiSpec(baseUrl = CANONICAL_URL) {
  const sampleCommand = getSampleCommandAudit("curl_pipe_sh_exfil");
  const sampleScript = getSampleScriptAudit();
  const sampleFixtures = generateBashFixtures({ scenario: "all" });

  return {
    openapi: "3.1.0",
    info: {
      title: SERVICE_NAME,
      version: SERVICE_VERSION,
      description:
        "Deterministic coding-agent Bash command firewall, Base64/$IFS de-obfuscator, and Claude Code PreToolUse hook generator via x402 ($0.002) & MCP.",
      contact: { name: "Psyverse", url: PAYMENT_PORTAL },
      "x-guidance": `1. Test FREE /api/health, /api/sample/command, /api/sample/script, /api/sample/fixtures, or /mcp first. 2. Paid x402 routes require EIP-3009 Base USDC to ${PAY_TO_ADDRESS} via PAYMENT-SIGNATURE ($0.002–$0.003). 3. Self-host the $19 BashGuard Policy & Hook Kit via POST /api/verify-tx.`,
    },
    servers: [{ url: baseUrl }],
    paths: {
      "/api/health": {
        get: {
          operationId: "getHealth",
          summary: "Service health and endpoint pricing",
          security: [],
          responses: { "200": { description: "Healthy service status JSON" } },
        },
      },
      "/api/sample/command": {
        get: {
          operationId: "getSampleCommandAudit",
          summary: "Calibrated offline Bash command firewall audit sample",
          security: [],
          responses: {
            "200": { description: "Sample Bash firewall audit JSON", content: { "application/json": { example: sampleCommand } } },
          },
        },
      },
      "/api/sample/script": {
        get: {
          operationId: "getSampleScriptAudit",
          summary: "Calibrated offline multi-line CI shell script audit sample",
          security: [],
          responses: {
            "200": { description: "Sample shell script audit JSON", content: { "application/json": { example: sampleScript } } },
          },
        },
      },
      "/api/sample/fixtures": {
        get: {
          operationId: "getSampleFixtures",
          summary: "Calibrated coding-agent Bash chaos fixtures",
          security: [],
          responses: {
            "200": { description: "Fixtures JSON", content: { "application/json": { example: sampleFixtures } } },
          },
        },
      },
      "/api/bash/audit-command": {
        post: {
          operationId: "auditBashCommand",
          summary: "Paid x402 endpoint ($0.002 Base USDC) to audit a coding-agent shell command",
          responses: {
            "200": { description: "Bash command audit JSON", content: { "application/json": { example: sampleCommand } } },
            "402": { description: "Payment Required (x402 Base USDC)" },
          },
        },
      },
      "/api/bash/audit-script": {
        post: {
          operationId: "auditBashScript",
          summary: "Paid x402 endpoint ($0.003 Base USDC) to audit a multi-line shell script or CI step",
          responses: {
            "200": { description: "Shell script audit JSON", content: { "application/json": { example: sampleScript } } },
            "402": { description: "Payment Required (x402 Base USDC)" },
          },
        },
      },
      "/api/bash/fixtures": {
        get: {
          operationId: "getBashFixtures",
          summary: "Paid x402 endpoint ($0.002 Base USDC) returning 5 coding-agent Bash chaos fixtures",
          responses: {
            "200": { description: "Bash fixtures JSON", content: { "application/json": { example: sampleFixtures } } },
            "402": { description: "Payment Required (x402 Base USDC)" },
          },
        },
      },
    },
  };
}

export function buildLlmsTxt(baseUrl = CANONICAL_URL) {
  return `# ${SERVICE_NAME}
> Deterministic coding-agent Bash & shell command firewall, Base64/$IFS de-obfuscator, credential exfiltration detector & Claude Code PreToolUse hook via x402 ($0.002 Base USDC), Streamable HTTP MCP, and zero-network CLI.

## Free Endpoints & Discovery
- Landing & Interactive Firewall: ${baseUrl}/
- MCP Endpoint (Streamable HTTP, 4 read-only tools): ${baseUrl}/mcp
- Free Sample Command Audit: ${baseUrl}/api/sample/command
- Free Sample Script Audit: ${baseUrl}/api/sample/script
- Free Sample Kit (2-file ZIP): ${baseUrl}/api/sample-kit
- OpenAPI 3.1 Spec: ${baseUrl}/openapi.json
- x402 Catalog: ${baseUrl}/.well-known/x402.json

## Paid x402 Endpoints (Base Mainnet USDC -> ${PAY_TO_ADDRESS})
- POST ${baseUrl}/api/bash/audit-command ($0.002 USDC)
- POST ${baseUrl}/api/bash/audit-script ($0.003 USDC)
- GET ${baseUrl}/api/bash/fixtures ($0.002 USDC)

## Guides
${BASHGUARD_GUIDES.map((g) => `- ${g.title}: ${baseUrl}/guides/${g.slug}`).join("\n")}

## Self-Hosted MIT Kit & Bundle
- $19 7-File Policy & Hook Kit (5-chain USDC/USDT + PayPal): ${baseUrl}/#kit
- All-Tools Bundle ($59): ${HUB_URL}
`;
}
