'use client';

import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { aboutHighlights, education, professionalSummary } from '@/constants/data';

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.45, ease: 'easeOut' as const },
};

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / About"
          title="About Me"
          description="A developer focused on practical, reliable software — with experience across freelance, academic, and business projects."
        />

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <motion.div {...reveal} className="space-y-8">
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              {professionalSummary.split('\n\n').map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-border bg-surface p-5"
                >
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...reveal} className="space-y-6">
            <div className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-start gap-4">
                <span className="rounded-lg bg-accent-soft p-2.5 text-accent">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Education
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {education.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {education.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {education.startDate} – {education.endDate}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-border pt-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  <Award className="h-4 w-4 text-accent" aria-hidden="true" />
                  Achievements
                </div>
                <ul className="mt-4 space-y-3">
                  {education.achievements.map((achievement) => (
                    <li
                      key={achievement}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
