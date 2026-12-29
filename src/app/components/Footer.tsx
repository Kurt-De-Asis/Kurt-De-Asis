'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { navigation, personalInfo } from '@/constants/data';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-sm font-semibold text-foreground">
              {personalInfo.name}
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {personalInfo.title}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Send email"
                className="rounded-lg border border-border p-2 text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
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
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}.</p>
          <a
            href={personalInfo.website}
            className="transition-colors hover:text-foreground"
          >
            {personalInfo.website.replace(/^https?:\/\//, '')}
          </a>
        </div>
      </div>
    </footer>
  );
}
