import { readFile } from "node:fs/promises";
import path from "node:path";

import { PDFParse } from "pdf-parse";

import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  resumeData,
  skills,
} from "@/data/portfolio";

const MAX_PDF_CHARS = 6500;

let cachedContext: Promise<string> | undefined;

async function readPdfText(relativePath: string) {
  const filePath = path.join(process.cwd(), "public", relativePath);
  const data = await readFile(filePath);
  const parser = new PDFParse({ data });

  try {
    const result = await parser.getText();
    return normalizeText(result.text).slice(0, MAX_PDF_CHARS);
  } finally {
    await parser.destroy();
  }
}

function normalizeText(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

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
  const [profilePdfText, resumePdfText] = await Promise.all([
    readPdfText("assets/profile.pdf").catch(() => ""),
    readPdfText("assets/resume.pdf").catch(() => ""),
  ]);

  return `${structuredPortfolioSummary()}

Source document excerpts:
LinkedIn profile PDF (public/assets/profile.pdf):
${profilePdfText || "No extractable text was available from profile.pdf."}

Resume PDF (public/assets/resume.pdf):
${resumePdfText || "No extractable text was available from resume.pdf."}`;
}
