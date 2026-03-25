#!/usr/bin/env npx tsx
/**
 * List all applications with status.
 * Usage: npx tsx scripts/list-applications.ts
 */

import { readdir, readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const APPS_DIR = join(__dirname, "..", "applications");

if (!existsSync(APPS_DIR)) {
  console.log("No applications directory. Create one with: npx tsx scripts/create-application.ts");
  process.exit(0);
}

const entries = await readdir(APPS_DIR, { withFileTypes: true });
const dirs = entries.filter((e) => e.isDirectory());

if (dirs.length === 0) {
  console.log("No applications yet.");
  process.exit(0);
}

console.log(`\n  Applications (${dirs.length})\n`);
console.log("  %-20s %-30s %-14s %-8s %-8s", "Company", "Role", "Status", "Resume", "CL");
console.log("  " + "-".repeat(84));

for (const dir of dirs) {
  const appPath = join(APPS_DIR, dir.name, "application.json");
  if (!existsSync(appPath)) continue;

  const raw = await readFile(appPath, "utf-8");
  const app = JSON.parse(raw);
  const hasResume = existsSync(join(APPS_DIR, dir.name, "resume.pdf")) ? "✓" : "—";
  const hasCL = existsSync(join(APPS_DIR, dir.name, "cover-letter.pdf")) ? "✓" : "—";

  console.log(
    "  %-20s %-30s %-14s %-8s %-8s",
    app.company?.slice(0, 19) ?? dir.name,
    app.role?.slice(0, 29) ?? "",
    app.status ?? "unknown",
    hasResume,
    hasCL
  );
}

console.log();
