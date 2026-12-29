'use client';

import { softwareSkills } from '@/constants/data';
import { Reveal } from './MotionPrimitives';

const names = softwareSkills.map((skill) => skill.name);

export default function TechMarquee() {
  return (
    <Reveal className="marquee-track relative overflow-hidden border-b border-border bg-surface/40 py-4" distance={0} duration={0.5}>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent sm:w-28"
        aria-hidden="true"
      />
      <div className="animate-marquee flex w-max items-center gap-8">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8" aria-hidden={copy === 1}>
            {names.map((name) => (
              <span
                key={`${copy}-${name}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground"
              >
                {name}
                <span className="h-1 w-1 rounded-full bg-accent/60" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </Reveal>
  );
}
