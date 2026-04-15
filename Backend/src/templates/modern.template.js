/**
 * Modern Resume Template
 * Two-column layout with accent color sidebar — for creative/tech roles
 */
export const modernTemplate = (data) => {
  const {
    name = "", email = "", phone = "", location = "", linkedin = "", github = "",
    summary = "", experience = [], education = [], skills = [], certifications = [],
  } = data;

  const experienceHTML = experience.map((exp) => `
    <div class="exp-block">
      <div class="exp-header">
        <div class="exp-title">${exp.title || ""}</div>
        <div class="exp-dates">${exp.startDate || ""} – ${exp.endDate || ""}</div>
      </div>
      <div class="exp-company">${exp.company || ""}</div>
      <ul class="bullets">
        ${(exp.bullets || []).map((b) => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  const educationHTML = education.map((edu) => `
    <div class="edu-block">
      <div class="edu-degree">${edu.degree || ""} in ${edu.field || ""}</div>
      <div class="edu-school">${edu.institution || ""}</div>
      <div class="edu-dates">${edu.startDate || ""} – ${edu.endDate || ""}${edu.gpa ? ` | GPA: ${edu.gpa}` : ""}</div>
    </div>
  `).join("");

  const skillsHTML = skills.map((s) => `<div class="skill-item">${s}</div>`).join("");
  const certsHTML = certifications.map((c) => `<div class="cert-item">${c}</div>`).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${name} — Resume</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root { --accent: #6C63FF; --sidebar-bg: #0f0f1a; --sidebar-text: #e8e8f0; }
    body { font-family: 'Inter', sans-serif; font-size: 10pt; color: #1a1a1a; background: #fff; display: flex; min-height: 100vh; }

    /* Sidebar */
    .sidebar {
      width: 240px;
      min-height: 100vh;
      background: var(--sidebar-bg);
      color: var(--sidebar-text);
      padding: 36px 22px;
      flex-shrink: 0;
    }
    .sidebar h1 { font-size: 18pt; font-weight: 700; color: #fff; line-height: 1.2; margin-bottom: 4px; }
    .sidebar .role { font-size: 9.5pt; color: var(--accent); margin-bottom: 20px; font-weight: 500; }
    .sidebar-section { margin-bottom: 22px; }
    .sidebar-section-title {
      font-size: 8pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 2px;
      color: var(--accent);
      border-bottom: 1px solid #333;
      padding-bottom: 4px;
      margin-bottom: 10px;
    }
    .contact-item { font-size: 9pt; margin-bottom: 6px; word-break: break-all; color: #ccc; }
    .skill-item {
      background: rgba(108,99,255,0.15);
      border-left: 2px solid var(--accent);
      padding: 3px 8px;
      margin-bottom: 5px;
      font-size: 9pt;
      border-radius: 2px;
    }
    .cert-item { font-size: 9pt; margin-bottom: 5px; color: #ccc; }

    /* Main content */
    .main { flex: 1; padding: 36px 40px; }
    .main-section { margin-bottom: 22px; }
    .main-section-title {
      font-size: 10pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.8px;
      color: var(--accent);
      border-bottom: 2px solid var(--accent);
      padding-bottom: 4px;
      margin-bottom: 12px;
    }
    .summary { font-size: 10pt; color: #333; line-height: 1.6; }
    .exp-block { margin-bottom: 14px; }
    .exp-header { display: flex; justify-content: space-between; align-items: center; }
    .exp-title { font-weight: 700; font-size: 10.5pt; color: #111; }
    .exp-dates { font-size: 9pt; color: #777; }
    .exp-company { font-size: 9.5pt; color: #555; margin: 2px 0 5px; font-style: italic; }
    .bullets { padding-left: 16px; }
    .bullets li { margin-bottom: 3px; font-size: 9.5pt; color: #333; }
    .edu-block { margin-bottom: 10px; }
    .edu-degree { font-weight: 600; font-size: 10pt; }
    .edu-school { font-size: 9.5pt; color: #444; }
    .edu-dates { font-size: 9pt; color: #777; }
  </style>
</head>
<body>
  <div class="sidebar">
    <h1>${name}</h1>
    ${experience.length ? `<div class="role">${experience[0].title || ""}</div>` : ""}

    <div class="sidebar-section">
      <div class="sidebar-section-title">Contact</div>
      ${email ? `<div class="contact-item">✉ ${email}</div>` : ""}
      ${phone ? `<div class="contact-item">✆ ${phone}</div>` : ""}
      ${location ? `<div class="contact-item">⌖ ${location}</div>` : ""}
      ${linkedin ? `<div class="contact-item">in ${linkedin}</div>` : ""}
      ${github ? `<div class="contact-item">⌥ ${github}</div>` : ""}
    </div>

    ${skills.length ? `
    <div class="sidebar-section">
      <div class="sidebar-section-title">Skills</div>
      ${skillsHTML}
    </div>` : ""}

    ${certifications.length ? `
    <div class="sidebar-section">
      <div class="sidebar-section-title">Certifications</div>
      ${certsHTML}
    </div>` : ""}
  </div>

  <div class="main">
    ${summary ? `<div class="main-section"><div class="main-section-title">Summary</div><div class="summary">${summary}</div></div>` : ""}
    ${experience.length ? `<div class="main-section"><div class="main-section-title">Experience</div>${experienceHTML}</div>` : ""}
    ${education.length ? `<div class="main-section"><div class="main-section-title">Education</div>${educationHTML}</div>` : ""}
  </div>
</body>
</html>`;
};
