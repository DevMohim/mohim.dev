'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  Download,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Mail,
  MapPin,
  Globe,
  Printer,
  Sparkles,
} from 'lucide-react';

export default function FullResume() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#09090B] text-zinc-900 dark:text-zinc-100 py-12 px-4 sm:px-6 lg:px-8 selection:bg-[#6366F1]/30 selection:text-white transition-colors duration-300">
      {/* Navigation & Actions Bar */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer shadow-xs"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <a
            href="/resume.pdf"
            download="Muhammad_Mohiuddin_Biswas_Resume.pdf"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] text-xs font-semibold text-white hover:opacity-95 shadow-md shadow-indigo-950/40 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Main Resume Paper Card */}
      <div className="max-w-4xl mx-auto bg-white/90 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl p-8 sm:p-12 shadow-2xl backdrop-blur-md relative overflow-hidden print:bg-white print:text-black print:border-none print:p-0 print:shadow-none">
        {/* Subtle Ambient Radial Glow */}
        <div
          className="absolute -top-32 -right-32 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none print:hidden"
          aria-hidden="true"
        />

        {/* Resume Header */}
        <header className="border-b border-zinc-200 dark:border-zinc-800 pb-8 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400 mb-2">
                <Sparkles className="w-3 h-3 text-[#6366F1]" />
                Full-Stack Software Engineer
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-zinc-900 dark:text-[#FAFAFA] tracking-tight">
                Muhammad Mohiuddin Biswas
              </h1>
              <p className="text-base text-zinc-600 dark:text-zinc-400 mt-1">
                Specialized in Next.js, React 19, TypeScript, Node.js &amp;
                Modern UI/UX Architecture
              </p>
            </div>

            <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 sm:text-right font-medium">
              <div className="flex items-center gap-2 sm:justify-end">
                <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>Bangladesh</span>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <Mail className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>mohimuddin714@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 sm:justify-end">
                <Globe className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                <span>https://mohim-dev.vercel.app/</span>
              </div>
            </div>
          </div>
        </header>

        {/* Executive Summary */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#6366F1]" />
            Professional Summary
          </h2>
          <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
            Analytical and solutions-driven Full-Stack Developer with a rigorous
            scientific background (B.Sc in Physics, 2023). Combines mathematical
            problem-solving, structured logic, and modern software engineering
            to architect performant, scalable, and intuitive web applications
            using Next.js (App Router), React 19, TypeScript, Node.js, Better
            Auth, and Tailwind CSS.
          </p>
        </section>

        {/* Technical Skills Grid */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-4 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8B5CF6]" />
            Core Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <strong className="text-zinc-900 dark:text-zinc-200 block mb-1.5 text-sm">
                Frontend Engineering
              </strong>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                React 19, Next.js 16 (App Router, Server Actions, SSR/SSG),
                TypeScript, JavaScript (ES6+), Tailwind CSS v4, HTML5/CSS3,
                Responsive UI.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <strong className="text-zinc-900 dark:text-zinc-200 block mb-1.5 text-sm">
                Backend &amp; Database
              </strong>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Node.js, Express, Better Auth, OAuth, JWT, RESTful API Design,
                MongoDB, Mongoose, Route Protection &amp; Middleware.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <strong className="text-zinc-900 dark:text-zinc-200 block mb-1.5 text-sm">
                Visual Design &amp; UI/UX
              </strong>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Figma, Wireframing, Component Design Systems, Logo Design, Brand
                Identity, Vector Graphics, Micro-Interactions.
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/80">
              <strong className="text-zinc-900 dark:text-zinc-200 block mb-1.5 text-sm">
                DevOps &amp; Workflow
              </strong>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Git, GitHub, Vercel CI/CD, NPM, Postman, Turbopack, VS Code,
                Agile Pair Programming.
              </p>
            </div>
          </div>
        </section>

        {/* Experience & Engineering Projects */}
        <section className="mb-8">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#A855F7] mb-5 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-[#A855F7]" />
            Experience &amp; Skills Application
          </h2>

          <div className="space-y-6">
            <div className="border-l-2 border-indigo-500/40 pl-4 py-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  Full-Stack Web Development Projects
                </h3>
                <span className="text-xs font-mono text-zinc-500">
                  2023 – Present
                </span>
              </div>
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                Independent Project Engineering
              </p>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed mb-3">
                Architected and deployed full-stack web applications with modern
                tech stacks:
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>
                    <strong>Bangla-News-24:</strong> Next.js content publication
                    platform with category filtering, search, and dynamic
                    routing.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>
                    <strong>FitLog:</strong> Health and fitness activity tracker
                    with authenticated dashboards and visual metric charts.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>
                    <strong>Bazar-Dor:</strong> Daily market commodity price
                    aggregator with real-time tracking and database queries.
                  </span>
                </li>
              </ul>
            </div>

            <div className="border-l-2 border-purple-500/40 pl-4 py-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  Visual Design &amp; Brand Identity
                </h3>
                <span className="text-xs font-mono text-zinc-500">
                  2023 – Present
                </span>
              </div>
              <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-2">
                UI/UX &amp; Creative Assets
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A855F7] shrink-0 mt-0.5" />
                  <span>
                    Designed high-fidelity user interface wireframes and
                    interactive design systems in Figma.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A855F7] shrink-0 mt-0.5" />
                  <span>
                    Formulated cohesive branding guidelines, custom vector
                    logos, and modern dark-mode palettes.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Education & Continuous Learning */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-5 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            Education &amp; Learning
          </h2>

          <div className="space-y-6">
            <div className="border-l-2 border-indigo-500/40 pl-4 py-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  B.Sc in Physics
                </h3>
                <span className="text-xs font-mono text-zinc-500">
                  Graduated 2023
                </span>
              </div>
              <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                National University
              </p>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Highlights analytical thinking, mathematical problem-solving,
                and first-principles logic building. Specialized in quantitative
                modeling, systematic debugging of complex physical systems, and
                analytical research methodologies.
              </p>
            </div>

            <div className="border-l-2 border-purple-500/40 pl-4 py-0.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                  Full-Stack &amp; Modern Web Engineering
                </h3>
                <span className="text-xs font-mono text-zinc-500">
                  2023 – Present
                </span>
              </div>
              <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-2">
                Self-Directed &amp; Professional Mastery
              </p>
              <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                Intensive self-directed curriculum covering React, Next.js (App
                Router), Node.js, Better Auth, and modern Tailwind CSS.
                Successfully engineered and deployed full-scale web
                applications.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
