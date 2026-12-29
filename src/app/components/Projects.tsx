'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SpotlightCard, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { projects } from '@/constants/data';
import type { Project } from '@/types';

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const hasFeatures = Boolean(project.keyFeatures?.length);

  return (
    <SpotlightCard className="flex flex-col" lift={5}>
      <div className="relative flex items-center justify-between overflow-hidden border-b border-border bg-background/60 px-6 py-3 font-mono text-xs text-muted-foreground">
        <span className="relative z-10">PROJECT / {String(index + 1).padStart(2, '0')}</span>
        <span className="relative z-10 text-accent">{project.category}</span>
        <span
          className="pointer-events-none absolute -right-2 -top-5 select-none font-mono text-7xl font-bold text-accent/[0.06]"
          aria-hidden="true"
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <div className="relative flex flex-1 flex-col p-6">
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
              <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.ul
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-3 space-y-2 overflow-hidden"
                >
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
                </motion.ul>
              )}
            </AnimatePresence>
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
          <div className="mt-auto pt-6">
            <div className="flex flex-wrap items-center gap-5 border-t border-border pt-4 text-xs font-medium">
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
          </div>
        )}
      </div>
    </SpotlightCard>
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

        <StaggerGroup className="grid gap-6 md:grid-cols-2" amount={0.1}>
          {featured.map((project, index) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} index={index} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="mt-20">
          <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
            Additional Projects
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Smaller applications, academic systems, and tools.
          </p>

          <StaggerGroup className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" amount={0.08}>
            {additional.map((project) => (
              <StaggerItem key={project.id} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-4" lift={3}>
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
                </SpotlightCard>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
