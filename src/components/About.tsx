'use client';

import React from 'react';

interface HighlightCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  tag: string;
}

const HIGHLIGHTS: HighlightCard[] = [
  {
    title: 'Full-Stack Mindset',
    tag: 'Architecture',
    description:
      'Architecting end-to-end web applications with clean, modular code—from reusable UI components to secure OAuth/Better Auth workflows and resilient RESTful APIs.',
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
          d="M6.429 9.75L2.25 12l4.179 2.25m0-4.5l5.571 3 5.571-3m-11.142 0L2.25 7.5 12 2.25l9.75 5.25-4.179 2.25m0 0L21.75 12l-4.179 2.25m0 0l4.179 2.25L12 21.75 2.25 16.5l4.179-2.25m11.142 0l-5.571 3-5.571-3"
        />
      </svg>
    ),
  },
  {
    title: 'UI/UX Precision',
    tag: 'Craftsmanship',
    description:
      'Obsessed with pixel-perfection, fluid animations, and responsive layouts. Bridging graphic aesthetics with accessible semantic design for an effortless user experience.',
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
          d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.14 6.344a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42"
        />
      </svg>
    ),
  },
  {
    title: 'Logical Problem Solving',
    tag: 'Analytical',
    description:
      'Rooted in a rigorous Physics background, I approach software challenges from first principles—dissecting intricate logic, optimizing algorithms, and engineering robust solutions.',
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
          d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V5.25a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 5.25v13.5A2.25 2.25 0 006.75 21z"
        />
      </svg>
    ),
  },
  {
    title: 'Continuous Learning',
    tag: 'Growth',
    description:
      'Perpetually exploring cutting-edge modern tools, performance optimizations, and emerging patterns across the React, Next.js, and broader full-stack developer ecosystems.',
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
          d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"
        />
      </svg>
    ),
  },
];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-white dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-900/60"
    >
      {/* Ambient background glows */}
      <div
        className="absolute top-1/3 -left-48 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-0 w-80 h-80 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div data-anim="fade-down" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
            <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent">
              ABOUT ME
            </span>
          </div>

          <h2
            data-split
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-[#FAFAFA] tracking-tight leading-[1.2]"
          >
            Engineering Seamless Web Experiences with Logic &amp; Creativity
          </h2>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* Left Column: My Story & Mindset */}
          <div
            data-anim-stagger="fade-up"
            className="lg:col-span-6 flex flex-col space-y-5 text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed"
          >
            
            <p>
              My journey into software engineering originated in the study of{' '}
              <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">Physics (B.Sc)</span>.
              Analyzing fundamental physical phenomena instilled in me a deep mathematical rigor,
              an instinct to break down multifaceted systems into their core elements, and a first-principles
              approach to problem solving that translates directly into modern full-stack web engineering.
            </p>

            <p>
              Today, I build high-performance web applications using{' '}
              <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">React, Next.js, TypeScript, and Tailwind CSS</span>,
              paired with modern database solutions like{' '}
              <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">MongoDB</span> and secure authentication architectures
              including <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">Better Auth and OAuth</span>. I thrive on
              creating fast, resilient, and scalable digital solutions that handle complex asynchronous data seamlessly.
            </p>

            <p>
              Beyond technical functionality, I hold a deep commitment to{' '}
              <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">UI craftsmanship and user delight</span>.
              I believe great software lives at the intersection of logical engineering and thoughtful visual design—ensuring
              every layout is clean, every micro-interaction is purposeful, and accessibility is never an afterthought.
            </p>

            {/* Core Values / Competency Badges */}
            <div className="pt-4 flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
                <span className="text-[#6366F1]">✦</span> Physics-Driven Logic
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
                <span className="text-[#8B5CF6]">✦</span> Next.js &amp; Full-Stack Architecture
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 text-xs font-medium text-zinc-700 dark:text-zinc-300 shadow-sm">
                <span className="text-[#A855F7]">✦</span> Pixel-Perfect UI/UX
              </span>
            </div>

          </div>

          {/* Right Column: Key Highlights Grid (2x2 Cards) */}
          <div
            data-anim-stagger="fade-up"
            data-stagger="0.13"
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5"
          >
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                className="group relative p-6 rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-md hover:border-[#8B5CF6]/50 transition-[transform,border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-950/10 dark:hover:shadow-indigo-950/20 flex flex-col justify-between"
              >
                {/* Subtle card top glow on hover */}
                <div
                  className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />

                <div>
                  {/* Top Bar with Icon & Tag */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[#6366F1] flex items-center justify-center group-hover:scale-105 group-hover:bg-indigo-500/20 group-hover:border-purple-500/30 group-hover:text-[#8B5CF6] transition-all duration-300 shadow-inner">
                      {item.icon}
                    </div>
                    <span className="text-[11px] font-semibold tracking-wider uppercase text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-950/60 border border-zinc-300/60 dark:border-zinc-800/60">
                      {item.tag}
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-[#FAFAFA] mb-2 group-hover:text-[#8B5CF6] transition-colors duration-200">
                    {item.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom subtle indicator line */}
                <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800/40 flex items-center text-xs font-medium text-zinc-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  <span>Explore capability</span>
                  <svg
                    className="w-3.5 h-3.5 ml-1 transition-transform duration-200 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;