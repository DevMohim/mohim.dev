'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Download, Printer, Mail, MapPin, Globe, Phone } from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Small building blocks                                              */
/* ------------------------------------------------------------------ */

/** Section title: uppercase label + hairline rule (rule is a border so it prints). */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="resume-section-title mb-1.5 flex items-center gap-3 text-[9.5px] font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 resume-accent">
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="h-px flex-1 border-t border-zinc-200 dark:border-zinc-800 resume-rule"
      />
    </h2>
  );
}

/** One dated record (job, project, degree). */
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
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0">
        <h3 className="text-[12.5px] font-bold leading-snug text-zinc-950 dark:text-white">
          {title}
        </h3>
        <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500 resume-muted tabular-nums">
          {period}
        </span>
      </div>
      <p className="text-[10.5px] font-semibold leading-snug text-indigo-600 dark:text-indigo-400 resume-accent">
        {meta}
      </p>
      <div className="mt-1">{children}</div>
    </div>
  );
}

/** Achievement bullets. */
function Bullets({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="list-disc space-y-0.5 pl-4 text-[11px] leading-[1.34] text-zinc-700 dark:text-zinc-300 marker:text-indigo-500">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

/** Inline project links (Live / Code). */
function ProjectLinks({ live, github }: { live: string; github: string }) {
  return (
    <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-[10.5px] font-medium leading-snug">
      <a
        href={live}
        target="_blank"
        rel="noopener noreferrer"
        className="text-indigo-600 underline decoration-indigo-300 underline-offset-2 transition-colors hover:text-indigo-800 dark:text-indigo-400 dark:decoration-indigo-700 dark:hover:text-indigo-300"
      >
        Live Demo
      </a>
      <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">·</span>
      <a
        href={github}
        target="_blank"
        rel="noopener noreferrer"
        className="text-zinc-600 underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:decoration-zinc-700 dark:hover:text-white"
      >
        Source Code
      </a>
    </p>
  );
}

/** Brand icons (lucide no longer ships brand marks). */
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
    </svg>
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
  { icon: MapPin, label: 'Faridpur, Bangladesh' },
  { icon: Phone, label: '+880 1793-075097', href: 'tel:+8801793075097' },
  { icon: Mail, label: 'mohimuddin714@gmail.com', href: 'mailto:mohimuddin714@gmail.com' },
  { icon: Globe, label: 'mohim-dev.vercel.app', href: 'https://mohim-dev.vercel.app/' },
  { icon: GithubIcon, label: 'github.com/DevMohim', href: 'https://github.com/DevMohim' },
  { icon: LinkedinIcon, label: 'linkedin.com/in/mohiuddinn701', href: 'https://www.linkedin.com/in/mohiuddinn701/' },
];

const SKILLS = [
  {
    category: 'Frontend',
    items: 'React 19, Next.js 16 (App Router), TypeScript, JavaScript ES6+, Tailwind CSS v4, shadcn/ui, Motion, React Hook Form, Zod',
  },
  {
    category: 'Backend & Database',
    items: 'Node.js, Express.js, REST API Design, MongoDB, Mongoose, Better Auth, Google OAuth, JWT, Role-Based Access Control',
  },
  {
    category: 'Payments & AI',
    items: 'Stripe Checkout & Webhooks, SSLCommerz, Google Gemini API, ImgBB',
  },
  {
    category: 'Tools & DevOps',
    items: 'Git, GitHub, Vercel, Render, Postman, NPM, VS Code, Figma',
  },
];

const SELECTED_PROJECTS = [
  {
    title: 'BecheDaw — Second-Hand Marketplace',
    period: 'Full-Stack',
    meta: 'Next.js, TypeScript, Express, MongoDB, Better Auth, Stripe, SSLCommerz, Google Gemini API',
    live: 'https://beche-daw.vercel.app',
    github: 'https://github.com/DevMohim/BecheDaw',
    bullets: [
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Role-based marketplace</strong>{' '}
        with buyer, seller, and admin dashboards, approval workflow, and saved-items wishlist.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Escrow-protected checkout</strong>{' '}
        with Stripe &amp; SSLCommerz, server-side verification, and post-delivery seller payouts.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">AI shopping assistant</strong>{' '}
        grounded in real listings (Google Gemini) plus MongoDB aggregation analytics.
      </>,
    ],
  },
  {
    title: 'PizzaHub — Food Ordering & Delivery Platform',
    period: 'Full-Stack',
    meta: 'Next.js, React, TypeScript, Express, MongoDB, Better Auth, Stripe, ImgBB',
    live: 'https://pizza-hub-black.vercel.app',
    github: 'https://github.com/DevMohim/PizzaHub',
    bullets: [
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Customer, vendor &amp; admin dashboards</strong>{' '}
        with JWT auth and server-side role and ownership checks on APIs.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Premium subscriptions</strong>{' '}
        via Stripe Checkout, activated only after a verified webhook, with server-enforced plan limits.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Menu search &amp; filters</strong>{' '}
        with price sorting using escaped regex queries; deployed on Vercel and Render.
      </>,
    ],
  },
  {
    title: 'GoGather — Social Events Platform',
    period: 'Full-Stack',
    meta: 'Next.js 16, React 19, Tailwind CSS v4, Express, MongoDB, Better Auth, Google OAuth, JWT',
    live: 'https://go-gather-devx.vercel.app',
    github: 'https://github.com/DevMohim/GoGather-Client',
    bullets: [
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">One-click event joining</strong>{' '}
        with live attendee lists, organizer profiles, and a host dashboard to manage events.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Email/password &amp; Google OAuth</strong>{' '}
        via Better Auth, JWT-protected routes, and date validation for past dates.
      </>,
      <>
        <strong className="font-semibold text-zinc-950 dark:text-white">Date-sorted discovery</strong>{' '}
        with event-type filters, dark and light themes, and a fully responsive layout.
      </>,
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

export default function FullResume() {
  const hasAutoPrinted = useRef(false);

  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  // Opened from the "Download Resume" button as /FullResume?print=1:
  // wait for fonts/layout, then open the print dialog (Save as PDF).
  useEffect(() => {
    if (hasAutoPrinted.current) return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('print') !== '1') return;

    hasAutoPrinted.current = true;
    const timer = window.setTimeout(() => {
      window.print();
      // Drop the flag from the URL so a refresh doesn't reopen the dialog.
      window.history.replaceState(null, '', window.location.pathname);
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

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

          <button
            type="button"
            onClick={handlePrint}
            title='Choose "Save as PDF" as the destination in the print dialog'
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] px-5 py-2 text-xs font-semibold text-white shadow-md shadow-indigo-950/40 transition-all hover:opacity-95"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Resume paper */}
      <article className="resume-doc relative mx-auto w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900/70 print:max-w-none print:overflow-visible print:rounded-none print:border-0 print:shadow-none">
        {/* Brand accent strip (screen only — backgrounds do not print) */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] print:hidden"
        />

        <div className="px-5 py-6 sm:px-8 sm:py-7 print:px-0 print:py-0">
          {/* ---------------- Header ---------------- */}
          <header className="resume-rule-strong mb-2 border-b-2 border-zinc-200 pb-2 dark:border-zinc-800">
            <p className="mb-1 inline-block border-l-2 border-[#6366F1] pl-2 text-[9.5px] font-bold uppercase tracking-[0.26em] text-indigo-600 dark:text-indigo-400 resume-accent">
              Curriculum Vitae
            </p>

            <h1 className="text-[1.5rem] font-bold leading-[1.05] tracking-tight text-zinc-950 dark:text-white sm:text-[1.9rem] print:text-[1.5rem]">
              Muhammad Mohiuddin Biswas
            </h1>

            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-800 dark:text-zinc-200">
              Full-Stack Developer · Next.js · React · Node.js
            </p>

            <p className="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400 resume-muted">
              Building secure, production-ready web applications with Next.js, TypeScript, Express, and MongoDB
            </p>

            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-medium text-zinc-600 dark:text-zinc-400 resume-muted">
              {CONTACT.map(({ icon: Icon, label, href }) => (
                <li key={label} className="flex items-center gap-1.5">
                  <Icon className="w-3 h-3 shrink-0 text-indigo-600 resume-accent dark:text-indigo-400" />
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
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
          <section className="resume-section mb-2">
            <SectionTitle>Professional Summary</SectionTitle>
            <p className="text-[11.5px] leading-[1.45] text-zinc-700 dark:text-zinc-300">
              Analytical Full-Stack Developer (B.Sc in Physics) building production web applications
              with Next.js, React, TypeScript, Node.js, and MongoDB — from role-based REST APIs and
              secure auth to Stripe/SSLCommerz payments and AI features. Shipped three live
              full-stack products: BecheDaw, PizzaHub, and GoGather.
            </p>
          </section>

          {/* ---------------- Skills ---------------- */}
          <section className="resume-section mb-2">
            <SectionTitle>Technical Skills</SectionTitle>
            <dl>
              {SKILLS.map(({ category, items }, index) => (
                <div
                  key={category}
                  className={`grid gap-1 py-0.5 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-4 ${
                    index === 0
                      ? ""
                      : "border-t border-zinc-200 dark:border-zinc-800 resume-rule"
                  }`}
                >
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-950 dark:text-white">
                    {category}
                  </dt>
                  <dd className="text-[11px] leading-[1.4] text-zinc-700 dark:text-zinc-300">
                    {items}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* ---------------- Selected Projects ---------------- */}
          <section className="resume-section mb-2">
            <SectionTitle>Selected Projects</SectionTitle>

            <div className="space-y-2">
              {SELECTED_PROJECTS.map((project) => (
                <Entry
                  key={project.title}
                  title={project.title}
                  meta={project.meta}
                  period={project.period}
                >
                  <Bullets items={project.bullets} />
                  <ProjectLinks live={project.live} github={project.github} />
                </Entry>
              ))}
            </div>
          </section>

          {/* ---------------- Experience ---------------- */}
          <section className="resume-section mb-2">
            <SectionTitle>Experience</SectionTitle>

            <div className="space-y-2">
              <Entry
                title="Independent Full-Stack Developer"
                meta="Self-Directed Project Engineering"
                period="2023 – Present"
              >
                <Bullets
                  items={[
                    <>
                      Designed, built, and deployed three production web applications (BecheDaw,
                      PizzaHub, GoGather) end to end.
                    </>,
                    <>
                      Secure REST APIs with role-based guards, ownership checks, and
                      Stripe/SSLCommerz payment verification.
                    </>,
                    <>
                      Responsive, themed UIs with Next.js App Router, React 19, TypeScript, Tailwind
                      CSS v4, and shadcn/ui; deployed on Vercel and Render.
                    </>,
                  ]}
                />
              </Entry>

              <Entry
                title="Visual Design & Branding"
                meta="UI/UX & Creative Assets"
                period="2023 – Present"
              >
                <p className="text-[11.5px] leading-[1.42] text-zinc-700 dark:text-zinc-300">
                  Brand identities, vector logos, UI layouts, and design systems in Figma with
                  dark-mode aesthetics.
                </p>
              </Entry>
            </div>
          </section>

          {/* ---------------- Education ---------------- */}
          <section className="resume-section mb-2">
            <SectionTitle>Education</SectionTitle>

            <Entry
              title="B.Sc in Physics"
              meta="National University"
              period="Graduated 2023"
            >
              <p className="text-[11.5px] leading-[1.42] text-zinc-700 dark:text-zinc-300">
                Analytical thinking, mathematical modelling, and first-principles reasoning applied to software design.
              </p>
            </Entry>
          </section>

          {/* ---------------- Languages ---------------- */}
          <section className="resume-section">
            <SectionTitle>Languages</SectionTitle>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[11.5px] text-zinc-700 dark:text-zinc-300">
              <li>
                <strong className="font-semibold text-zinc-950 dark:text-white">Bengali</strong>
                <span className="text-zinc-500 dark:text-zinc-400 resume-muted"> — Native</span>
              </li>
              <li>
                <strong className="font-semibold text-zinc-950 dark:text-white">English</strong>
                <span className="text-zinc-500 dark:text-zinc-400 resume-muted"> — Professional working proficiency</span>
              </li>
            </ul>
          </section>
        </div>
      </article>
    </div>
  );
}
