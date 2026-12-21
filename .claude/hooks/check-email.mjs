// PostToolUse hook for Write and Edit.
// When the file written is an email (a .md file in an emails/ folder under
// campaigns/), run `mailroom check` on it. If it finds problems, print them
// to standard error and exit 2, so Claude sees them. Anything else exits 0.
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import path from "node:path";

const call = JSON.parse(readFileSync(0, "utf8"));
const filePath = call.tool_input?.file_path;
if (typeof filePath !== "string") process.exit(0);

const projectDir = process.env.CLAUDE_PROJECT_DIR ?? process.cwd();
const relative = path.relative(projectDir, path.resolve(projectDir, filePath));
const parts = relative.split(path.sep);
// this line decides a file is an email: campaigns/.../emails/<name>.md
const isEmail = parts[0] === "campaigns" && parts.includes("emails") && relative.endsWith(".md");
if (!isEmail) process.exit(0);

const result = spawnSync("mailroom", ["check", relative], {
  cwd: projectDir,
  encoding: "utf8",
});
if (result.error) {
  console.error("Could not run mailroom check: " + result.error.message + ". Install Mailroom v1.1.");
  process.exit(2);
}
if (result.status !== 0) {
  console.error("Mailroom found problems in " + relative + ":");
  console.error((result.stdout + result.stderr).trim());
  process.exit(2);
}
process.exit(0);
