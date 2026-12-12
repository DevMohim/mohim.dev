'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { useGsapAnimations } from '@/hooks/useGsapAnimations';

interface NavItem {
  name: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Resume', href: '#resume' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { theme, toggleTheme, mounted } = useTheme();
  const headerRef = useRef<HTMLElement>(null);
  // The bar's content eases in on mount (fires immediately — it's sticky at the top).
  useGsapAnimations(headerRef);

  // Handle scroll effect for navbar background & active link detection
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      // Toggle sticky style on scroll (state only changes when it flips).
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));

      // Track active section based on scroll position. When the probe falls
      // outside every section (past the last one) the previous link stays
      // active, which is exactly what we want at the bottom of the page.
      const probe = window.scrollY + 120;
      let current = '';
      for (const item of NAV_ITEMS) {
        const section = document.getElementById(item.href.slice(1));
        if (!section) continue;
        if (probe >= section.offsetTop && probe < section.offsetTop + section.offsetHeight) {
          current = item.href.slice(1);
          break;
        }
      }
      if (current) setActiveSection((prev) => (prev === current ? prev : current));
    };

    // Scroll events fire far more often than frames; coalesce them into one
    // layout read per animation frame.
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update(); // Initial check

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Close mobile drawer on resize to larger screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  // Smooth scroll handler with offset for sticky navbar
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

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

      setActiveSection(targetId);
      window.history.pushState(null, '', href);
    } else {
      // Fallback if target element isn't found immediately
      window.location.hash = href;
    }
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-300 print:hidden ${
        isScrolled
          ? 'bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-zinc-800/60 shadow-lg shadow-black/5 dark:shadow-black/20'
          : 'bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md border-b border-zinc-200/50 dark:border-zinc-800/40'
      }`}
    >
      <div data-anim="fade-down" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Left Side: Brand / Logo */}
          <div className="flex-shrink-0">
            <a
              href="#hero"
              onClick={(e) => handleScrollTo(e, '#hero')}
              className="group inline-flex items-center text-xl md:text-2xl font-bold font-mono tracking-tight transition-transform duration-200 hover:scale-105"
              aria-label="Mohim - Portfolio Home"
            >
              <span className="text-zinc-500 dark:text-zinc-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">&lt;</span>
              <span className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
                Mohim
              </span>
              <span className="text-zinc-500 dark:text-zinc-400 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">/&gt;</span>
            </a>
          </div>

          {/* Center: Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center space-x-1 lg:space-x-2"
            aria-label="Main Navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.replace('#', '');
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScrollTo(e, item.href)}
                  className={`relative px-3 py-2 text-sm lg:text-base font-medium rounded-md transition-all duration-200 group ${
                    isActive
                      ? 'text-[#6366F1]'
                      : 'text-zinc-600 dark:text-zinc-300 hover:text-[#6366F1] dark:hover:text-[#6366F1]'
                  }`}
                >
                  <span>{item.name}</span>
                  {/* Subtle hover & active indicator bar */}
                  <span
                    className={`absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-gradient-to-r from-[#6366F1] to-[#A855F7] transition-all duration-300 ${
                      isActive
                        ? 'opacity-100 scale-x-100'
                        : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Side: Theme Toggle, Desktop CTA & Mobile Toggle */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-zinc-900/80 text-zinc-700 dark:text-zinc-300 hover:text-[#6366F1] dark:hover:text-[#8B5CF6] hover:border-indigo-500/40 hover:shadow-[0_0_15px_rgba(99,102,241,0.25)] transition-all cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-[#6366F1]/50"
              aria-label={mounted && theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              title={mounted && theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {mounted && theme === 'dark' ? (
                <Sun className="w-4.5 h-4.5 text-amber-400 transition-transform duration-300 hover:rotate-45" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-indigo-600 dark:text-indigo-400 transition-transform duration-300 hover:-rotate-12" />
              )}
            </button>

            {/* Desktop Resume CTA Button */}
            <a
              href="/resume.pdf"
              download="Muhammad_Mohiuddin_Biswas_Resume.pdf"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm lg:text-base font-medium text-white bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] hover:opacity-90 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)] active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <span>Download CV</span>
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

            {/* Mobile Hamburger / Close Button */}
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800/60 focus:outline-none focus:ring-2 focus:ring-[#6366F1] transition-colors cursor-pointer"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close main menu' : 'Open main menu'}
            >
              {isMobileMenuOpen ? (
                // Close icon (X)
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                // Hamburger icon
                <svg
                  className="w-6 h-6"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden transition-all duration-300 ease-in-out border-b border-zinc-200/80 dark:border-zinc-800/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl ${
          isMobileMenuOpen
            ? 'max-h-[460px] opacity-100 py-4 px-4'
            : 'max-h-0 opacity-0 overflow-hidden py-0 px-4'
        }`}
      >
        <div className="flex flex-col space-y-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive
                    ? 'text-[#6366F1] bg-indigo-500/10 border border-indigo-500/20'
                    : 'text-zinc-700 dark:text-zinc-200 hover:text-[#6366F1] hover:bg-zinc-100 dark:hover:bg-zinc-900/60'
                }`}
              >
                <span>{item.name}</span>
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#6366F1] shadow-[0_0_8px_#6366F1]" />
                )}
              </a>
            );
          })}

          {/* Mobile Theme Toggle Item */}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900/60 transition-colors w-full cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              {mounted && theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              )}
              <span>Appearance</span>
            </span>
            <span className="text-xs uppercase font-semibold tracking-wider text-zinc-400">
              {mounted && theme === 'dark' ? 'Dark' : 'Light'}
            </span>
          </button>

          {/* Mobile Download CV CTA */}
          <div className="pt-3 pb-1">
            <a
              href="/resume.pdf"
              download="Muhammad_Mohiuddin_Biswas_Resume.pdf"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-full text-base font-medium text-white bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] hover:opacity-90 active:scale-98 shadow-md shadow-indigo-950/50 transition-all duration-200"
            >
              <span>Download CV</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a.75.75 0 01.75.75v8.19l2.72-2.72a.75.75 0 111.06 1.06l-4 4a.75.75 0 01-1.06 0l-4-4a.75.75 0 111.06-1.06l2.72 2.72V3.75A.75.75 0 0110 3zM3.75 14.5a.75.75 0 01.75.75v1.5c0 .138.112.25.25.25h10.5a.25.25 0 00.25-.25v-1.5a.75.75 0 011.5 0v1.5A1.75 1.75 0 0115.25 18.5H4.75A1.75 1.75 0 013 16.75v-1.5a.75.75 0 01.75-.75z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;