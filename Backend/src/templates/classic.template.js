/**
 * Classic Resume Template
 * Traditional single-column, serif typography, ATS-friendly layout
 */
export const classicTemplate = (data) => {
  const {
    name = "", email = "", phone = "", location = "", linkedin = "", github = "",
    summary = "", experience = [], education = [], skills = [], certifications = [],
  } = data;

  const experienceHTML = experience.map((exp) => `
    <div class="exp-block">
      <div class="exp-header">
        <div>
          <div class="exp-title">${exp.title || ""}</div>
          <div class="exp-company">${exp.company || ""}</div>
        </div>
        <div class="exp-dates">${exp.startDate || ""} – ${exp.endDate || ""}</div>
      </div>
      <ul class="bullets">
        ${(exp.bullets || []).map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  const educationHTML = education.map((edu) => `
    <div class="edu-block">
      <div class="edu-header">
        <div>
          <div class="edu-degree">${edu.degree || ""} in ${edu.field || ""}</div>
          <div class="edu-school">${edu.institution || ""}${edu.gpa ? ` &mdash; GPA: ${edu.gpa}` : ""}</div>
        </div>
        <div class="edu-dates">${edu.startDate || ""} – ${edu.endDate || ""}</div>
      </div>
    </div>
  `).join("");

  const skillsHTML = skills.length
    ? `<div class="skills-list">${skills.map((s) => `<span class="skill-tag">${s}</span>`).join("")}</div>`
    : "";

  const certsHTML = certifications.length
    ? certifications.map((c) => `<li>${c}</li>`).join("")
    : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${name} — Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;500;600&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: 'Inter', sans-serif;
      font-size: 10.5pt;
      color: #1a1a1a;
      background: #fff;
      padding: 40px 48px;
      line-height: 1.55;
    }
    .header { text-align: center; border-bottom: 2px solid #1a1a1a; padding-bottom: 12px; margin-bottom: 18px; }
    .header h1 { font-family: 'Garamond', serif; font-size: 26pt; font-weight: 600; letter-spacing: 1px; }
    .contact-line { margin-top: 6px; font-size: 9.5pt; color: #444; }
    .contact-line span { margin: 0 8px; }
    .section { margin-bottom: 18px; }
    .section-title {
      font-size: 11pt;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      border-bottom: 1px solid #888;
      padding-bottom: 3px;
      margin-bottom: 10px;
      color: #111;
    }
    .summary { font-size: 10pt; color: #333; }
    .exp-block { margin-bottom: 12px; }
    .exp-header { display: flex; justify-content: space-between; align-items: flex-start; }
    .exp-title { font-weight: 600; font-size: 10.5pt; }
    .exp-company { font-style: italic; font-size: 10pt; color: #444; }
    .exp-dates { font-size: 9.5pt; color: #555; white-space: nowrap; }
    .bullets { padding-left: 18px; margin-top: 5px; }
    .bullets li { margin-bottom: 3px; font-size: 10pt; }
    .edu-block { margin-bottom: 8px; }
    .edu-header { display: flex; justify-content: space-between; }
    .edu-degree { font-weight: 600; font-size: 10.5pt; }
    .edu-school { font-size: 10pt; color: #444; }
    .edu-dates { font-size: 9.5pt; color: #555; white-space: nowrap; }
    .skills-list { display: flex; flex-wrap: wrap; gap: 6px; }
    .skill-tag {
      background: #f0f0f0;
      border: 1px solid #ccc;
      border-radius: 3px;
      padding: 2px 8px;
      font-size: 9.5pt;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${name}</h1>
    <div class="contact-line">
      ${email ? `<span>${email}</span>` : ""}
      ${phone ? `<span>${phone}</span>` : ""}
      ${location ? `<span>${location}</span>` : ""}
      ${linkedin ? `<span>${linkedin}</span>` : ""}
      ${github ? `<span>${github}</span>` : ""}
    </div>
  </div>

  ${summary ? `<div class="section"><div class="section-title">Professional Summary</div><div class="summary">${summary}</div></div>` : ""}
  ${experience.length ? `<div class="section"><div class="section-title">Experience</div>${experienceHTML}</div>` : ""}
  ${education.length ? `<div class="section"><div class="section-title">Education</div>${educationHTML}</div>` : ""}
  ${skills.length ? `<div class="section"><div class="section-title">Skills</div>${skillsHTML}</div>` : ""}
  ${certifications.length ? `<div class="section"><div class="section-title">Certifications</div><ul class="bullets">${certsHTML}</ul></div>` : ""}
</body>
</html>`;
};
