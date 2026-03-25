#!/usr/bin/env npx tsx
/**
 * Called by the application-generator agent via Bash.
 * Usage: npx tsx scripts/render-cover-letter.ts <company-slug>
 *
 * Reads applications/<company>/cover-letter.md and generates cover-letter.pdf via Puppeteer.
 */

import { readFile, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { htmlToPdf } from "../src/core/generation/pdf.js";
import { loadFullContext } from "../src/core/context/loader.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = join(__dirname, "..");

const company = process.argv[2];
if (!company) {
  console.error("Usage: npx tsx scripts/render-cover-letter.ts <company-slug>");
  process.exit(1);
}

const appDir = join(PROJECT_ROOT, "applications", company);
const mdPath = join(appDir, "cover-letter.md");

console.log(`Rendering cover letter for: ${company}`);

const [markdown, context] = await Promise.all([
  readFile(mdPath, "utf-8"),
  loadFullContext(),
]);

const { profile } = context;
const today = new Date().toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

// Convert markdown line breaks to HTML paragraphs
const bodyHtml = markdown
  .split(/\n\n+/)
  .map((para) => `<p>${para.replace(/\n/g, "<br>")}</p>`)
  .join("\n");

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.65;
      color: #1a1a1a;
      background: white;
    }
    @page { margin: 0.75in 0.85in; size: letter; }

    header {
      border-bottom: 2px solid #1a1a1a;
      padding-bottom: 8px;
      margin-bottom: 20px;
    }
    .name { font-size: 18pt; font-weight: 700; letter-spacing: -0.3px; }
    .contact {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 4px;
      font-size: 9pt;
      color: #555;
    }
    .contact a { color: #555; text-decoration: none; }
    .contact span + span::before,
    .contact span + a::before,
    .contact a + span::before,
    .contact a + a::before {
      content: "|";
      margin-right: 8px;
      color: #ccc;
    }

    .date { font-size: 10pt; color: #555; margin-bottom: 20px; }
    p { margin-bottom: 0.9em; }
  </style>
</head>
<body>
  <header>
    <div class="name">${profile.name}</div>
    <div class="contact">
      <span>${profile.location}</span>
      <a href="mailto:${profile.email}">${profile.email}</a>
      <span>${profile.phone}</span>
      ${profile.linkedin ? `<a href="${profile.linkedin}">${profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</a>` : ""}
    </div>
  </header>
  <div class="date">${today}</div>
${bodyHtml}
</body>
</html>`;

const pdf = await htmlToPdf(html);
await writeFile(join(appDir, "cover-letter.pdf"), pdf);
console.log("✓ Wrote cover-letter.pdf");
