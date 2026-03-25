#!/usr/bin/env npx tsx
/**
 * Scaffold a new application directory.
 * Usage: npx tsx scripts/create-application.ts <company> <role> [jobUrl] [atsType]
 */

import { v4 as uuidv4 } from "uuid";
import { mkdir, writeFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const APPS_DIR = join(ROOT, "applications");

const [company, role, jobUrl = "", atsType = "other"] = process.argv.slice(2);

if (!company || !role) {
  console.error("Usage: npx tsx scripts/create-application.ts <company> <role> [jobUrl] [atsType]");
  process.exit(1);
}

const roleSlug = role.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const companySlug = company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const slug = `${roleSlug}-${companySlug}`;
const dir = join(APPS_DIR, slug);

if (existsSync(dir)) {
  console.error(`Application directory already exists: ${dir}`);
  process.exit(1);
}

await mkdir(dir, { recursive: true });

const now = new Date().toISOString();
const application = {
  id: slug,
  company,
  role,
  jobUrl,
  atsType,
  status: "drafting",
  createdAt: now,
  updatedAt: now,
  statusHistory: [{ status: "drafting", date: now }],
  contacts: [],
  notes: "",
  generationMeta: {
    keywordsMatched: [],
    keywordsMissed: [],
    tailoringNotes: "",
  },
};

await writeFile(join(dir, "application.json"), JSON.stringify(application, null, 2), "utf-8");
console.log(`✓ Created application: ${dir}/application.json`);
console.log(`  Company: ${company}`);
console.log(`  Role: ${role}`);
console.log(`  Next: paste the JD into ${dir}/job-description.md`);
