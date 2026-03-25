# Job Application Harness

An end-to-end job application system powered by [Claude Code](https://docs.anthropic.com/en/docs/claude-code). Build a rich career profile, generate ATS-optimized resumes and cover letters tailored to each role, and auto-fill application forms — all through natural conversation.

## Why This Exists

Applying to jobs is repetitive, time-consuming, and easy to do poorly. Most people either use a single generic resume everywhere or spend hours manually tailoring each application. This system solves both problems:

- **Profile gaps you can't see** — The Context Curator agent interviews you about your career like a professional coach, surfacing missing metrics, thin achievement stories, and skills without context. You end up with a career profile far richer than what you'd write on your own.
- **Tailored applications in minutes** — Each resume and cover letter is generated from your full career context, matched against the specific job description, with ATS keyword optimization built in. No more copy-pasting and hoping.
- **Submission without the tedium** — The Submission Pilot reads the actual application form, maps your data to every field, and auto-fills it in a visible browser. You review and hit submit.

## Prerequisites

- [Claude Code](https://docs.anthropic.com/en/docs/claude-code) (CLI, desktop app, or IDE extension)
- Node.js 18+
- Chrome (for browser automation during submission)

## Getting Started

```bash
git clone <repo-url> && cd job-application-harness
npm install
```

Then open Claude Code in this directory. That's your entire interface — every workflow runs through conversation.

## The Three-Agent Workflow

### 1. Build Your Profile — Context Curator

Start here. The Context Curator conducts a structured interview to build a comprehensive career profile, stored as JSON files in `context/`.

```
You: "Help me build my career profile"
You: "I want to enrich my context for DevOps roles"
You: "Here's a job posting — what gaps do I have? <url>"
```

The agent reads your existing context, identifies the highest-impact gaps, and asks one question at a time — prompting for specific metrics, technical decisions, team context, and achievement stories. Each answer is immediately saved and validated.

**What gets captured:**
- **Profile** — name, contact info, summary, target roles
- **Experience** — work history with detailed achievement stories, metrics, and team context
- **Skills** — categorized with proficiency levels, years of experience, and usage context
- **Projects** — key projects with impact metrics and technical details
- **Education** — degrees, certifications, relevant coursework
- **Demographics** — work authorization, visa status, EEO data (optional, used for form auto-fill)

**Identifying gaps:** Point the agent at a job posting URL and it will cross-reference the requirements against your profile, then focus its questions on the gaps that matter most for that role.

### 2. Generate Applications — Application Crafter

Once your profile is built, generate a tailored application for any role. Use the `/apply-to` command or describe what you want:

```
You: /apply-to https://boards.greenhouse.io/company/jobs/12345
You: "Apply to the Senior Frontend Engineer role at Stripe"
```

The agent:
1. Scaffolds an application directory with all metadata
2. Fetches and analyzes the full job description (handles JS-rendered pages via browser automation)
3. Performs a detailed skill match — strong matches, partial matches, and gaps
4. Extracts ATS keywords and calculates match rate
5. Generates a tailored resume with quantified achievement bullets drawn from your context
6. Writes a cover letter with a company-specific hook and personality
7. Renders both as print-ready PDFs
8. Reports the full analysis: what matched, what's missing, and what to improve

**What you get per application:**

```
applications/stripe-senior-frontend/
  application.json        # Metadata, status, contacts
  job-description.md      # Raw JD text
  job-analysis.json       # Requirements, skill match, ATS keywords, strategy
  generation-data.json    # Structured resume content
  resume.html + .pdf      # Tailored resume
  cover-letter.md + .pdf  # Tailored cover letter
```

### 3. Submit Applications — Submission Pilot

With a prepared application, the Submission Pilot handles the form-filling:

```
You: "Submit my Stripe application"
You: "Help me apply to the stripe-senior-frontend application"
```

The agent:
1. Opens the application page in a **visible browser** so you can watch everything
2. Identifies the ATS platform (Greenhouse, Lever, Workday, LinkedIn, custom)
3. Maps every form field — name, email, phone, resume upload, screening questions
4. Auto-fills all fields using your profile and application data
5. Handles platform-specific quirks (Workday wizards, custom dropdowns, multi-page flows)
6. Hands control back to you for review and manual submission

**You always submit manually.** The agent fills the form and flags anything it couldn't answer (salary expectations, custom screening questions), then you review and click submit.

## Application Lifecycle

Each application moves through a tracked status pipeline:

```
drafting → ready → submitted → screening → interviewing → offer / rejected / withdrawn
```

Manage applications with natural language:

```
You: "List all my applications"
You: "Update Stripe to interviewing"
You: "What's the status of my applications?"
```

## Project Structure

```
context/                  # Career context JSON files (gitignored, local-only)
applications/{slug}/      # Per-company application output (gitignored)
scripts/                  # CLI tools for PDF rendering, scaffolding, validation
src/                      # Core TypeScript — types, validators, HTML templates, PDF engine
.claude/agents/           # Sub-agent definitions
```

## CLI Tools

These are called by the agents automatically, but can also be run directly:

| Command | Purpose |
|---------|---------|
| `npx tsx scripts/create-application.ts <company> <role> [url] [ats]` | Scaffold a new application directory |
| `npx tsx scripts/render-resume.ts <slug>` | Render resume HTML + PDF from generation data |
| `npx tsx scripts/render-cover-letter.ts <slug>` | Render cover letter PDF from markdown |
| `npx tsx scripts/list-applications.ts` | List all applications with status |
| `npx tsx scripts/update-status.ts <slug> <status> [note]` | Update application status |
| `npx tsx scripts/validate-context.ts` | Validate context JSON against schemas |

## Privacy

All career context and application data stays local. The `context/` and `applications/` directories are gitignored — nothing personal is committed to the repository. The repo contains only the tooling, templates, and agent definitions.

## License

ISC
