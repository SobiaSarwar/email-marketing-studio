// PreToolUse hook: blocks Resend calls that could reach the wrong people.
// Exit 0 = allow. Exit 2 = block (the reason on stderr goes back to Claude).
//
// Who may receive practice mail is Mailroom's rule, not this file's:
// every call is passed to `mailroom guard`, and its answer is used.
// This file only keeps the tools that are never allowed here.
import { spawnSync } from "node:child_process";

const ALWAYS_BLOCK = [
  "send-broadcast",
  "create-automation",
  "send-inbox-draft",
  "send-new-inbox-email",
];

function block(reason) {
  console.error(`Blocked by send-guard: ${reason}`);
  process.exit(2);
}

let raw = "";
for await (const chunk of process.stdin) raw += chunk;

let call;
try {
  call = JSON.parse(raw);
} catch {
  block("could not read the tool call, so it was not allowed.");
}

const name = String(call?.tool_name ?? "").replace(/^mcp__resend__/, "");
if (ALWAYS_BLOCK.includes(name)) {
  block(`${name} can reach whole lists of people. Not allowed in this studio.`);
}

// Mailroom decides who may receive practice mail.
const result = spawnSync("mailroom", ["guard"], { input: raw, encoding: "utf8" });
if (result.error) {
  block("could not run mailroom guard (" + result.error.message + "). Install Mailroom v1.1.");
}
// Mailroom before v1.1 has no guard: it prints its usage and exits 0. Never trust that.
if (result.stdout.includes("Usage:")) {
  block("this Mailroom has no guard command. Install Mailroom v1.1.");
}
if (result.status !== 0) {
  block(result.stderr.trim() || "mailroom guard said no.");
}
process.exit(0);
