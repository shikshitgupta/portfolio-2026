"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  BriefcaseBusiness,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Search,
  Sparkles,
} from "lucide-react";
import { profile, resumeData } from "@/data/portfolio";

const quickPrompts = [
  "What AI systems has Shikshit built?",
  "Show cloud and AWS experience",
  "Summarize his agentic AI work",
  "What projects use embeddings?",
];

function buildSearchCorpus() {
  return [
    { title: "Profile", body: resumeData.summary },
    ...resumeData.experience.map((item) => ({
      title: `${item.role} at ${item.company}`,
      body: [item.location, item.duration, ...item.bullets].join(" "),
    })),
    ...resumeData.projects.map((item) => ({
      title: item.title,
      body: [item.stack, ...item.bullets].join(" "),
    })),
    ...resumeData.skills.map((item) => ({
      title: item.label,
      body: item.items.join(" "),
    })),
    ...resumeData.education.map((item) => ({
      title: item.school,
      body: `${item.degree} ${item.duration}`,
    })),
  ];
}

export default function ResumePortal() {
  const [query, setQuery] = useState("");
  const corpus = useMemo(() => buildSearchCorpus(), []);
  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];

    return corpus
      .map((entry) => {
        const haystack = `${entry.title} ${entry.body}`.toLowerCase();
        const score = terms.reduce((total, term) => total + (haystack.includes(term) ? 1 : 0), 0);
        return { ...entry, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [corpus, query]);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f8fafc,#ffffff_34%,#f8fafc)] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/88 backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2 rounded-full text-sm font-semibold text-slate-600 transition hover:text-slate-950">
            <ArrowLeft className="h-4 w-4" />
            Portfolio
          </Link>
          <div className="hidden text-sm font-semibold tracking-[0.22em] text-slate-900 sm:block">RESUME PORTAL</div>
          <a href={profile.resumePdf} download="resume.pdf" className="secondary-button !min-h-10 !px-4 !py-2">
            <Download className="h-4 w-4" />
            PDF
          </a>
        </div>
        <div className="mx-auto max-w-4xl px-5 pb-5 sm:px-8">
          <div className="relative">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask anything about Shikshit"
              className="h-14 w-full rounded-full border border-slate-200 bg-white pl-13 pr-5 text-base font-medium text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:shadow-xl"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setQuery(prompt)}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-950"
              >
                {prompt}
              </button>
            ))}
          </div>
          {query && (
            <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Bot className="h-4 w-4" />
                Resume matches
              </div>
              {results.length ? (
                <div className="grid gap-3">
                  {results.map((result) => (
                    <div key={result.title} className="rounded-2xl bg-white p-4 shadow-sm">
                      <p className="font-semibold text-slate-950">{result.title}</p>
                      <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-600">{result.body}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-500">No exact match yet. Try AI, AWS, embeddings, RAG, projects, or a company name.</p>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
          <div>
            <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    <Sparkles className="h-4 w-4" />
                    {resumeData.headline}
                  </div>
                  <h1 className="text-5xl font-semibold tracking-normal text-slate-950 sm:text-6xl">{profile.name}</h1>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">{resumeData.summary}</p>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                {resumeData.contact.map((item) => (
                  <a key={item.label} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="footer-link">
                    {item.label === "Email" ? <Mail className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                    {item.value}
                  </a>
                ))}
              </div>
            </div>

            <section className="resume-section">
              <ResumeHeading icon={<BriefcaseBusiness className="h-5 w-5" />} title="Work Experience" />
              <div className="space-y-5">
                {resumeData.experience.map((item) => (
                  <article key={`${item.company}-${item.role}`} className="resume-card">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold text-slate-950">{item.role}</h3>
                        <p className="mt-1 font-medium text-slate-600">{item.company} · {item.location}</p>
                      </div>
                      <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-500">{item.duration}</span>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-6 text-slate-600">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-950" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <ResumeHeading icon={<Sparkles className="h-5 w-5" />} title="Projects" />
              <div className="grid gap-5">
                {resumeData.projects.map((item) => (
                  <article key={item.title} className="resume-card">
                    <h3 className="text-xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm font-semibold text-slate-500">{item.stack}</p>
                    <ul className="mt-5 space-y-3">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3 text-sm leading-6 text-slate-600">
                          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-slate-950" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-40 lg:self-start">
            <div className="resume-card">
              <ResumeHeading icon={<Sparkles className="h-5 w-5" />} title="Skills" compact />
              <div className="space-y-5">
                {resumeData.skills.map((group) => (
                  <div key={group.label}>
                    <h3 className="font-semibold text-slate-950">{group.label}</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-card">
              <ResumeHeading icon={<GraduationCap className="h-5 w-5" />} title="Education" compact />
              <div className="space-y-5">
                {resumeData.education.map((item) => (
                  <div key={item.school}>
                    <h3 className="font-semibold text-slate-950">{item.school}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.degree}</p>
                    <p className="mt-1 text-sm font-medium text-slate-500">{item.duration}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="resume-card">
              <ResumeHeading icon={<Sparkles className="h-5 w-5" />} title="Certifications" compact />
              <div className="space-y-3">
                {resumeData.certifications.map((item) => (
                  <p key={item} className="rounded-2xl bg-slate-50 p-3 text-sm font-medium leading-6 text-slate-600">{item}</p>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function ResumeHeading({ icon, title, compact = false }: { icon: ReactNode; title: string; compact?: boolean }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? "mb-5" : "mb-6"}`}>
      <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">{icon}</div>
      <h2 className="text-2xl font-semibold tracking-normal text-slate-950">{title}</h2>
    </div>
  );
}
