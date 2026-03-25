#!/usr/bin/env npx tsx
/**
 * Called by the application-generator agent via Bash.
 * Usage: npx tsx scripts/render-resume.ts <company-slug>
 *
 * Reads applications/<company>/generation-data.json + career context,
 * renders HTML via the existing template, and generates resume.pdf via Puppeteer.
 */

import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { renderResumeHtml } from "../src/core/generation/html-templates/resume.html.js";
import { htmlToPdf } from "../src/core/generation/pdf.js";
import { loadFullContext } from "../src/core/context/loader.js";
import type { StructuredResume } from "../src/core/generation/resume.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, "..");

const company = process.argv[2];
if (!company) {
  console.error("Usage: npx tsx scripts/render-resume.ts <company-slug>");
  process.exit(1);
}

const appDir = join(PROJECT_ROOT, "applications", company);
const dataPath = join(appDir, "generation-data.json");

console.log(`Rendering resume for: ${company}`);

const [generationData, context] = await Promise.all([
  readFile(dataPath, "utf-8").then((raw) => JSON.parse(raw) as StructuredResume),
  loadFullContext(),
]);

const html = renderResumeHtml(generationData, context);
const resumeName = context.profile.name;
await writeFile(join(appDir, `${resumeName}.html`), html, "utf-8");
console.log(`✓ Wrote ${resumeName}.html`);

const pdf = await htmlToPdf(html);
await writeFile(join(appDir, `${resumeName}.pdf`), pdf);
console.log(`✓ Wrote ${resumeName}.pdf`);
