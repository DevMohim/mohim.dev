import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Rocket,
} from 'lucide-react';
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

const projects = projectsData as unknown as Project[];

type Props = {
  searchParams: Promise<{ id?: string | string[] }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { id } = await searchParams;
  const project = projects.find((p) => p.id === Number(Array.isArray(id) ? id[0] : id));

  if (!project) {
    return { title: 'Project Not Found | Muhammad Mohiuddin Biswas' };
  }

  const title = project.title.trim();
  return {
    title: `${title} — Project Details | Muhammad Mohiuddin Biswas`,
    description: project.description.slice(0, 155),
  };
}

export default async function ProjectDetailsPage({ searchParams }: Props) {
  const { id } = await searchParams;
  const project = projects.find((p) => p.id === Number(Array.isArray(id) ? id[0] : id));

  if (!project) {
    notFound();
  }

  const title = project.title.trim();

  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-50 px-4 py-12 dark:bg-[#09090B] sm:px-6 lg:px-8 print:bg-white print:p-0">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-indigo-500/10 blur-[140px] dark:bg-indigo-600/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-purple-500/10 blur-[140px] dark:bg-purple-600/10"
      />

      <div className="relative mx-auto max-w-5xl">
        {/* Back to projects */}
        <Link
          href="/#projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white print:hidden"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Projects</span>
        </Link>

        <article className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900/70 print:border-0 print:shadow-none">
          {/* Hero image */}
          <div className="relative aspect-video w-full bg-zinc-100 dark:bg-zinc-950">
            <Image
              src={project.image}
              alt={`${title} interface screenshot`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent dark:from-zinc-950/70"
            />
            <span className="absolute left-4 top-4 z-10 rounded-full border border-zinc-200 bg-white/90 px-3 py-1 text-xs font-medium text-zinc-800 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85 dark:text-zinc-300">
              {project.category}
            </span>
          </div>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            {/* Title + actions */}
            <div className="flex flex-col gap-5 border-b border-zinc-200 pb-6 dark:border-zinc-800 lg:flex-row lg:items-start lg:justify-between">
              <div className="min-w-0">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.22em] text-indigo-600 dark:text-indigo-400">
                  Case Study
                </p>
                <h1 className="text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white sm:text-4xl">
                  {title}
                </h1>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3 print:hidden">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#A855F7] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-950/40 transition-all hover:opacity-95 active:scale-95"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 transition-all hover:bg-zinc-100 hover:text-zinc-900 active:scale-95 dark:border-zinc-700 dark:bg-zinc-800/60 dark:text-zinc-200 dark:hover:bg-zinc-700 dark:hover:text-white"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.391-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  <span>Source Code</span>
                </a>
              </div>
            </div>

            {/* Tech stack */}
            <div className="mt-6 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-200 bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-700/60 dark:bg-zinc-800/70 dark:text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Overview */}
            <section className="mt-8">
              <h2 className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-400">
                Overview
              </h2>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                {project.description}
              </p>
            </section>

            {/* Challenges + Future roadmap */}
            {(project.challenges?.length || project.future?.length) && (
              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {project.challenges?.length ? (
                  <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-6">
                    <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-zinc-900 dark:text-zinc-100">
                      <CheckCircle2 className="h-4 w-4 text-[#6366F1]" />
                      Key Challenges
                    </h2>
                    <ul className="space-y-2.5">
                      {project.challenges.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-[#8B5CF6]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}

                {project.future?.length ? (
                  <section className="rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-950/60 sm:p-6">
                    <h2 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-zinc-900 dark:text-zinc-100">
                      <Rocket className="h-4 w-4 text-[#A855F7]" />
                      Future Enhancements
                    </h2>
                    <ul className="space-y-2.5">
                      {project.future.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 border border-[#A855F7]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ) : null}
              </div>
            )}
          </div>
        </article>

        {/* Bottom navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All projects</span>
          </Link>
          <Link
            href="/FullResume"
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-medium text-zinc-700 transition-all hover:bg-zinc-100 dark:border-zinc-700/70 dark:bg-zinc-800/60 dark:text-zinc-300 dark:hover:bg-zinc-700"
          >
            <span>View Resume</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
