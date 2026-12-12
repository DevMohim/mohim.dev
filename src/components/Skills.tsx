'use client';

import React from 'react';

interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface SkillCategory {
  title: string;
  badge: string;
  description: string;
  icon: React.ReactNode;
  skills: Skill[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Frontend Ecosystem',
    badge: 'Client-Side Engineering',
    description:
      'Crafting fluid, responsive, and accessible user interfaces with modern React paradigms and utility-first CSS.',
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.75"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0H3"
        />
      </svg>
    ),
    skills: [
      {
        name: 'HTML5',
        icon: (
          <svg className="w-4 h-4 text-orange-500 fill-current" viewBox="0 0 24 24">
            <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.6 5.6H5.4l.4 4.5h12.6l-.4 4.5-6 1.8-6-1.8-.2-2.3H3.6l.4 4.5 8 2.4 8-2.4 1.1-13.4z" />
          </svg>
        ),
      },
      {
        name: 'CSS3',
        icon: (
          <svg className="w-4 h-4 text-blue-500 fill-current" viewBox="0 0 24 24">
            <path d="M1.5 0h21l-1.9 21.2L12 24l-8.6-2.8L1.5 0zm17.6 5.6H5.4l.4 4.5h12.6l-.4 4.5-6 1.8-6-1.8-.2-2.3H3.6l.4 4.5 8 2.4 8-2.4 1.1-13.4z" />
          </svg>
        ),
      },
      {
        name: 'JavaScript (ES6+)',
        icon: (
          <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24">
            <path d="M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.585-1.47-.855-2.475-.855-1.485 0-2.61.57-3.135 1.5-.54 1.02-.375 2.37.45 3.09 1.11.96 2.49 1.17 3.39 1.635.48.24.705.495.63.945-.105.585-.69.84-1.395.78-.72-.06-1.2-.42-1.635-1.065l-1.785 1.11c.255.495.585.87 1.005 1.155 1.065.72 2.52.855 3.795.51 1.23-.33 2.055-1.155 2.19-2.43zm-8.835-7.44h-2.19v6.525c0 .945-.075 1.575-.54 1.95-.45.36-1.095.39-1.89.285-.24-.03-.495-.105-.72-.225l-.45 1.725c.345.165.75.285 1.2.36 1.515.255 2.82-.09 3.63-.945.75-.795.96-1.92.96-3.48V10.836z" />
          </svg>
        ),
      },
      {
        name: 'React.js',
        icon: (
          <svg className="w-4 h-4 text-cyan-400 fill-current" viewBox="0 0 24 24">
            <path d="M12 9c1.657 0 3 1.343 3 3s-1.343 3-3 3-3-1.343-3-3 1.343-3 3-3zm0-7c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 1.5C7.306 3.5 3.5 7.306 3.5 12s3.806 8.5 8.5 8.5 8.5-3.806 8.5-8.5-3.806-8.5-8.5-8.5z" />
          </svg>
        ),
      },
      {
        name: 'Next.js (App Router)',
        icon: (
          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
            <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.82 17.65L9.61 7.2h2.24l6.09 8.28-.42.42-1.7 1.75zM8.15 7.2v9.6H6.38V7.2h1.77z" />
          </svg>
        ),
      },
      {
        name: 'Tailwind CSS',
        icon: (
          <svg className="w-4 h-4 text-teal-400 fill-current" viewBox="0 0 24 24">
            <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.335 6.182 14.974 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Backend & Authentication',
    badge: 'Server-Side & Security',
    description:
      'Designing robust server architectures, secure role-based authentication pipelines, and data-driven RESTful APIs.',
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.75"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.75 5.1a4.5 4.5 0 013.6-1.85h5.3a4.5 4.5 0 013.6 1.85l2.15 3.45a4.5 4.5 0 01.9 2.7"
        />
      </svg>
    ),
    skills: [
      {
        name: 'Node.js',
        icon: (
          <svg className="w-4 h-4 text-emerald-500 fill-current" viewBox="0 0 24 24">
            <path d="M12 2l10 5.8v11.6L12 22 2 16.4V7.8L12 2zm0 2.3L4 8.7v8.6l8 4.4 8-4.4V8.7l-8-4.4z" />
          </svg>
        ),
      },
      {
        name: 'Express.js',
        icon: (
          <svg className="w-4 h-4 text-zinc-300 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        ),
      },
      {
        name: 'Better Auth',
        icon: (
          <svg className="w-4 h-4 text-indigo-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
          </svg>
        ),
      },
      {
        name: 'MongoDB',
        icon: (
          <svg className="w-4 h-4 text-green-500 fill-current" viewBox="0 0 24 24">
            <path d="M12 0C11.5 3 7 7.5 7 12.5c0 4.1 3 6.9 5 8.5 2-1.6 5-4.4 5-8.5C17 7.5 12.5 3 12 0zm0 18.5c-1.1 0-2-.9-2-2 0-1.4 1.5-3.3 2-3.8.5.5 2 2.4 2 3.8 0 1.1-.9 2-2 2z" />
          </svg>
        ),
      },
      {
        name: 'REST APIs',
        icon: (
          <svg className="w-4 h-4 text-purple-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
          </svg>
        ),
      },
      {
        name: 'JSON',
        icon: (
          <svg className="w-4 h-4 text-amber-400 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Development Tools & Workflow',
    badge: 'Productivity & DevOps',
    description:
      'Leveraging industry-standard version control, CI/CD deployment pipelines, and modern design environments.',
    icon: (
      <svg
        className="w-6 h-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.75"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M11.42 15.17L17.25 21A2.67 2.67 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.07a4.5 4.5 0 004.486-6.32l-3.232 3.232a.75.75 0 01-1.06 0l-1.061-1.06a.75.75 0 010-1.061l3.232-3.232a4.5 4.5 0 00-6.32 4.486c.118.58.094 1.193-.07 1.743"
        />
      </svg>
    ),
    skills: [
      {
        name: 'Git',
        icon: (
          <svg className="w-4 h-4 text-orange-400 fill-current" viewBox="0 0 24 24">
            <path d="M23.546 10.93L13.067.452a1.505 1.505 0 0 0-2.128 0L8.85 2.543l3.26 3.26a2.235 2.235 0 0 1 2.825 2.826l3.14 3.14a2.235 2.235 0 1 1-1.062 1.061l-3.032-3.032v4.86a2.235 2.235 0 1 1-1.5 0V9.673a2.235 2.235 0 0 1-1.196-2.946L5.992 3.434.453 8.972a1.505 1.505 0 0 0 0 2.128l10.48 10.478a1.505 1.505 0 0 0 2.127 0l10.48-10.48a1.505 1.505 0 0 0 .006-2.168z" />
          </svg>
        ),
      },
      {
        name: 'GitHub',
        icon: (
          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
        ),
      },
      {
        name: 'VS Code',
        icon: (
          <svg className="w-4 h-4 text-sky-400 fill-current" viewBox="0 0 24 24">
            <path d="M17.44 0L4.57 11.96 0 8.44V15.5l4.56-3.48L17.44 24 24 20.8V3.2L17.44 0zm-2.18 12.02L5.8 4.2l2.36-1.82 9.38 7.31v4.66l-2.28-2.33zm0 0l2.28-2.33v4.66L8.16 21.62 5.8 19.8l9.46-7.78z" />
          </svg>
        ),
      },
      {
        name: 'Vite',
        icon: (
          <svg className="w-4 h-4 text-purple-400 fill-current" viewBox="0 0 24 24">
            <path d="M24 3.76L12.52 23.47a.9.9 0 0 1-1.57-.03L.02 3.77a.9.9 0 0 1 .9-1.34l10.9 1.48 11.27-1.49a.9.9 0 0 1 .91 1.34zm-11.4 7.64l4.28-7.51-5.75.76-2.14 7.74 3.61-.99zm-2.07 1.83l-1.92 6.84 4.54-7.85-2.62 1.01z" />
          </svg>
        ),
      },
      {
        name: 'Figma',
        icon: (
          <svg className="w-4 h-4 text-rose-400 fill-current" viewBox="0 0 24 24">
            <path d="M12 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm0-12H6a6 6 0 0 0 0 12h6V0zm0 12H6a6 6 0 1 0 6 6v-6zm6-6a6 6 0 1 0-6 6h6V6zm0 6a3 3 0 1 0-3-3v6h3z" />
          </svg>
        ),
      },
      {
        name: 'Vercel',
        icon: (
          <svg className="w-4 h-4 text-white fill-current" viewBox="0 0 24 24">
            <path d="M12 1L24 22H0L12 1z" />
          </svg>
        ),
      },
      {
        name: 'Netlify',
        icon: (
          <svg className="w-4 h-4 text-cyan-400 fill-current" viewBox="0 0 24 24">
            <path d="M6.3 3.4L0 9.7l6.3 6.3 4.2-4.2V5.5L6.3 3.4zm11.4 0l-4.2 2.1v6.3l4.2 4.2L24 9.7l-6.3-6.3zM12 0l-2.8 2.8 2.8 2.8 2.8-2.8L12 0zm0 18.4l-2.8 2.8L12 24l2.8-2.8-2.8-2.8zm-4.2-4.2l-2.1 4.2 2.1 2.1 4.2-4.2-4.2-2.1zm8.4 0l-4.2 2.1 4.2 4.2 2.1-2.1-2.1-4.2z" />
          </svg>
        ),
      },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative py-20 lg:py-28 bg-zinc-50/70 dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-900/60"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-5 left-10 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div data-anim="fade-down" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
            <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent">
              MY TECH STACK
            </span>
          </div>

          <h2
            data-split
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-[#FAFAFA] tracking-tight leading-[1.2] mb-4"
          >
            Technologies &amp; Tools I Work With
          </h2>

          <p data-anim="fade-up" className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A curated list of technologies I use to build scalable, high-performance web applications and sleek user interfaces.
          </p>
        </div>

        {/* 3-Column Categorized Cards Grid */}
        <div
          data-anim-stagger="fade-up"
          data-stagger="0.15"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="group relative rounded-2xl bg-white/80 dark:bg-zinc-900/40 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-[transform,border-color,box-shadow,background-color] duration-500 hover:-translate-y-2 hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.12)]"
            >
              {/* Top border glowing gradient beam on hover */}
              <div
                className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />

              {/* Radial gradient glow spotlight on card hover */}
              <div
                className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#6366F1]/15 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative z-10">
                {/* Category Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[#6366F1] flex items-center justify-center group-hover:scale-105 group-hover:bg-indigo-500/20 group-hover:border-purple-500/30 group-hover:text-[#8B5CF6] transition-all duration-300 shadow-inner">
                    {category.icon}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 px-2.5 py-1 rounded-md bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-zinc-800/60">
                    {category.badge}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 dark:text-[#FAFAFA] mb-2 group-hover:text-[#8B5CF6] transition-colors duration-200">
                  {category.title}
                </h3>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Skill Pills Grid */}
                <div
                  data-anim-stagger="pop"
                  data-stagger="0.045"
                  className="flex flex-wrap gap-2.5"
                >
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-100/80 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/50 text-zinc-700 dark:text-zinc-200 text-xs sm:text-sm font-medium hover:bg-white dark:hover:bg-zinc-800 hover:border-[#8B5CF6] hover:text-[#6366F1] dark:hover:text-white transition-all duration-300 hover:scale-[1.03] cursor-default shadow-xs"
                    >
                      <span className="flex-shrink-0 flex items-center justify-center">
                        {skill.icon}
                      </span>
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Subtle Tag / Count */}
              <div className="relative z-10 mt-6 pt-4 border-t border-zinc-200/70 dark:border-zinc-800/50 flex items-center justify-between text-xs font-medium text-zinc-500 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-colors">
                <span>{category.skills.length} Technologies</span>
                <span className="flex items-center text-[#6366F1] group-hover:text-[#8B5CF6] transition-colors">
                  Production ready
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;