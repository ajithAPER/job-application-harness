Apply to the job at: $ARGUMENTS

Follow the two-agent workflow defined in the application-director agent:

**Step 1: Launch application-crafter agent** with these instructions:
1. Fetch the JD from the URL using the Playwright CLI skill
2. Scaffold the application directory via `npx tsx scripts/create-application.ts`
3. Read all 5 context files from `context/` (single source of truth — do NOT copy into the application directory)
4. Compare context against JD requirements — identify gaps and ask targeted questions before generating
5. Write `job-analysis.json` with requirements mapping, skill matches, ATS keywords, match rate
6. Generate `generation-data.json` and render resume via `npx tsx scripts/render-resume.ts <slug>`
7. Generate `cover-letter.md` and render via `npx tsx scripts/render-cover-letter.ts <slug>`
8. Set status to `ready` and report: skill match overview, keyword match rate, gaps, tailoring notes

IMPORTANT: Do NOT modify agent definitions, CLAUDE.md, or files outside the application directory and `context/`.

**Step 2: After generation completes**, ask the user if they want to launch the submission-pilot agent to fill the application form. If yes, launch the submission-pilot agent with the application slug from step 1 (`applications/<slug>/`) to:
1. Read application context from `applications/<slug>/`
2. Navigate to the job URL from `application.json`
3. Inspect form fields and write `form-data.json`
4. Auto-fill all fields via Playwright CLI
5. Hand off to user for review — do NOT submit
