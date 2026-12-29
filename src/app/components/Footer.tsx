'use client';

import { motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navigation, personalInfo } from '@/constants/data';
import { Reveal } from './MotionPrimitives';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Reveal distance={16} className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {personalInfo.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {personalInfo.title}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {[
                { href: personalInfo.github, label: 'GitHub profile', external: true, Icon: Github },
                { href: personalInfo.linkedin, label: 'LinkedIn profile', external: true, Icon: Linkedin },
                { href: `mailto:${personalInfo.email}`, label: 'Send email', external: false, Icon: Mail },
              ].map(({ href, label, external, Icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  whileHover={{ y: -3 }}
                  className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
            {navigation.slice(1).map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}.</p>
          <div className="flex items-center gap-5">
            <a
              href={personalInfo.website}
              className="transition-colors hover:text-foreground"
            >
              {personalInfo.website.replace(/^https?:\/\//, '')}
            </a>
            <motion.a
              href="#home"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-1.5 font-mono text-accent transition-colors hover:text-foreground"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
