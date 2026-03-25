#!/usr/bin/env npx tsx
/**
 * Validate all context JSON files against Zod schemas.
 * Usage: npx tsx scripts/validate-context.ts
 */

import { readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import { ContextSchemas, type ContextSection } from "../src/core/context/validator.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CONTEXT_DIR = join(__dirname, "..", "context");

const requiredSections: ContextSection[] = ["profile", "experience", "skills", "projects", "education"];
const optionalSections: ContextSection[] = ["demographics"];

let errors = 0;

async function validateSection(section: ContextSection, required: boolean) {
  const path = join(CONTEXT_DIR, `${section}.json`);

  if (!existsSync(path)) {
    if (required) {
      console.log(`✗ ${section}.json — missing`);
      errors++;
    } else {
      console.log(`- ${section}.json — not present (optional)`);
    }
    return;
  }

  try {
    const raw = await readFile(path, "utf-8");
    const parsed = JSON.parse(raw);
    const schema = ContextSchemas[section];
    const result = (schema as any).safeParse(parsed);

    if (result.success) {
      const count = Array.isArray(result.data) ? result.data.length : 1;
      console.log(`✓ ${section}.json — valid (${count} ${count === 1 ? "entry" : "entries"})`);
    } else {
      console.log(`✗ ${section}.json — validation errors:`);
      for (const err of result.error.errors) {
        console.log(`    ${err.path.join(".")}: ${err.message}`);
      }
      errors++;
    }
  } catch (err) {
    console.log(`✗ ${section}.json — ${err instanceof Error ? err.message : String(err)}`);
    errors++;
  }
}

for (const section of requiredSections) {
  await validateSection(section, true);
}
for (const section of optionalSections) {
  await validateSection(section, false);
}

console.log();
if (errors === 0) {
  console.log("All context files valid.");
} else {
  console.log(`${errors} file(s) have issues.`);
  process.exit(1);
}
