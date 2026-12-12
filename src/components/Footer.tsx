'use client';

import React, { useRef } from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { useGsapAnimations } from '@/hooks/useGsapAnimations';

interface NavLink {
  name: string;
  href: string;
}

const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  // Scroll reveals for the footer blocks (works on every route).
  useGsapAnimations(footerRef);

  // Smooth scroll handler with offset for navigation links
  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const navOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', href);
    } else {
      window.location.hash = href;
    }
  };

  // Smooth scroll to top (#hero)
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
    window.history.pushState(null, '', '#hero');
  };

  return (
    <footer
      ref={footerRef}
      className="relative bg-zinc-50 dark:bg-[#09090B] border-t border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 overflow-hidden print:hidden"
    >
      {/* Ambient background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-24 bg-linear-to-r from-indigo-500/10 dark:from-indigo-600/5 via-purple-500/10 dark:via-purple-600/10 to-indigo-500/10 dark:to-indigo-600/5 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Top Row (Flex Container - Between Layout) */}
        <div
          data-anim="fade-up"
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-zinc-200 dark:border-zinc-800/80"
        >
          {/* Left Side: Brand Logo & Tagline */}
          <div className="max-w-md">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, "#hero")}
              className="group inline-flex items-center text-2xl font-bold font-mono tracking-tight mb-3 transition-transform duration-200 hover:scale-105"
              aria-label="Mohim - Portfolio Home"
            >
              <span className="text-zinc-400 dark:text-zinc-500 group-hover:text-[#6366F1] transition-colors">
                &lt;
              </span>
              <span className="bg-linear-to-r from-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
                Mohim
              </span>
              <span className="text-zinc-400 dark:text-zinc-500 group-hover:text-[#A855F7] transition-colors">
                /&gt;
              </span>
            </a>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Building modern, full-stack web applications with precision and
              passion.
            </p>
          </div>

          {/* Right Side: Social Media Quick Links */}
          <div className="flex items-center gap-3">
            {/* GitHub */}
            <a
              href="https://github.com/DevMohim"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
              aria-label="GitHub Profile"
            >
              <svg
                className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
              <span className="sr-only">GitHub</span>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mohiuddinn701/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
              aria-label="LinkedIn Profile"
            >
              <svg
                className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              <span className="sr-only">LinkedIn</span>
            </a>

            {/* Email */}
            <a
              href="mailto:mohimuddin714@gmail.com"
              className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-[#6366F1] transition-all duration-300 hover:border-[#6366F1]/60 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)] hover:-translate-y-0.5 shadow-2xs"
              aria-label="Email Me"
            >
              <Mail className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110" />
              <span className="sr-only">Email</span>
            </a>

            {/* Twitter / X */}
            <a
              href="https://x.com/mohimuddin007"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center w-10 h-10 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all duration-300 hover:border-[#8B5CF6]/60 hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] hover:-translate-y-0.5 shadow-2xs"
              aria-label="Twitter / X Profile"
            >
              <svg
                className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span className="sr-only">Twitter / X</span>
            </a>
          </div>
        </div>

        {/* Navigation Links Recap (Horizontal Minimal List) */}
        <div
          data-anim="fade-up"
          className="py-8 border-b border-zinc-200 dark:border-zinc-800/80 flex flex-wrap items-center justify-center md:justify-start gap-x-8 gap-y-3"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mr-2 hidden sm:inline">
            Quick Navigation:
          </span>
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#6366F1] transition-colors duration-200 py-1"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Bottom Row (Copyright & Credits + Back to Top) */}
        <div
          data-anim="fade-up"
          className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          {/* Copyright & Tech Stack Credits */}
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 text-center sm:text-left">
            &copy; 2026{" "}
            <span className="text-zinc-900 dark:text-[#FAFAFA] font-medium">
              Muhammad Mohiuddin Biswas
            </span>
            . Built with{" "}
            <span className="text-[#6366F1] font-medium hover:text-[#8B5CF6] transition-colors">
              Next.js
            </span>{" "}
            &amp;{" "}
            <span className="text-[#8B5CF6] font-medium hover:text-[#A855F7] transition-colors">
              Tailwind CSS
            </span>
            .
          </p>

          {/* Subtle "Back to Top" Button */}
          <button
            type="button"
            onClick={handleScrollToTop}
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700 text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.25)] cursor-pointer shadow-2xs"
            aria-label="Scroll back to top of the page"
          >
            <span>Back to Top</span>
            <div className="w-5 h-5 rounded-lg bg-zinc-100 dark:bg-zinc-800 group-hover:bg-indigo-600/20 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 flex items-center justify-center transition-colors">
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;