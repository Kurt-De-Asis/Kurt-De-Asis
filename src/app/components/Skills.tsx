'use client';

import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Layers, Server, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { SpotlightCard, StaggerGroup, StaggerItem } from './MotionPrimitives';
import TechIcon from './TechIcon';
import { skillCategories, softwareSkills } from '@/constants/data';
import type { SoftwareSkillCategory } from '@/types';

const CATEGORY_ICONS: Record<SoftwareSkillCategory, typeof Code2> = {
  'Programming Languages': Code2,
  'Frontend Development': Layers,
  'Backend Development': Server,
  Databases: Database,
  'Tools and Development Environment': Wrench,
  'Development Practices': Cpu,
};

const categories = Object.keys(skillCategories) as SoftwareSkillCategory[];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Skills"
          title="Technical Skills"
          description="Languages, frameworks, databases, tools, and engineering practices I work with."
        />

        <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" amount={0.1}>
          {categories.map((category) => {
            const Icon = CATEGORY_ICONS[category];
            const skills = softwareSkills.filter((skill) => skill.category === category);

            return (
              <StaggerItem key={category} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-6">
                  <div className="flex items-start gap-3">
                    <motion.span
                      whileHover={{ rotate: -8, scale: 1.08 }}
                      className="rounded-lg bg-accent-soft p-2 text-accent"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </motion.span>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        {skillCategories[category].label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {skillCategories[category].description}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <motion.span
                        key={skill.id}
                        whileHover={{ y: -2 }}
                        className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                      >
                        <TechIcon name={skill.name} />
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </SpotlightCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
