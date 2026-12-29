'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experience } from '@/constants/data';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null);

  return (
    <section id="experience" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Professional Experience"
          description="Software development alongside virtual assistance, executive support, and customer service roles."
        />

        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {experience.map((job, index) => {
            const isExpanded = expandedId === job.id;
            const panelId = `experience-panel-${job.id}`;
            const dateLabel = job.current
              ? `${job.startDate} – Present`
              : `${job.startDate} – ${job.endDate}`;

            return (
              <li key={job.id} className="relative">
                <span
                  className="absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background bg-accent sm:-left-[39px]"
                  aria-hidden="true"
                />

                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
                  className="rounded-xl border border-border bg-surface"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : job.id)}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left transition-colors hover:bg-surface-hover sm:p-6"
                  >
                    <div>
                      <h3 className="text-base font-semibold text-foreground sm:text-lg">
                        {job.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-accent">
                        {job.company}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          {job.location}
                        </span>
                      </div>
                    </div>
                    <ChevronDown
                      className={`mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-border px-5 pb-6 pt-5 sm:px-6">
                          <p className="text-sm leading-relaxed text-muted-foreground">
                            {job.summary}
                          </p>
                          <h4 className="mt-5 font-mono text-xs uppercase tracking-wider text-accent">
                            Responsibilities
                          </h4>
                          <ul className="mt-3 space-y-2.5">
                            {job.responsibilities.map((responsibility) => (
                              <li
                                key={responsibility}
                                className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                              >
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                                  aria-hidden="true"
                                />
                                <span>{responsibility}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
