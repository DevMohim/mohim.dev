'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ScrollTrigger } from '@/lib/gsap';
import {
  GraduationCap,
  Briefcase,
  Atom,
  Code2,
  Layers,
  Palette,
  Sparkles,
  Download,
  CheckCircle2,
  Calendar,
  FileDown,
  Check,
  ChevronDown,
  ExternalLink,
  Award,
  Zap,
} from 'lucide-react';

export interface TimelineItem {
  id: string;
  category: 'education' | 'experience';
  period: string;
  yearBadge: string;
  title: string;
  organization: string;
  typeBadge: string;
  description: string;
  highlights: string[];
  skills: string[];
  icon: React.ElementType;
  accentColor: string;
  glowColor: string;
}

const EDUCATION_ITEMS: TimelineItem[] = [
  {
    id: 'bsc-physics',
    category: 'education',
    period: '2019 – 2023',
    yearBadge: 'Graduated 2023',
    title: 'B.Sc in Physics',
    organization: 'National University',
    typeBadge: 'Degree',
    description:
      'Cultivated a rigorous foundation in analytical thinking, mathematical problem-solving, and first-principles logic building. Specialized in quantitative analysis, modeling complex physical systems, and systematic deduction—principles directly applied to designing robust full-stack software architectures.',
    highlights: [
      'Trained in rigorous analytical thinking, systematic reasoning, and complex logic formulation',
      'Applied quantitative mathematical modeling and first-principles problem breakdown',
      'Leveraged scientific inquiry methodologies to solve intricate algorithmic challenges',
    ],
    skills: [
      'Analytical Thinking',
      'Problem Solving',
      'Mathematical Logic',
      'Scientific Method',
      'System Modeling',
    ],
    icon: Atom,
    accentColor: '#6366F1',
    glowColor: 'rgba(99, 102, 241, 0.25)',
  },
  {
    id: 'fullstack-engineering',
    category: 'education',
    period: '2023 – Present',
    yearBadge: 'Continuous Learning',
    title: 'Full-Stack & Modern Web Engineering',
    organization: 'Self-Directed & Professional Mastery',
    typeBadge: 'Specialization',
    description:
      'Dedicated intensive self-directed learning and practical engineering covering the modern JavaScript and TypeScript ecosystem: React 19, Next.js (App Router), Node.js, Better Auth, and Tailwind CSS. Built full-scale production-ready applications with resilient architectures.',
    highlights: [
      'Mastered Next.js App Router, Server Actions, Server Components, and SSR optimizations',
      'Engineered secure authentication, OAuth, and session management using Better Auth',
      'Created modular, accessible, and performant user interfaces with Tailwind CSS and TypeScript',
    ],
    skills: [
      'React 19',
      'Next.js (App Router)',
      'TypeScript',
      'Node.js',
      'Better Auth',
      'Tailwind CSS',
      'MongoDB',
    ],
    icon: Code2,
    accentColor: '#8B5CF6',
    glowColor: 'rgba(139, 92, 246, 0.25)',
  },
];

const EXPERIENCE_ITEMS: TimelineItem[] = [
  {
    id: 'fullstack-projects',
    category: 'experience',
    period: '2023 – Present',
    yearBadge: 'Active Practice',
    title: 'Full-Stack Web Development Projects',
    organization: 'Independent Project Engineering',
    typeBadge: 'Engineering',
    description:
      'Designed and implemented three end-to-end full-stack web applications with Next.js, Tailwind CSS, TypeScript, and modern authentication: BecheDaw, PizzaHub, and GoGather. Engineered robust RESTful APIs, optimized database operations, role-based route protection, and delivered responsive, high-performance user experiences.',
    highlights: [
      'BecheDaw: second-hand marketplace with buyer, seller, and admin dashboards, escrow-protected Stripe & SSLCommerz checkout, and an AI shopping assistant grounded in real listings',
      'PizzaHub: role-based pizza ordering and delivery platform with vendor, admin, and customer dashboards, Stripe webhook-verified Premium subscriptions, and advanced menu search & filters',
      'GoGather: social events platform with one-click joining, live attendee lists, a host dashboard, and Google OAuth authentication via Better Auth',
      'Constructed secured RESTful endpoints, MongoDB schemas, and role-based route guards',
      'Implemented fluid responsive layouts with sub-second page performance deployed on Vercel',
    ],
    skills: [
      'Full-Stack Dev',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'MongoDB',
      'Express',
      'Better Auth',
      'Stripe',
      'REST APIs',
      'Vercel',
    ],
    icon: Layers,
    accentColor: '#6366F1',
    glowColor: 'rgba(99, 102, 241, 0.25)',
  },
  {
    id: 'visual-design-branding',
    category: 'experience',
    period: '2023 – Present',
    yearBadge: 'UI & Creative',
    title: 'Visual Design & Branding',
    organization: 'UI/UX & Creative Assets',
    typeBadge: 'Design',
    description:
      'Spearheaded logo design, UI layout development, and cohesive branding assets for modern web experiences. Created high-fidelity design systems, intuitive component wireframes, and polished micro-interactions in dark aesthetic themes.',
    highlights: [
      'Crafted full brand identity systems, custom vector logos, and visual design guidelines',
      'Engineered user-centric UI component hierarchies and interactive prototypes in Figma',
      'Formulated bespoke dark-mode aesthetics with harmonious indigo and violet gradients',
    ],
    skills: [
      'Figma',
      'Logo Design',
      'UI Layout Development',
      'Brand Identity',
      'Design Systems',
      'Micro-Interactions',
    ],
    icon: Palette,
    accentColor: '#A855F7',
    glowColor: 'rgba(168, 85, 247, 0.25)',
  },
];

// Single Timeline Card Component
interface TimelineCardProps {
  item: TimelineItem;
  isExpanded: boolean;
  onToggleExpand: (id: string) => void;
  selectedSkill: string | null;
  onSkillSelect: (skill: string) => void;
}

const TimelineCard: React.FC<TimelineCardProps> = ({
  item,
  isExpanded,
  onToggleExpand,
  selectedSkill,
  onSkillSelect,
}) => {
  const IconComponent = item.icon;
  const isHighlighted = selectedSkill ? item.skills.includes(selectedSkill) : false;

  return (
    <div
      className={`group relative rounded-2xl bg-white/90 dark:bg-zinc-900/50 border backdrop-blur-md p-6 sm:p-7 transition-[transform,box-shadow,border-color,background-color] duration-300 hover:-translate-y-1 hover:shadow-xl ${
        isHighlighted
          ? 'border-[#8B5CF6] shadow-[0_0_25px_rgba(139,92,246,0.25)] ring-1 ring-[#8B5CF6]/50'
          : 'border-zinc-200/80 dark:border-zinc-800/80 hover:border-[#8B5CF6]/60 dark:hover:shadow-indigo-950/30'
      }`}
    >
      {/* Node Dot on Timeline */}
      <div
        className="absolute -left-[31px] sm:-left-[39px] top-6 w-4 h-4 rounded-full bg-white dark:bg-zinc-950 border-2 border-[#6366F1] group-hover:border-[#A855F7] group-hover:scale-125 transition-all duration-300 shadow-[0_0_10px_rgba(99,102,241,0.5)] z-10 flex items-center justify-center"
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] group-hover:bg-[#A855F7] transition-colors" />
      </div>

      {/* Top Border Glow Accent on Hover */}
      <div
        className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-hidden="true"
      />

      {/* Header Info: Badges & Year */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-3.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[#6366F1]">
            <Calendar className="w-3.5 h-3.5" />
            {item.yearBadge}
          </span>
          <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800">
            {item.typeBadge}
          </span>
        </div>

        <span className="text-xs text-zinc-500 font-mono">{item.period}</span>
      </div>

      {/* Title & Icon */}
      <div className="flex items-start gap-3.5 mb-2">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 border transition-transform duration-300 group-hover:scale-110"
          style={{
            backgroundColor: `${item.accentColor}15`,
            borderColor: `${item.accentColor}35`,
            color: item.accentColor,
          }}
        >
          <IconComponent className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-[#FAFAFA] group-hover:text-indigo-600 dark:group-hover:text-white transition-colors duration-200">
            {item.title}
          </h4>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400/90 flex items-center gap-1.5 mt-0.5">
            <Award className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
            {item.organization}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mt-3 mb-4">
        {item.description}
      </p>

      {/* Interactive Expandable Highlights */}
      <div className="mb-4">
        <button
          type="button"
          onClick={() => onToggleExpand(item.id)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-indigo-500 rounded py-1"
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? 'Hide Key Highlights' : 'View Key Highlights'}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>

        {isExpanded && (
          <div className="mt-2.5 pt-2.5 border-t border-zinc-800/60 space-y-2 animate-in fade-in duration-200">
            {item.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#8B5CF6] flex-shrink-0 mt-0.5" />
                <span className="leading-snug">{highlight}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Skills Pills */}
      <div className="pt-3 border-t border-zinc-800/60 flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 mr-1 flex items-center gap-1">
          <Zap className="w-3 h-3 text-[#6366F1]" />
          Skills:
        </span>
        {item.skills.map((skill) => {
          const isSelected = selectedSkill === skill;
          return (
            <button
              key={skill}
              type="button"
              onClick={() => onSkillSelect(skill)}
              className={`text-[11px] font-medium px-2.5 py-0.5 rounded-md transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] text-white shadow-[0_0_10px_rgba(139,92,246,0.4)] border border-transparent'
                  : 'bg-zinc-800/60 hover:bg-zinc-700/60 text-zinc-300 border border-zinc-700/40 hover:border-zinc-600'
              }`}
            >
              {skill}
            </button>
          );
        })}
      </div>
    </div>
  );
};

const ResumeSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'education' | 'experience'>('all');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({
    'bsc-physics': true,
    'fullstack-engineering': true,
    'fullstack-projects': true,
    'visual-design-branding': true,
  });
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [downloadState, setDownloadState] = useState<'idle' | 'downloading' | 'completed'>('idle');

  const toggleExpand = (id: string) => {
    setExpandedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSkillSelect = (skill: string) => {
    setSelectedSkill((prev) => (prev === skill ? null : skill));
  };

  const handleDownloadClick = () => {
    setDownloadState('downloading');
    setTimeout(() => {
      setDownloadState('completed');
      setTimeout(() => {
        setDownloadState('idle');
      }, 3000);
    }, 800);
  };

  // Filtering and expanding cards move everything below them, so the GSAP
  // ScrollTrigger positions have to be recalculated.
  useEffect(() => {
    ScrollTrigger.refresh();
  }, [activeFilter, expandedCards]);

  return (
    <section
      id="resume"
      className="relative py-20 lg:py-28 bg-zinc-50/70 dark:bg-[#09090B] overflow-hidden border-b border-zinc-200/80 dark:border-zinc-900/80"
    >
      {/* Background Ambient Glows */}
      <div
        className="absolute top-1/4 -left-48 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-1/4 -right-48 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Badge: MY JOURNEY */}
          <div data-anim="fade-down" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold tracking-wider uppercase mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#6366F1]" />
            <span className="bg-gradient-to-r from-[#6366F1] to-[#A855F7] bg-clip-text text-transparent">
              MY JOURNEY
            </span>
          </div>

          {/* Title: Education & Experience */}
          <h2
            data-split
            className="text-3xl md:text-5xl font-bold text-zinc-900 dark:text-[#FAFAFA] tracking-tight leading-[1.2] mb-4"
          >
            Education &amp; Experience
          </h2>

          {/* Subtitle */}
          <p data-anim="fade-up" className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A summary of my academic background, technical learning journey, and developer experience.
          </p>

          {/* Interactive Filter Pills */}
          <div
            data-anim-stagger="fade-up"
            data-stagger="0.08"
            className="flex items-center justify-center gap-2 mt-8"
          >
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-800 dark:text-white border border-zinc-800 dark:border-zinc-700 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-2xs'
              }`}
            >
              All Milestones
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('education')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer flex items-center gap-1.5 ${
                activeFilter === 'education'
                  ? 'bg-indigo-600/15 dark:bg-indigo-600/20 text-[#6366F1] border border-indigo-500/40 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-2xs'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Education &amp; Learning
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('experience')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-[color,background-color,border-color,box-shadow] duration-200 cursor-pointer flex items-center gap-1.5 ${
                activeFilter === 'experience'
                  ? 'bg-purple-600/15 dark:bg-purple-600/20 text-[#8B5CF6] border border-purple-500/40 shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-purple-600 dark:hover:text-purple-400 bg-white dark:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800/60 shadow-2xs'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              Experience &amp; Skills
            </button>
          </div>

          {/* Active Skill Filter Indicator */}
          {selectedSkill && (
            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-xs text-indigo-700 dark:text-indigo-300 animate-in fade-in">
              <span>Filtering cards with skill:</span>
              <strong className="text-zinc-900 dark:text-white font-semibold">{selectedSkill}</strong>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="ml-1 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                title="Clear filter"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Two-Column Timeline / Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start mb-16">
          
          {/* Left Column: Education & Learning */}
          {(activeFilter === 'all' || activeFilter === 'education') && (
            <div className={activeFilter === 'education' ? 'lg:col-span-2 max-w-3xl mx-auto w-full' : ''}>
              {/* Column Header */}
              <div data-anim="fade-up" className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-[#6366F1] flex items-center justify-center shadow-inner">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-[#FAFAFA]">
                    Education &amp; Learning
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Academic foundation &amp; specialized self-directed training
                  </p>
                </div>
              </div>

              {/* Timeline Container with Connector Line */}
              <div
                data-anim-stagger="fade-up"
                data-stagger="0.15"
                className="relative pl-6 sm:pl-8 space-y-7 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#6366F1] before:via-[#8B5CF6]/40 before:to-transparent"
              >
                {EDUCATION_ITEMS.map((item) => (
                  <TimelineCard
                    key={item.id}
                    item={item}
                    isExpanded={!!expandedCards[item.id]}
                    onToggleExpand={toggleExpand}
                    selectedSkill={selectedSkill}
                    onSkillSelect={handleSkillSelect}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Right Column: Experience & Skills Application */}
          {(activeFilter === 'all' || activeFilter === 'experience') && (
            <div className={activeFilter === 'experience' ? 'lg:col-span-2 max-w-3xl mx-auto w-full' : ''}>
              {/* Column Header */}
              <div data-anim="fade-up" className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-[#8B5CF6] flex items-center justify-center shadow-inner">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-[#FAFAFA]">
                    Experience &amp; Skills Application
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Real-world projects, modern web engineering &amp; design
                  </p>
                </div>
              </div>

              {/* Timeline Container with Connector Line */}
              <div
                data-anim-stagger="fade-up"
                data-stagger="0.15"
                className="relative pl-6 sm:pl-8 space-y-7 before:absolute before:left-2 sm:before:left-3 before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-[#8B5CF6] before:via-[#A855F7]/40 before:to-transparent"
              >
                {EXPERIENCE_ITEMS.map((item) => (
                  <TimelineCard
                    key={item.id}
                    item={item}
                    isExpanded={!!expandedCards[item.id]}
                    onToggleExpand={toggleExpand}
                    selectedSkill={selectedSkill}
                    onSkillSelect={handleSkillSelect}
                  />
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Interactive Action CTA (Download Resume Button) */}
        <div
          data-anim="fade-up"
          className="relative rounded-2xl bg-gradient-to-r from-zinc-100/90 via-white to-zinc-100/90 dark:from-zinc-900/90 dark:via-zinc-900/70 dark:to-zinc-900/90 border border-zinc-200 dark:border-zinc-800/90 backdrop-blur-xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden shadow-xl dark:shadow-2xl"
        >
          
          {/* Subtle Ambient Radial Glow inside Banner */}
          <div
            className="absolute -right-20 -bottom-20 w-80 h-80 bg-gradient-to-tr from-indigo-500/15 dark:from-indigo-600/20 via-purple-500/15 dark:via-purple-600/20 to-pink-500/10 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          {/* Left Text */}
          <div className="relative z-10 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">
              <FileDown className="w-4 h-4 text-[#6366F1]" />
              <span>Offline Availability</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-[#FAFAFA] mb-2">
              Want a complete offline copy of my CV?
            </h4>
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base max-w-xl leading-relaxed">
              Download my official resume in PDF format to review my comprehensive credentials, projects, and contact details.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-3.5 flex-shrink-0">
            {/* Online CV Preview Link */}
            <Link
              href="/FullResume"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white bg-white dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/80 transition-all duration-200 shadow-xs"
            >
              <span>View Online CV</span>
              <ExternalLink className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            </Link>

            {/* Download Full Resume (PDF) Button — opens the online CV print dialog */}
            <a
              href="/FullResume?print=1"
              onClick={handleDownloadClick}
              className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] text-white font-medium rounded-full px-8 py-3.5 hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all flex items-center gap-2 group cursor-pointer shadow-lg shadow-indigo-950/50 active:scale-95"
            >
              {downloadState === 'downloading' ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Preparing Download...</span>
                </>
              ) : downloadState === 'completed' ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Resume Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Download Full Resume (PDF)</span>
                </>
              )}
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ResumeSection;