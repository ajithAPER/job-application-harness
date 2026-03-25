#!/usr/bin/env npx tsx
/**
 * Update an application's status.
 * Usage: npx tsx scripts/update-status.ts <company-slug> <status> [note]
 */

import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const VALID_STATUSES = [
  "drafting", "ready", "submitted", "screening",
  "interviewing", "offer", "rejected", "withdrawn",
] as const;

const __dirname = dirname(fileURLToPath(import.meta.url));
const APPS_DIR = join(__dirname, "..", "applications");

const [slug, status, ...noteParts] = process.argv.slice(2);
const note = noteParts.join(" ") || undefined;

if (!slug || !status) {
  console.error("Usage: npx tsx scripts/update-status.ts <company-slug> <status> [note]");
  console.error(`Statuses: ${VALID_STATUSES.join(", ")}`);
  process.exit(1);
}

if (!VALID_STATUSES.includes(status as any)) {
  console.error(`Invalid status: ${status}. Must be one of: ${VALID_STATUSES.join(", ")}`);
  process.exit(1);
}

const appPath = join(APPS_DIR, slug, "application.json");
if (!existsSync(appPath)) {
  console.error(`Application not found: ${slug}`);
  process.exit(1);
}

const app = JSON.parse(await readFile(appPath, "utf-8"));
const now = new Date().toISOString();

app.status = status;
app.updatedAt = now;
if (status === "submitted" && !app.appliedDate) app.appliedDate = now;
app.statusHistory = [...(app.statusHistory ?? []), { status, date: now, note }];

await writeFile(appPath, JSON.stringify(app, null, 2), "utf-8");
console.log(`✓ ${app.company}: ${status}${note ? ` — ${note}` : ""}`);
