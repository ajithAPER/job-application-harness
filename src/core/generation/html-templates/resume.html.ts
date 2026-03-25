import type { StructuredResume } from "../resume.js";
import type { FullContext } from "../../../types/context.js";

function formatDate(date: string): string {
  if (date === "present") return "Present";
  const [year, month] = date.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[parseInt(month, 10) - 1]} ${year}`;
}

export function renderResumeHtml(
  resume: StructuredResume,
  context: FullContext
): string {
  const { profile, skills, education } = context;

  const skillsHtml = skills
    .map(
      (cat) =>
        `<div class="skill-category"><span class="skill-label">${cat.category}:</span> ${cat.skills.map((s) => s.name).join(", ")}</div>`
    )
    .join("\n");

  const educationHtml = education
    .map(
      (edu) =>
        `<div class="edu-entry">
          <div class="edu-header">
            <strong>${edu.institution}</strong>
            <span class="date">${edu.graduationYear}</span>
          </div>
          <div class="edu-degree">${edu.degree} in ${edu.field}</div>
        </div>`
    )
    .join("\n");

  const experienceHtml = resume.selectedExperience
    .map(
      (exp) => `
        <div class="entry">
          <div class="entry-header">
            <div>
              <span class="company">${exp.company}</span>
              <span class="location"> — ${exp.location}</span>
            </div>
            <span class="date">${formatDate(exp.startDate)} – ${formatDate(exp.endDate)}</span>
          </div>
          <div class="role">${exp.title}</div>
          <ul class="bullets">
            ${exp.bullets.map((b) => `<li>${b}</li>`).join("\n")}
          </ul>
          ${exp.technologies.length > 0 ? `<div class="tech-tags">${exp.technologies.join(" · ")}</div>` : ""}
        </div>`
    )
    .join("\n");

  const projectsHtml = resume.selectedProjects.length > 0
    ? `<section>
        <h2>Projects</h2>
        ${resume.selectedProjects
          .map(
            (proj) => `
          <div class="entry">
            <div class="entry-header">
              <strong>${proj.name}${proj.url ? ` <a href="${proj.url}">(link)</a>` : ""}</strong>
            </div>
            <div class="role">${proj.description}</div>
            <ul class="bullets">
              ${proj.bullets.map((b) => `<li>${b}</li>`).join("\n")}
            </ul>
            ${proj.technologies.length > 0 ? `<div class="tech-tags">${proj.technologies.join(" · ")}</div>` : ""}
          </div>`
          )
          .join("\n")}
      </section>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${profile.name} — Resume</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      font-size: 10pt;
      line-height: 1.4;
      color: #1a1a1a;
      background: white;
    }
    @page { margin: 0.55in 0.6in; size: letter; }

    header {
      border-bottom: 2px solid #1a1a1a;
      padding-bottom: 8px;
      margin-bottom: 12px;
    }
    .name { font-size: 20pt; font-weight: 700; letter-spacing: -0.5px; }
    .headline { font-size: 11pt; color: #444; margin-top: 2px; }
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

    section { margin-bottom: 14px; }
    h2 {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      border-bottom: 1px solid #ccc;
      padding-bottom: 2px;
      margin-bottom: 8px;
      color: #222;
      page-break-after: avoid;
    }

    .summary-text { font-size: 9.5pt; color: #333; }

    .entry { margin-bottom: 12px; page-break-inside: avoid; }
    .entry-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .company { font-weight: 700; }
    .location { color: #555; font-size: 9pt; }
    .role { font-style: italic; color: #444; font-size: 9.5pt; margin: 1px 0 4px; }
    .date { font-size: 9pt; color: #555; white-space: nowrap; margin-left: 8px; }

    ul.bullets { padding-left: 16px; }
    ul.bullets li { margin-bottom: 2px; font-size: 9.5pt; }

    .tech-tags { font-size: 8.5pt; color: #666; margin-top: 3px; }

    .skill-category { margin-bottom: 3px; font-size: 9.5pt; }
    .skill-label { font-weight: 600; }

    .edu-entry { margin-bottom: 6px; }
    .edu-header { display: flex; justify-content: space-between; }
    .edu-degree { font-size: 9pt; color: #555; }
  </style>
</head>
<body>
  <header>
    <div class="name">${profile.name}</div>
    <div class="headline">${profile.title}</div>
    <div class="contact">
      <span>${profile.location}</span>
      <a href="mailto:${profile.email}">${profile.email}</a>
      <span>${profile.phone}</span>
      ${profile.linkedin ? `<a href="${profile.linkedin}">${profile.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</a>` : ""}
      ${profile.github ? `<a href="${profile.github}">${profile.github.replace(/^https?:\/\/(www\.)?/, "")}</a>` : ""}
    </div>
  </header>

  <section>
    <h2>Summary</h2>
    <p class="summary-text">${resume.summary}</p>
  </section>

  <section>
    <h2>Experience</h2>
    ${experienceHtml}
  </section>

  ${projectsHtml}

  <section>
    <h2>Skills</h2>
    ${skillsHtml}
  </section>

  <section>
    <h2>Education</h2>
    ${educationHtml}
  </section>
</body>
</html>`;
}
