'use client';

import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useRef, useState } from 'react';
import { Calendar, ChevronDown, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { Reveal } from './MotionPrimitives';
import { experience } from '@/constants/data';

export default function Experience() {
  const [expandedId, setExpandedId] = useState<string | null>(experience[0]?.id ?? null);
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScale = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 28,
  });

  return (
    <section id="experience" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Experience"
          title="Professional Experience"
          description="Software development alongside virtual assistance, executive support, and customer service roles."
        />

        <div className="relative">
          <motion.div
            style={{ scaleY: lineScale }}
            className="accent-gradient absolute left-0 top-0 h-full w-0.5 origin-top"
            aria-hidden="true"
          />
          <ol ref={listRef} className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {experience.map((job, index) => {
            const isExpanded = expandedId === job.id;
            const panelId = `experience-panel-${job.id}`;
            const dateLabel = job.current
              ? `${job.startDate} – Present`
              : `${job.startDate} – ${job.endDate}`;

            return (
              <li key={job.id} className="relative">
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`absolute -left-[31px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background ${
                    isExpanded ? 'bg-accent shadow-[0_0_0_4px_var(--accent-soft)]' : 'bg-muted-foreground'
                  } transition-shadow sm:-left-[39px]`}
                  aria-hidden="true"
                />

                <Reveal delay={index * 0.05} distance={22}>
                  <motion.div
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="rounded-xl border border-border bg-surface transition-colors hover:border-accent/50"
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
                      <motion.span animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.25 }}>
                        <ChevronDown className="mt-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
                      </motion.span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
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
                </Reveal>
              </li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
