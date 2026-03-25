# Job Application Harness

Personal job application system. **Claude Code is the only interface.** All workflows run through conversation with sub-agents.

TypeScript in `scripts/` provides CLI tools that agents call via Bash for PDF rendering, scaffolding, and validation.

## Sub-agents

Three agents are defined in `.claude/agents/`:

| Agent | File | When to use |
|-------|------|-------------|
| `context-curator` | `.claude/agents/context-curator.md` | User wants to enrich, update, or review career context |
| `application-crafter` | `.claude/agents/application-crafter.md` | User provides a company + JD/URL and wants a tailored resume + cover letter |
| `submission-pilot` | `.claude/agents/submission-pilot.md` | User wants to submit a prepared application — reads the job site and provides a field-by-field application guide |

## Project layout

```
context/                  ← Career context (JSON files, local-only, gitignored)
applications/{slug}/      ← Per-company output (gitignored), each dir is self-contained:
  application.json        ← Metadata, status, contacts, notes
  job-description.md      ← Raw JD text
  job-analysis.json       ← Requirements, skill match, ATS keywords, tailoring strategy
  generation-data.json    ← Structured resume content
  resume.html + .pdf      ← Tailored resume for this job
  cover-letter.md + .pdf  ← Tailored cover letter for this job
scripts/                  ← CLI tools for agents
src/                      ← Core TS (types, validators, HTML template, PDF engine)
.claude/agents/           ← Sub-agent definitions
```

Every application directory contains the JD, the job analysis (requirements + skill match), and all generated documents. Career context is read from the shared `context/` directory (single source of truth) rather than snapshotted per-application.

## CLI tools

| Script | Purpose |
|--------|---------|
| `npx tsx scripts/create-application.ts <company> <role> [url] [ats]` | Scaffold application dir |
| `npx tsx scripts/render-resume.ts <slug>` | generation-data.json → resume.html + resume.pdf |
| `npx tsx scripts/render-cover-letter.ts <slug>` | cover-letter.md → cover-letter.pdf |
| `npx tsx scripts/list-applications.ts` | List all applications with status |
| `npx tsx scripts/update-status.ts <slug> <status> [note]` | Update status |
| `npx tsx scripts/validate-context.ts` | Validate context JSON schemas |

## Statuses

`drafting` → `ready` → `submitted` → `screening` → `interviewing` → `offer` / `rejected` / `withdrawn`
