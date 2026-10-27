'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer, Mail, MapPin, Globe } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Small building blocks                                             */
/* ------------------------------------------------------------------ */

/** Section title: uppercase label + hairline rule (rule is a border so it prints). */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="resume-section-title mb-2.5 flex items-center gap-3 text-[11.5px] font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400 resume-accent">
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="h-px flex-1 border-t border-zinc-200 dark:border-zinc-800 resume-rule"
      />
    </h2>
  );
}

/** One dated record (job, project engagement, degree). */
function Entry({
  title,
  period,
  meta,
  children,
}: {
  title: string;
  period: string;
  meta: string;
  children: React.ReactNode;
}) {
  return (
    <div className="resume-entry break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-0.5">
        <h3 className="text-[14.5px] font-bold text-zinc-950 dark:text-white sm:text-[15px]">
          {title}
        </h3>
        <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 resume-muted tabular-nums">
          {period}
        </span>
      </div>
      <p className="mt-0.5 text-[12.5px] font-semibold text-indigo-600 dark:text-indigo-400 resume-accent">
        {meta}
      </p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

/** Achievement bullets. */
function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-1 pl-4 text-[13px] leading-[1.55] text-zinc-700 dark:text-zinc-300 marker:text-indigo-500">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/*  Resume data                                                        */
/* ------------------------------------------------------------------ */

interface ContactItem {
  icon: React.ElementType;
  label: string;
  href?: string;
}

const CONTACT: ContactItem[] = [
  { icon: MapPin, label: 'Bangladesh' },
  { icon: Mail, label: 'mohimuddin714@gmail.com', href: 'mailto:mohimuddin714@gmail.com' },
  { icon: Globe, label: 'https://mohim-dev.vercel.app/', href: 'https://mohim-dev.vercel.app/' },
];

const SKILLS = [
  {
    category: 'Frontend',
    items: 'React 19, Next.js 16, TypeScript, JavaScript ES6+, Tailwind CSS v4, HTML5/CSS3',
  },
  {
    category: 'Backend & Database',
    items: 'Node.js, Express, Better Auth, OAuth, JWT, REST API Design, MongoDB, Mongoose',
  },
  {
    category: 'Design & UI/UX',
    items: 'Figma, Wireframing, Design Systems, Logo Design, Brand Identity, Vector Graphics',
  },
  {
    category: 'Tools & DevOps',
    items: 'Git, GitHub, Vercel CI/CD, NPM, Postman, VS Code, Agile Pair Programming',
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function FullResume() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-8 transition-colors duration-300 selection:bg-[#6366F1]/30 selection:text-white dark:bg-[#09090B] sm:px-6 sm:py-12 lg:px-8 print:bg-white print:p-0">
      {/* Toolbar (screen only) */}
      <div className="mx-auto mb-8 flex max-w-4xl flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/#resume"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-semibold text-zinc-700 shadow-xs transition-all hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-white"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <a
            href="/resume.pdf"
            download="Muhammad_Mohiuddin_Biswas_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] px-5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-950/40 transition-all hover:opacity-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Resume paper */}
      <article className="resume-doc relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900/70 print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
        {/* Brand accent strip (screen only — backgrounds do not print) */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] print:hidden"
        />

        <div className="px-5 py-7 sm:px-9 sm:py-9 print:px-0 print:py-0">
          {/* ---------------- Header ---------------- */}
          <header className="resume-rule-strong mb-4 border-b-2 border-zinc-200 pb-3.5 dark:border-zinc-800">
            <p className="mb-1.5 inline-block border-l-2 border-[#6366F1] pl-2.5 text-[10.5px] font-bold uppercase tracking-[0.28em] text-indigo-600 dark:text-indigo-400 resume-accent">
              Curriculum Vitae
            </p>

            <h1 className="text-[1.75rem] font-bold leading-[1.05] tracking-tight text-zinc-950 dark:text-white sm:text-[2.1rem] md:text-[2.4rem] lg:text-[2.75rem] print:text-[2.1rem]">
              Muhammad Mohiuddin Biswas
            </h1>

            <p className="mt-2 text-[12.5px] font-semibold uppercase tracking-[0.16em] text-zinc-800 dark:text-zinc-200 sm:text-[13px]">
              Full-Stack Software Engineer
            </p>

            <p className="mt-1 text-[12.5px] leading-[1.5] text-zinc-500 dark:text-zinc-400 resume-muted sm:text-[13px]">
              Specialized in Next.js, React 19, TypeScript, Node.js &amp; Modern UI/UX Architecture
            </p>

            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px] font-medium text-zinc-600 dark:text-zinc-400 resume-muted">
              {CONTACT.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 shrink-0 text-indigo-600 resume-accent dark:text-indigo-400" />
                  {href ? (
                    <a
                      href={href}
                      className="break-all transition-colors hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
                    >
                      {label}
                    </a>
                  ) : (
                    <span className="break-all">{label}</span>
                  )}
                </li>
              ))}
            </ul>
          </header>

          {/* ---------------- Summary ---------------- */}
          <section className="resume-section mb-4">
            <SectionTitle>Professional Summary</SectionTitle>
            <p className="text-[13px] leading-[1.55] text-zinc-700 dark:text-zinc-300">
              Analytical, solutions-driven Full-Stack Developer (B.Sc Physics, 2023) combining
              mathematical problem-solving with modern software engineering to build performant,
              scalable web applications using Next.js (App Router), React 19, TypeScript, Node.js,
              Better Auth, and Tailwind CSS.
            </p>
          </section>

          {/* ---------------- Skills ---------------- */}
          <section className="resume-section mb-4">
            <SectionTitle>Technical Skills</SectionTitle>
            <dl>
              {SKILLS.map(({ category, items }, index) => (
                <div
                  key={category}
                  className={`grid gap-1 py-1 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-5 ${
                    index === 0 ? '' : 'border-t border-zinc-200 dark:border-zinc-800 resume-rule'
                  }`}
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-zinc-950 dark:text-white">
                    {category}
                  </dt>
                  <dd className="text-[12.5px] leading-[1.5] text-zinc-700 dark:text-zinc-300">
                    {items}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------------- Experience ---------------- */}
          <section className="resume-section mb-4">
            <SectionTitle>Experience</SectionTitle>

            <div className="space-y-3">
              <Entry
                title="Full-Stack Web Development Projects"
                meta="Independent Project Engineering"
                period="2023 – Present"
              >
                <p className="mb-2 text-[13px] leading-[1.55] text-zinc-700 dark:text-zinc-300">
                  Architected and deployed end-to-end web applications with Next.js, TypeScript,
                  Tailwind CSS, and MongoDB — from API design and authentication to production
                  hosting on Vercel:
                </p>
                <Bullets
                  items={[
                    <>
                      <strong className="font-semibold text-zinc-950 dark:text-white">
                        Bangla-News-24:
                      </strong>{' '}
                      News platform with category filtering, search, dynamic routing, and Better
                      Auth.
                    </>,
                    <>
                      <strong className="font-semibold text-zinc-950 dark:text-white">
                        FitLog:
                      </strong>{' '}
                      Fitness tracker with authenticated dashboards, protected routes, and visual
                      metric charts.
                    </>,
                    <>
                      <strong className="font-semibold text-zinc-950 dark:text-white">
                        Bazar-Dor:
                      </strong>{' '}
                      Daily market price aggregator with real-time tracking and efficient MongoDB
                      queries.
                    </>,
                    <>
                      Built secured RESTful endpoints, route guards, and responsive UIs shipped on
                      Vercel.
                    </>,
                  ]}
                />
              </Entry>

              <Entry
                title="Visual Design & Brand Identity"
                meta="UI/UX & Creative Assets"
                period="2023 – Present"
              >
                <Bullets
                  items={[
                    'Designed high-fidelity wireframes, component systems, and micro-interactions in Figma.',
                    'Created brand guidelines, custom vector logos, and modern dark-mode colour palettes.',
                  ]}
                />
              </Entry>
            </div>
          </section>

          {/* ---------------- Education ---------------- */}
          <section className="resume-section">
            <SectionTitle>Education</SectionTitle>

            <div className="space-y-3">
              <Entry
                title="B.Sc in Physics"
                meta="National University"
                period="Graduated 2023"
              >
                <p className="text-[13px] leading-[1.55] text-zinc-700 dark:text-zinc-300">
                  Analytical thinking, mathematical modelling, and first-principles reasoning
                  applied to systematic debugging and software design.
                </p>
              </Entry>

              <Entry
                title="Full-Stack & Modern Web Engineering"
                meta="Self-Directed & Professional Mastery"
                period="2023 – Present"
              >
                <p className="text-[13px] leading-[1.55] text-zinc-700 dark:text-zinc-300">
                  Self-directed study of React, Next.js (App Router), Node.js, Better Auth, and
                  Tailwind CSS, applied in production-scale web applications.
                </p>
              </Entry>
            </div>
          </section>
        </div>
      </article>
    </div>
  );
}
