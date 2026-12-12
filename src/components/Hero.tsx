'use client';

import React, { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Image from 'next/image';
import heroImg from '@/assets/heroImage/devHeroImg.png';

const ROLES = [
  'Full-Stack Developer',
  'UI/UX Enthusiast',
  'Next.js & React Specialist',
];

const ROLE_TEXT =
  'bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent font-bold';

const REDUCE_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCE_MOTION_QUERY);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};
const getReducedMotion = () => window.matchMedia(REDUCE_MOTION_QUERY).matches;
const getReducedMotionOnServer = () => false;

/**
 * The typewriter publishes a state update every 40–85 ms. Keeping it in its
 * own component means only this text node re-renders — not the hero's
 * portrait, CTAs and social links. It also stops scheduling timers while the
 * hero is off-screen or the tab is in the background, so an idle tab (or a
 * visitor reading the contact section) costs nothing.
 */
const RoleTypewriter = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const textRef = useRef<HTMLSpanElement>(null);
  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getReducedMotionOnServer
  );

  useEffect(() => {
    let inView = true;
    const el = textRef.current;
    const observer = el
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          setIsPaused(document.hidden || !inView);
        })
      : null;
    if (el && observer) observer.observe(el);

    const onVisibilityChange = () => setIsPaused(document.hidden || !inView);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      observer?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  // Typewriter effect loop
  useEffect(() => {
    // Reduced motion: the static span below is shown instead, so stop typing.
    if (reduceMotion) return;

    if (isPaused) return;

    const currentRole = ROLES[roleIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      if (displayedText.length < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        }, 85);
      } else {
        // Hold full text
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timer = setTimeout(() => {
          setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        }, 40);
      } else {
        // Natural pause before next role
        timer = setTimeout(() => {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % ROLES.length);
        }, 400);
      }
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex, isPaused, reduceMotion]);

  return (
    <>
      <span ref={textRef} className={`${ROLE_TEXT} motion-reduce:hidden`}>
        {displayedText}
      </span>
      <span className={`${ROLE_TEXT} hidden motion-reduce:inline`}>{ROLES[0]}</span>
    </>
  );
};

const HeroSection = () => {
  // Smooth scroll handler for "View Projects"
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      const navOffset = 80;
      const elementPosition = projectsSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', '#projects');
    } else {
      window.location.hash = '#projects';
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-8 md:py-12 lg:py-16 overflow-hidden bg-zinc-50 dark:bg-zinc-950 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-indigo-100/60 via-zinc-50 to-zinc-50 dark:from-indigo-950/30 dark:via-zinc-950 dark:to-zinc-950"
    >
      {/* Ambient background glowing orbs */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 w-155 h-100 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.16),rgba(168,85,247,0.10)_45%,transparent_72%)] dark:bg-[radial-gradient(ellipse_at_center,rgba(79,70,229,0.2),rgba(147,51,234,0.13)_45%,transparent_72%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-5 w-72 h-72 bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(126,34,206,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Pill Badge */}
            <div data-anim="fade-down" className="self-start inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm mb-4 transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Freelance &amp; Full-Time Roles</span>
            </div>

            {/* Main Name */}
            <h1
              data-split
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-zinc-900 dark:text-[#FAFAFA] leading-[1.15] mb-3"
            >
              Muhammad Mohiuddin Biswas
            </h1>

            {/* Animated Role Text with Typewriter Effect */}
            <div data-anim="fade-up" className="text-xl sm:text-2xl lg:text-3xl font-medium text-zinc-700 dark:text-zinc-300 mb-4 flex items-center flex-wrap gap-2 min-h-10">
              <span className="text-zinc-500 dark:text-zinc-400">I am a</span>
              <RoleTypewriter />
              <span
                className="inline-block w-0.75 h-6 sm:h-8 bg-[#6366F1] animate-pulse ml-0.5 rounded-sm"
                aria-hidden="true"
              />
            </div>

            {/* Headline / Brief Intro */}
            <p data-anim="fade-up" className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl leading-relaxed mb-6">
              Crafting high-performance, pixel-perfect web applications with
              modern technologies like React, Next.js, and Tailwind CSS.
              Bridging the gap between design aesthetic and robust full-stack
              functionality.
            </p>

            {/* CTA Buttons */}
            <div data-anim-stagger="fade-up" className="flex flex-wrap items-center gap-4 mb-6">
              {/* Primary Button */}
              <a
                href="/resume.pdf"
                download="Muhammad_Mohiuddin_Biswas_Resume.pdf"
                className="inline-flex items-center justify-center gap-2 bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] text-white font-medium rounded-full px-6 py-3.5 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] active:scale-95 transition-all duration-300 group cursor-pointer"
              >
                <span>Download Resume</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a.75.75 0 01.75.75v8.19l2.72-2.72a.75.75 0 111.06 1.06l-4 4a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l2.72 2.72V3.75A.75.75 0 0110 3zM3.75 14.5a.75.75 0 01.75.75v1.5c0 .138.112.25.25.25h10.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 0115.25 18.5H4.75A1.75 1.75 0 013 16.75v-1.5a.75.75 0 01.75-.75z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>

              {/* Secondary Button */}
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="inline-flex items-center justify-center gap-2 border border-zinc-300 dark:border-zinc-700 bg-white/80 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 text-zinc-800 dark:text-[#FAFAFA] font-medium rounded-full px-6 py-3.5 active:scale-95 transition-all duration-300 group cursor-pointer shadow-sm"
              >
                <span>View Projects</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
            </div>

            {/* Social Links */}
            <div data-anim-stagger="pop" className="flex items-center gap-3">
              <span className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mr-1">
                Connect:
              </span>

              {/* GitHub */}
              <a
                href="https://github.com/DevMohim"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-indigo-500/50 hover:text-[#6366F1] text-zinc-600 dark:text-zinc-400 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="GitHub Profile"
              >
                <svg
                  className="w-5 h-5"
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
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/mohiuddinn701/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-indigo-500/50 hover:text-[#6366F1] text-zinc-600 dark:text-zinc-400 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="LinkedIn Profile"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              {/* Email */}
              <a
                href="mailto:mohimuddin714@gmail.com"
                className="w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:border-indigo-500/50 hover:text-[#6366F1] text-zinc-600 dark:text-zinc-400 flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                aria-label="Send Email"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.75"
                  stroke="currentColor"
                  className="w-5 h-5"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Column: Profile Image Showcase */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div data-anim="zoom-in" className="relative group max-w-85 sm:max-w-97.5 w-full">
              {/* Glowing Aura Background */}
              <div
                className="absolute -inset-2 bg-linear-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] rounded-3xl blur-2xl opacity-30 dark:opacity-40 group-hover:opacity-60 dark:group-hover:opacity-70 transition-opacity duration-500"
                aria-hidden="true"
              />

              {/* Floating Container */}
              <div className="relative animate-float transition-transform duration-500 group-hover:scale-[1.02]">
                {/* Gradient Border Frame */}
                <div className="p-1 rounded-2xl bg-linear-to-b from-[#6366F1] via-[#8B5CF6]/50 to-transparent shadow-[0_0_50px_rgba(99,102,241,0.25)]">
                  <div className="relative rounded-2xl overflow-hidden aspect-4/5 bg-zinc-100 dark:bg-zinc-900">
                    <Image
                      src={heroImg}
                      alt="Muhammad Mohiuddin Biswas"
                      priority
                      placeholder="blur"
                      sizes="(max-width: 640px) 340px, 390px"
                      className="rounded-2xl object-cover object-center w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Floating Tech Badge (Bottom Left) */}
                <div data-anim="pop" className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 px-3.5 py-2 rounded-xl bg-white/95 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 backdrop-blur-md shadow-xl flex items-center gap-2 transition-transform duration-300 group-hover:translate-x-1">
                  <span className="text-base">⚡</span>
                  <span>Next.js &amp; React Specialist</span>
                </div>

                {/* Floating Tech Badge (Top Right) */}
                <div data-anim="pop" className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 px-3.5 py-1.5 rounded-xl bg-white/95 dark:bg-zinc-900/90 border border-indigo-500/40 text-xs font-semibold text-indigo-600 dark:text-indigo-300 backdrop-blur-md shadow-lg flex items-center gap-1.5 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-pulse" />
                  <span>Full-Stack</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;