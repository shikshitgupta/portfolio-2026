import {
  certifications,
  domains,
  education,
  experiences,
  profile,
  projects,
  resumeData,
  skills,
} from "@/data/portfolio";

let cachedContext: Promise<string> | undefined;

function joinList(values: string[]) {
  return values.filter(Boolean).join(", ");
}

function structuredPortfolioSummary() {
  const experienceSummary = experiences
    .map(
      (item) =>
        `${item.role} at ${item.company} (${item.duration}, ${item.location}): ${item.summary} Key work: ${item.highlights.join(" ")}`,
    )
    .join("\n");

  const projectSummary = projects
    .map((item) => `${item.title} (${item.category}; ${item.tech.join(", ")}): ${item.description}`)
    .join("\n");

  const skillSummary = skills
    .map((item) => `${item.title}: ${item.items.join(", ")}`)
    .join("\n");

  const educationSummary = education
    .map((item) => `${item.degree}, ${item.school}, ${item.duration}, ${item.location}`)
    .join("\n");

  return `Structured portfolio facts:
Name: ${profile.name}
Role: ${profile.role}
Location: ${profile.location}
Email: ${profile.email}
Phone: ${profile.phone}
LinkedIn: ${profile.linkedin}
GitHub: ${profile.github}
Resume page: ${profile.resume}
Resume PDF: ${profile.resumePdf}
Core positioning: ${resumeData.summary}
Domains worked in: ${joinList(domains)}
Skills: ${resumeData.skills.map((group) => `${group.label}: ${joinList(group.items)}`).join(" | ")}
Certifications: ${joinList(resumeData.certifications)}; portfolio certification groups: ${joinList(certifications.map((item) => item.title))}
Education:
${educationSummary}
Experience:
${experienceSummary}
Projects:
${projectSummary}
Portfolio skill cards:
${skillSummary}`;
}

export function getShikshitProfileContext() {
  cachedContext ??= buildShikshitProfileContext();
  return cachedContext;
}

async function buildShikshitProfileContext() {
  return structuredPortfolioSummary();
}
