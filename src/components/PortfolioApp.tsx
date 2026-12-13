"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ChevronUp,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Menu,
  Network,
  Phone,
  Search,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  capabilities,
  certifications,
  domains,
  education,
  experiences,
  heroImages,
  heroRoles,
  productShowcases,
  profile,
  projects,
  resumeData,
  skills,
  stats,
} from "@/data/portfolio";

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Projects", "projects"],
] as const;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function buildResumeSearchCorpus() {
  return [
    { title: "Profile", body: resumeData.summary, section: "about" },
    ...resumeData.experience.map((item) => ({
      title: `${item.role} at ${item.company}`,
      body: [item.location, item.duration, ...item.bullets].join(" "),
      section: "experience",
    })),
    ...resumeData.projects.map((item) => ({
      title: item.title,
      body: [item.stack, ...item.bullets].join(" "),
      section: "projects",
    })),
    ...resumeData.skills.map((item) => ({
      title: item.label,
      body: item.items.join(" "),
      section: "skills",
    })),
    ...resumeData.education.map((item) => ({
      title: item.school,
      body: `${item.degree} ${item.duration}`,
      section: "education",
    })),
  ];
}

function useTypewriter(words: string[]) {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const delay = deleting ? 35 : 70;
    const timeout = window.setTimeout(() => {
      if (!deleting && text.length < current.length) {
        setText(current.slice(0, text.length + 1));
        return;
      }
      if (!deleting && text.length === current.length) {
        window.setTimeout(() => setDeleting(true), 1100);
        return;
      }
      if (deleting && text.length > 0) {
        setText(text.slice(0, -1));
        return;
      }
      setDeleting(false);
      setWordIndex((value) => (value + 1) % words.length);
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, text, wordIndex, words]);

  return text;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = (
    <>
      {navItems.map(([label, id]) => (
        <button
          key={id}
          onClick={() => {
            scrollToId(id);
            setOpen(false);
          }}
          className="rounded-full px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
        >
          {label}
        </button>
      ))}
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        scrolled ? "border-b border-white/30 bg-transparent backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-18 sm:px-8">
        <button onClick={() => scrollToId("home")} className="flex items-center gap-3">
          <Image src={profile.logo} alt="Shikshit Gupta logo" width={42} height={42} className="rounded-xl object-cover sm:rounded-2xl" />
          <span className="hidden text-sm font-semibold tracking-[0.22em] text-slate-900 sm:block">SHIKSHIT</span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">{links}</nav>

        <a
          href={`mailto:${profile.email}`}
          className="hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 lg:flex"
        >
          <Mail className="h-4 w-4" />
          Contact
        </a>

        <button
          onClick={() => setOpen(true)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm lg:hidden">
          <div className="ml-auto flex h-full w-[min(86vw,360px)] flex-col bg-white p-6 shadow-2xl">
            <div className="mb-8 flex items-center justify-between">
              <span className="text-sm font-semibold tracking-[0.22em] text-slate-900">MENU</span>
              <button
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-800"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col items-start gap-2">{links}</nav>
            <div className="mt-auto grid grid-cols-3 gap-3">
              <a className="social-button" href={profile.linkedin} aria-label="LinkedIn">
                <Network className="h-4 w-4" />
              </a>
              <a className="social-button" href={profile.github} aria-label="GitHub">
                <Code2 className="h-4 w-4" />
              </a>
              <a className="social-button" href={`mailto:${profile.email}`} aria-label="Email">
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function HomeSearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [hidden, setHidden] = useState(false);
  const corpus = useMemo(() => buildResumeSearchCorpus(), []);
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

  useEffect(() => {
    const onScroll = () => setHidden(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();
    router.push(trimmedQuery ? `/chat?q=${encodeURIComponent(trimmedQuery)}` : "/chat");
  };

  return (
    <div
      className={`fixed inset-x-0 top-16 z-40 border-b border-white/50 bg-white/82 px-4 py-3 shadow-sm backdrop-blur-2xl transition-transform duration-300 sm:top-18 sm:px-8 sm:py-5 lg:py-6 ${
        hidden ? "-translate-y-[140%]" : "translate-y-0"
      }`}
    >
      <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
        <div className="relative rounded-full border border-slate-200 bg-white/90 shadow-lg shadow-slate-200/60 backdrop-blur-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 sm:left-5 sm:h-5 sm:w-5" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Ask anything about Shikshit"
            className="h-12 w-full rounded-full bg-transparent pl-11 pr-14 text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 sm:h-14 sm:pl-13 sm:pr-17 sm:text-base"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950 text-white shadow-sm transition hover:bg-slate-800 sm:right-2 sm:h-11 sm:w-11"
            aria-label="Send question"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
        {query && (
          <div className="mt-3 rounded-3xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-200/70">
            {results.length ? (
              <div className="grid gap-2">
                {results.map((result) => (
                  <button
                    key={`${result.section}-${result.title}`}
                    type="button"
                    onClick={() => {
                      setQuery(result.title);
                      scrollToId(result.section);
                    }}
                    className="rounded-2xl px-4 py-3 text-left transition hover:bg-slate-50"
                  >
                    <p className="text-sm font-semibold text-slate-950">{result.title}</p>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-slate-500">{result.body}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="px-4 py-3 text-sm font-medium text-slate-500">
                No exact match yet. Try AI, AWS, embeddings, RAG, projects, or a company name.
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  );
}

function Hero() {
  const role = useTypewriter(heroRoles);

  return (
    <section id="home" className="section-anchor relative overflow-hidden pt-16 sm:min-h-screen sm:pt-18">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.12),transparent_32%),radial-gradient(circle_at_82%_22%,rgba(16,185,129,0.12),transparent_30%),linear-gradient(180deg,#fff,#f8fafc)]" />
      <div className="absolute inset-0 neural-grid opacity-60" />
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-36 sm:min-h-[calc(100vh-72px)] sm:px-8 sm:py-16 lg:grid-cols-[1fr_0.92fr]">
        <div className="relative z-10">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/78 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 shadow-sm backdrop-blur sm:mb-7 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_18px_rgba(16,185,129,0.8)]" />
            Available for AI engineering roles
          </div>
          <h1 className="max-w-4xl text-[2.45rem] font-semibold leading-[1.04] tracking-normal text-slate-950 sm:text-6xl lg:text-7xl">
            Building intelligent systems that feel fast, useful, and production-ready.
          </h1>
          <div className="mt-5 flex min-h-8 items-center text-lg font-semibold text-slate-600 sm:mt-7 sm:min-h-10 sm:text-2xl">
            <span className="text-slate-950">{role}</span>
            <span className="ml-1 h-7 w-px animate-pulse bg-slate-400" />
          </div>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            I blend AI engineering, data science, and full-stack product craft to ship LLM systems, analytics platforms,
            mobile apps, and cloud-native workflows that convert data into decisions.
          </p>
          <div className="mt-7 grid gap-3 sm:mt-9 sm:flex sm:flex-row">
            <a
              href="#projects"
              onClick={(event) => {
                event.preventDefault();
                scrollToId("projects");
              }}
              className="primary-button"
            >
              See projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={profile.resume} className="secondary-button">
              View resume
              <ExternalLink className="h-4 w-4" />
            </a>
            <a href={profile.resumePdf} download="resume.pdf" className="secondary-button">
              Download resume
              <Download className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-7 flex items-center gap-3 sm:mt-8">
            <a className="social-button" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Network className="h-4 w-4" />
            </a>
            <a className="social-button" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Code2 className="h-4 w-4" />
            </a>
            <a className="social-button" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="relative z-10 h-[330px] min-h-0 sm:h-[520px] sm:min-h-[420px]">
          <div className="parallax-card absolute inset-x-0 top-0 h-[285px] overflow-hidden rounded-3xl border border-white/70 bg-white shadow-2xl shadow-slate-300/50 sm:inset-x-auto sm:right-0 sm:top-6 sm:h-[420px] sm:w-[78%] sm:rounded-[2rem]">
            <Image src={heroImages.city} alt="San Francisco technology skyline" fill priority className="object-cover" sizes="(max-width: 1024px) 80vw, 520px" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/10 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white sm:bottom-6 sm:left-6 sm:right-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">AI Engineer Essence</p>
              <p className="mt-2 text-xl font-semibold sm:text-2xl">San Francisco velocity. New York execution.</p>
            </div>
          </div>
          <div className="absolute bottom-0 left-4 right-4 rounded-2xl border border-slate-200 bg-white/92 p-4 shadow-xl backdrop-blur sm:bottom-10 sm:left-auto sm:right-12 sm:rounded-3xl sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-950 text-white sm:h-12 sm:w-12 sm:rounded-2xl">
                <Brain className="h-5 w-5 sm:h-6 sm:w-6" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-950">LLM + Product</p>
                <p className="text-xs text-slate-500">RAG, agents, ML systems</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="mx-auto mb-9 max-w-3xl text-left sm:mb-12 sm:text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-500 shadow-sm sm:px-4 sm:text-xs sm:tracking-[0.18em]">
        <Sparkles className="h-4 w-4" />
        {eyebrow}
      </div>
      <h2 className="text-[2rem] font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl">{title}</h2>
      <p className="mt-3 text-base leading-7 text-slate-600 sm:mt-4 sm:text-lg">{body}</p>
    </div>
  );
}

function About() {
  return (
    <section id="about" className="section-anchor bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="grid items-center gap-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-sky-100/70 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl">
              <Image src={profile.portrait} alt="Shikshit Gupta" width={900} height={900} className="rounded-[1.4rem] object-cover" />
            </div>
          </div>
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              <MapPin className="h-4 w-4" />
              {profile.location}
            </div>
            <h2 className="text-[2rem] font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl">AI engineer with product instincts and systems discipline.</h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
              My work sits where model behavior, backend reliability, and user experience meet. I design LLM workflows,
              build the software around them, and measure the business impact after they ship.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {capabilities.map((item) => (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
                  <h3 className="font-semibold text-slate-950">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <div className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Domains I have worked in</div>
              <div className="mt-3 flex flex-wrap gap-2">
                {domains.map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((item) => (
                <div key={item.label}>
                  <div className="text-3xl font-semibold text-slate-950">{item.value}</div>
                  <div className="mt-1 text-sm text-slate-500">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="section-anchor bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="Skills"
          title="A focused AI engineering toolkit"
          body="Tools are grouped by the problems they help solve: intelligence, modeling, analytics, and production delivery."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {skills.map((group) => (
            <div key={group.title} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 overflow-hidden rounded-2xl bg-slate-100">
                  <Image src={group.image} alt={group.title} fill className="object-cover" sizes="64px" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-950 sm:text-xl">{group.title}</h3>
                  <p className="text-sm text-slate-500">{group.items.length} core skills</p>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="section-anchor bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="Experience"
          title="A timeline of shipped intelligence"
          body="Recent roles show the same pattern: translate ambiguous AI ideas into reliable, measurable software."
        />
        <div className="relative mx-auto max-w-6xl">
          <div className="absolute left-3 top-0 h-full w-px bg-slate-200 md:left-1/2" />
          <div className="space-y-6 sm:space-y-8">
            {experiences.map((exp, index) => (
              <article key={exp.company} className="relative grid gap-4 pl-8 md:grid-cols-[1fr_56px_1fr] md:gap-0 md:pl-0">
                <div className={`absolute left-3 top-7 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-slate-950 shadow md:static md:col-start-2 md:row-start-1 md:mx-auto md:mt-8 md:translate-x-0`} />
                <div className={`${index % 2 === 0 ? "md:col-start-1 md:row-start-1 md:mr-8" : "md:col-start-3 md:row-start-1 md:ml-8"} rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6`}>
                  <div className="flex items-start gap-4">
                    <div className="relative h-12 w-12 flex-none overflow-hidden rounded-xl border border-slate-200 bg-white sm:h-14 sm:w-14 sm:rounded-2xl">
                      <Image src={exp.image} alt={`${exp.company} logo`} fill className="object-contain p-1.5" sizes="56px" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-950 sm:text-xl">{exp.role}</h3>
                      <a href={exp.website} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-950">
                        {exp.company}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
                    <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" />{exp.duration}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" />{exp.location}</span>
                  </div>
                  <p className="mt-5 leading-7 text-slate-600">{exp.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {exp.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3 text-sm leading-6 text-slate-600">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-emerald-600" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="section-anchor bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="Education"
          title="Academic foundation in AI and software"
          body="A formal AI graduate track layered on a software engineering foundation."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {education.map((item) => (
            <article key={item.degree} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:rounded-3xl">
              <div className="relative h-44 sm:h-56">
                <Image src={item.image} alt={item.school} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 600px" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 to-transparent" />
                <GraduationCap className="absolute bottom-5 left-5 h-10 w-10 text-white" />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">{item.degree}</h3>
                <p className="mt-2 font-medium text-slate-700">{item.school}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-500">
                  <span>{item.duration}</span>
                  <span>{item.location}</span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.notes.map((note) => (
                    <span key={note} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{note}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section id="certifications" className="section-anchor bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="Certifications"
          title="Proof of continuous learning"
          body="A compact gallery across AI, data science, and software engineering credentials."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {certifications.map((category) => (
            <article key={category.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:rounded-3xl sm:p-5">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-950">{category.title}</h3>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-500">{category.images.length}</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {category.images.map((image) => (
                  <button key={image} onClick={() => setSelected(image)} className="relative h-24 overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:scale-[1.02] sm:h-28 sm:rounded-2xl">
                    <Image src={image} alt={`${category.title} certificate`} fill className="object-contain p-2" sizes="180px" />
                  </button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur" onClick={() => setSelected(null)}>
          <div className="relative h-[78vh] w-full max-w-5xl rounded-2xl bg-white p-2 shadow-2xl sm:h-[80vh] sm:rounded-3xl sm:p-4" onClick={(event) => event.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute right-4 top-4 z-10 rounded-full bg-slate-950 p-2 text-white" aria-label="Close certificate">
              <X className="h-5 w-5" />
            </button>
            <Image src={selected} alt="Selected certificate" fill className="object-contain p-8" sizes="90vw" />
          </div>
        </div>
      )}
    </section>
  );
}

function FeaturedProject() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 text-white sm:py-24">
      <Image src={heroImages.lab} alt="Technology circuit board" fill className="object-cover opacity-20" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/92 to-slate-950/50" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-8 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/70 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
            <Layers3 className="h-4 w-4" />
            Featured build
          </div>
          <h2 className="max-w-3xl text-[2rem] font-semibold leading-tight tracking-normal sm:text-6xl">AlphaMode fitness intelligence</h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:mt-6 sm:text-lg sm:leading-8">
            An AI fitness product direction combining mobile tracking, trainer workflows, nutrition intelligence, computer vision, and tool-using LLM experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {["React Native", "AI / CV", "Node.js", "Firebase", "LLMs", "Analytics"].map((item) => (
              <span key={item} className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-sm text-white/80">{item}</span>
            ))}
          </div>
        </div>
        <div className="phone-shell mx-auto" aria-label="AlphaMode scanning interface mockup">
          <div className="phone-screen">
            <div className="phone-notch" />
            <div className="rounded-[1.8rem] bg-slate-950 p-4 pt-8">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>9:41</span>
                <span>ALPHAMODE</span>
                <span>AI</span>
              </div>
            </div>
            <div className="mt-5 rounded-[1.8rem] border border-slate-200 bg-slate-50 p-4 text-slate-950">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">Live analysis</p>
                <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-700">SCANNING</span>
              </div>
              <div className="scanner-frame mt-4">
                <div className="scanline" />
                <div className="scanner-corner left-4 top-4 border-l-2 border-t-2" />
                <div className="scanner-corner right-4 top-4 border-r-2 border-t-2" />
                <div className="scanner-corner bottom-4 left-4 border-b-2 border-l-2" />
                <div className="scanner-corner bottom-4 right-4 border-b-2 border-r-2" />
                <div className="scanner-target">
                  <Brain className="h-9 w-9" />
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white p-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Form</p>
                  <p className="mt-1 text-lg font-semibold">92%</p>
                </div>
                <div className="rounded-2xl bg-white p-3">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">Energy</p>
                  <p className="mt-1 text-lg font-semibold">High</p>
                </div>
              </div>
              <div className="mt-3 rounded-2xl bg-slate-950 px-4 py-3 text-center text-xs font-bold uppercase tracking-[0.16em] text-white">
                Generate next set
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductShowcases() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="AI Products"
          title="Commerce and matchmaking powered by semantic intelligence"
          body="Two product directions that show how personalization, chat, embeddings, and search can create more human discovery flows."
        />
        <div className="space-y-10">
          {productShowcases.map((product, index) => (
            <article
              key={product.id}
              className={`grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm sm:rounded-[2rem] lg:grid-cols-2 ${
                index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <div className="relative min-h-[240px] sm:min-h-[360px]">
                <Image src={product.image} alt={`${product.name} product visual`} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl bg-white/90 p-3 shadow-lg backdrop-blur sm:bottom-5 sm:left-5 sm:right-5 sm:rounded-3xl sm:p-4">
                  {product.logo ? (
                    <Image src={product.logo} alt={`${product.name} logo`} width={84} height={84} className="h-12 w-12 rounded-xl object-cover sm:h-14 sm:w-14 sm:rounded-2xl" />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 text-xl font-semibold text-white sm:h-14 sm:w-14 sm:rounded-2xl sm:text-2xl">S</div>
                  )}
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-950">{product.name}</p>
                    <p className="text-xs text-slate-500">{product.eyebrow}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-10">
                <div className={`mb-5 inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] ${
                  product.palette === "rose" ? "bg-rose-100 text-rose-700" : "bg-amber-100 text-amber-800"
                }`}>
                  <Sparkles className="h-4 w-4" />
                  {product.eyebrow}
                </div>
                <h2 className="text-[2rem] font-semibold leading-tight tracking-normal text-slate-950 sm:text-5xl">{product.title}</h2>
                <p className="mt-4 text-base leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">{product.description}</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {product.capabilities.map((capability) => (
                    <div key={capability} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-slate-700">
                      <CheckCircle2 className={`h-4 w-4 flex-none ${product.palette === "rose" ? "text-rose-600" : "text-amber-600"}`} />
                      {capability}
                    </div>
                  ))}
                </div>
                {product.href && (
                  <a href={product.href} target="_blank" rel="noreferrer" className="primary-button mt-8 w-fit">
                    Visit {product.name}
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <section id="projects" className="section-anchor bg-slate-50 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <SectionTitle
          eyebrow="Projects"
          title="Selected projects across AI, mobile, web, and data"
          body="A curated set of work showing how models, interfaces, data, and cloud systems fit together."
        />
        <div className="mb-8 flex flex-wrap justify-start gap-2 sm:justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === category ? "bg-slate-950 text-white" : "border border-slate-200 bg-white text-slate-600 hover:text-slate-950"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article key={project.title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl sm:rounded-3xl sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{project.category}</span>
                  <h3 className="mt-4 text-xl font-semibold text-slate-950 sm:text-2xl">{project.title}</h3>
                </div>
                <BriefcaseBusiness className="h-6 w-6 text-slate-400" />
              </div>
              <p className="mt-4 leading-7 text-slate-600">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-600">{tech}</span>
                ))}
              </div>
              {project.href && (
                <a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-950">
                  Open project
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white py-12 sm:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-950">{profile.name}</h2>
          <p className="mt-2 text-slate-500">{profile.role} · {profile.location}</p>
        </div>
        <div className="grid gap-3 sm:flex sm:flex-wrap">
          <a className="footer-link" href={`mailto:${profile.email}`}><Mail className="h-4 w-4" />{profile.email}</a>
          <a className="footer-link" href={`tel:${profile.phone.replace(/\D/g, "")}`}><Phone className="h-4 w-4" />{profile.phone}</a>
          <a className="footer-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Network className="h-4 w-4" />LinkedIn</a>
          <a className="footer-link" href={profile.github} target="_blank" rel="noreferrer"><Code2 className="h-4 w-4" />GitHub</a>
        </div>
      </div>
      <button onClick={() => scrollToId("home")} className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-slate-950 text-white shadow-xl" aria-label="Back to top">
        <ChevronUp className="h-5 w-5" />
      </button>
    </footer>
  );
}

export default function PortfolioApp() {
  return (
    <>
      <Header />
      <HomeSearchBar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
        <FeaturedProject />
        <ProductShowcases />
        <Projects />
      </main>
      <Footer />
    </>
  );
}
