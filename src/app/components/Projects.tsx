'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '@/constants/data';
import type { Project } from '@/types';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const hasFeatures = Boolean(project.keyFeatures?.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: (index % 2) * 0.06, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className="flex flex-col rounded-xl border border-border bg-surface transition-colors hover:border-accent/60"
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-3 font-mono text-xs text-muted-foreground">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <span>{project.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        {project.client && (
          <p className="mb-1.5 text-xs font-medium uppercase tracking-wider text-accent">
            {project.client}
          </p>
        )}
        <h3 className="text-lg font-semibold leading-snug text-foreground">
          {project.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {project.highlight && (
          <p className="mt-3 rounded-md border border-border bg-background px-3 py-2 text-xs leading-relaxed text-foreground">
            {project.highlight}
          </p>
        )}

        {hasFeatures && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-accent transition-colors hover:text-foreground"
            >
              Key Features
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {expanded && (
              <ul className="mt-3 space-y-2">
                {project.keyFeatures?.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-border pt-4 text-xs font-medium">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                Source code
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-accent transition-colors hover:text-foreground"
              >
                Live demo
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Projects"
          title="Featured Projects"
          description="Selected full-stack systems, web platforms, and software built for clients, academic commissions, and internship work."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        <div className="mt-20">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Additional Projects
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Smaller applications, academic systems, and tools.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {additional.map((project) => (
              <div
                key={project.id}
                className="flex flex-col rounded-lg border border-border bg-surface p-4 transition-colors hover:border-accent/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-medium text-foreground">
                    {project.title}
                  </h4>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} source code on GitHub`}
                      className="shrink-0 text-muted-foreground transition-colors hover:text-accent"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                  {project.technologies.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
