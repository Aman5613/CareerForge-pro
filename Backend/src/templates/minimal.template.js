/**
 * Minimal Resume Template
 * Ultra-clean whitespace-first design, monochrome, high readability
 */
export const minimalTemplate = (data) => {
  const {
    name = "", email = "", phone = "", location = "", linkedin = "", github = "",
    summary = "", experience = [], education = [], skills = [], certifications = [],
  } = data;

  const experienceHTML = experience.map((exp) => `
    <div class="exp-block">
      <div class="exp-meta">
        <span class="exp-company">${exp.company || ""}</span>
        <span class="exp-dates">${exp.startDate || ""} – ${exp.endDate || ""}</span>
      </div>
      <div class="exp-title">${exp.title || ""}</div>
      <ul class="bullets">
        ${(exp.bullets || []).map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  const educationHTML = education.map((edu) => `
    <div class="edu-block">
      <div class="edu-meta">
        <span class="edu-school">${edu.institution || ""}</span>
        <span class="edu-dates">${edu.startDate || ""} – ${edu.endDate || ""}</span>
      </div>
      <div class="edu-degree">${edu.degree || ""} in ${edu.field || ""}${edu.gpa ? ` — GPA ${edu.gpa}` : ""}</div>
    </div>
  `).join("");

  const contactItems = [email, phone, location, linkedin, github].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${name} — Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'DM Sans', sans-serif;
      font-size: 10.5pt;
      color: #111;
      background: #fff;
      padding: 52px 56px;
      line-height: 1.6;
    }
    .header { margin-bottom: 28px; }
    .name { font-size: 28pt; font-weight: 600; letter-spacing: -0.5px; line-height: 1; }
    .contact-line { margin-top: 8px; font-size: 9.5pt; color: #666; display: flex; flex-wrap: wrap; gap: 4px 14px; }
    .section { margin-bottom: 24px; }
    .section-title {
      font-size: 9pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 2.5px;
      color: #999;
      margin-bottom: 12px;
    }
    .divider { height: 1px; background: #e5e5e5; margin-bottom: 12px; }
    .summary { font-size: 10.5pt; color: #333; font-weight: 300; }
    .exp-block { margin-bottom: 16px; }
    .exp-meta { display: flex; justify-content: space-between; margin-bottom: 2px; }
    .exp-company { font-size: 9.5pt; color: #888; font-weight: 400; }
    .exp-dates { font-size: 9.5pt; color: #aaa; }
    .exp-title { font-weight: 500; font-size: 11pt; margin-bottom: 6px; }
    .bullets { padding-left: 16px; }
    .bullets li { margin-bottom: 3px; font-size: 10pt; font-weight: 300; color: #333; }
    .edu-block { margin-bottom: 10px; }
    .edu-meta { display: flex; justify-content: space-between; margin-bottom: 2px; }
    .edu-school { font-size: 9.5pt; color: #888; }
    .edu-dates { font-size: 9.5pt; color: #aaa; }
    .edu-degree { font-weight: 500; font-size: 10.5pt; }
    .skills-wrap { display: flex; flex-wrap: wrap; gap: 8px; }
    .skill-pill {
      border: 1px solid #ddd;
      border-radius: 20px;
      padding: 3px 12px;
      font-size: 9.5pt;
      color: #333;
      font-weight: 400;
    }
    .cert-list { list-style: none; }
    .cert-list li { font-size: 10pt; color: #333; margin-bottom: 4px; font-weight: 300; }
    .cert-list li::before { content: "—  "; color: #aaa; }
  </style>
</head>
<body>
  <div class="header">
    <div class="name">${name}</div>
    <div class="contact-line">
      ${contactItems.map((c) => `<span>${c}</span>`).join("")}
    </div>
  </div>

  ${summary ? `
  <div class="section">
    <div class="section-title">About</div>
    <div class="divider"></div>
    <div class="summary">${summary}</div>
  </div>` : ""}

  ${experience.length ? `
  <div class="section">
    <div class="section-title">Experience</div>
    <div class="divider"></div>
    ${experienceHTML}
  </div>` : ""}

  ${education.length ? `
  <div class="section">
    <div class="section-title">Education</div>
    <div class="divider"></div>
    ${educationHTML}
  </div>` : ""}

  ${skills.length ? `
  <div class="section">
    <div class="section-title">Skills</div>
    <div class="divider"></div>
    <div class="skills-wrap">
      ${skills.map((s) => `<span class="skill-pill">${s}</span>`).join("")}
    </div>
  </div>` : ""}

  ${certifications.length ? `
  <div class="section">
    <div class="section-title">Certifications</div>
    <div class="divider"></div>
    <ul class="cert-list">
      ${certifications.map((c) => `<li>${c}</li>`).join("")}
    </ul>
  </div>` : ""}
</body>
</html>`;
};
