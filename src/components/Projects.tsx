'use client';

import React from 'react';
import Image, { StaticImageData } from 'next/image';
import { useRouter } from 'next/navigation';
import projectsData from '@/data/projects';

interface Project {
  id: number;
  title: string;
  image: StaticImageData | string;
  category: string;
  technologies: string[];
  description: string;
  live: string;
  github: string;
  challenges?: string[];
  future?: string[];
}

const ProjectsSection = () => {
  const router = useRouter();
  const projects: Project[] = projectsData;

  const handleCardClick = (id: number) => {
    router.push(`/ProjectDetails?id=${id}`);
  };

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 bg-white dark:bg-zinc-950 overflow-hidden border-b border-zinc-200/80 dark:border-zinc-900/60"
    >
      {/* Background ambient lighting */}
      <div
        className="absolute top-1/4 -right-40 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(79,70,229,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 -left-40 w-96 h-96 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.14),transparent_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(147,51,234,0.18),transparent_70%)] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <div data-anim="fade-down" className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1]" />
            <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent">
              MY FEATURED WORK
            </span>
          </div>

          <h2
            data-split
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-zinc-900 dark:text-[#FAFAFA] tracking-tight leading-[1.2] mb-4"
          >
            Projects I&apos;ve Built
          </h2>

          <p data-anim="fade-up" className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            A selection of my recent full-stack and web development projects, showcasing modern tech stacks and responsive design.
          </p>
        </div>

        {/* 3-Column Projects Grid */}
        <div
          data-anim-stagger="fade-up"
          data-stagger="0.15"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleCardClick(project.id)}
              className="group relative rounded-2xl bg-zinc-50/80 dark:bg-zinc-900/50 border border-zinc-200/80 dark:border-zinc-800/80 backdrop-blur-md p-5 flex flex-col justify-between overflow-hidden cursor-pointer transition-[transform,border-color,box-shadow,background-color] duration-300 hover:-translate-y-2 hover:border-[#8B5CF6]/50 hover:shadow-[0_10px_30px_rgba(139,92,246,0.12)]"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(project.id);
                }
              }}
              aria-label={`View details for ${project.title}`}
            >
              {/* Top border glowing beam on hover */}
              <div
                className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                aria-hidden="true"
              />

              <div>
                {/* Image Container with hover zoom */}
                <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-4 bg-zinc-100 dark:bg-zinc-950 group/img">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-top group-hover/img:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Subtle Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 dark:from-zinc-950/60 via-transparent to-transparent pointer-events-none" />

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-zinc-200 dark:border-zinc-800/80 text-zinc-800 dark:text-zinc-300 shadow-sm">
                    {project.category}
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-zinc-900 dark:text-[#FAFAFA] group-hover:text-[#8B5CF6] transition-colors duration-200 flex items-center justify-between">
                  <span>{project.title.trim()}</span>
                  <svg
                    className="w-4 h-4 text-zinc-400 dark:text-zinc-500 group-hover:text-[#8B5CF6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </h3>

                {/* Truncated Description */}
                <p className="text-zinc-600 dark:text-zinc-400 text-sm mt-2 line-clamp-2 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 my-4">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800/70 border border-zinc-200 dark:border-zinc-700/50 text-zinc-700 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 rounded-md text-[11px] font-medium bg-zinc-100 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons Container (Bottom) */}
              <div className="pt-3 border-t border-zinc-200/70 dark:border-zinc-800/60 flex items-center gap-3">
                {/* Live Demo Button */}
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-white bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] hover:opacity-90 active:scale-95 transition-all duration-200 shadow-sm"
                  aria-label={`Open live demo for ${project.title}`}
                >
                  <span>Live Demo</span>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                    />
                  </svg>
                </a>

                {/* GitHub Code Button */}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-medium text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 bg-white/80 dark:bg-zinc-800/60 hover:bg-zinc-100 dark:hover:bg-zinc-700 hover:text-zinc-900 dark:hover:text-white active:scale-95 transition-all duration-200 shadow-xs"
                  aria-label={`View GitHub repository for ${project.title}`}
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>Code</span>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ProjectsSection;