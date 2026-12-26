#!/usr/bin/env node
import fs from "node:fs";
import readline from "node:readline";
import {
  auditBashCommand,
  auditBashScript,
  generateBashFixtures,
  getSampleCommandAudit,
  getSampleScriptAudit,
} from "../src/bashEngine.js";
import { handleMcpRequest } from "../src/mcp.js";

const args = process.argv.slice(2);

function getArg(flag, fallback = null) {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1] && !args[idx + 1].startsWith("--")) return args[idx + 1];
  return fallback;
}

if (args.includes("--stdio")) {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", async (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const rpc = JSON.parse(trimmed);
      const reply = await handleMcpRequest(rpc);
      if (reply !== null) process.stdout.write(`${JSON.stringify(reply)}\n`);
    } catch (err) {
      process.stdout.write(
        `${JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: err.message } })}\n`
      );
    }
  });
} else if (args.includes("--audit")) {
  const target = getArg("--audit");
  if (args.includes("--sample") || !target) {
    console.log(JSON.stringify(getSampleCommandAudit(getArg("--scenario", "curl_pipe_sh_exfil")), null, 2));
  } else {
    const command = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : target;
    const out = auditBashCommand({ command, agent: getArg("--agent", "cli") });
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  }
} else if (args.includes("--script")) {
  const targetFile = getArg("--script");
  if (args.includes("--sample") || !targetFile) {
    console.log(JSON.stringify(getSampleScriptAudit(), null, 2));
  } else {
    const out = auditBashScript({
      content: fs.readFileSync(targetFile, "utf8"),
      filename: targetFile,
    });
    console.log(JSON.stringify(out, null, 2));
    if (out.verdict === "BLOCK") process.exitCode = 1;
  }
} else if (args.includes("--fixtures")) {
  console.log(JSON.stringify(generateBashFixtures({ scenario: getArg("--fixtures", "all") }), null, 2));
} else {
  console.log(`BashGuard x402 CLI (https://bashguard.psyverse.fun)
Usage:
  bashguard-x402 --stdio
  bashguard-x402 --audit "<command>" [--agent claude-code]
  bashguard-x402 --audit --sample [--scenario curl_pipe_sh_exfil]
  bashguard-x402 --script <file.sh>
  bashguard-x402 --fixtures [all|curl_pipe_sh_exfil|...]`);
}
