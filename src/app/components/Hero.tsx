'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '@/constants/data';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center border-b border-border pt-24 pb-16 sm:pt-28"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.08, delayChildren: 0.05 }}
        >
          <motion.div variants={fadeUp} className="flex items-center gap-3 mb-7">
            <div className="relative h-11 w-11 overflow-hidden rounded-lg border border-border bg-surface">
              <Image
                src="/pfp-light.jpg"
                alt={personalInfo.name}
                width={44}
                height={44}
                className="h-full w-full object-cover dark:hidden"
                priority
              />
              <Image
                src="/pfp-dark.jpg"
                alt=""
                width={44}
                height={44}
                className="hidden h-full w-full object-cover dark:block"
                priority
              />
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {personalInfo.location}
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {personalInfo.name}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 text-lg font-medium text-accent sm:text-xl"
          >
            {personalInfo.title}
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            I build practical, reliable, and maintainable web applications and software
            solutions — from frontend interfaces and backend APIs to database design,
            testing, and deployment.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-surface-hover"
            >
              Contact Me
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground"
          >
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="hidden lg:block"
          aria-hidden="true"
        >
          <div className="overflow-hidden rounded-xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
                <span className="h-2.5 w-2.5 rounded-full bg-border" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                profile.ts
              </span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7 text-muted-foreground">
              <code>
                <span className="text-accent">export const</span> developer = {'{'}
                {'\n'}
                {'  '}name: <span className="text-foreground">&apos;Kurt Russel Dizon De Asis&apos;</span>,
                {'\n'}
                {'  '}role: <span className="text-foreground">&apos;Full-Stack Developer&apos;</span>,
                {'\n'}
                {'  '}focus: [
                {'\n'}
                {'    '}<span className="text-foreground">&apos;React&apos;</span>, <span className="text-foreground">&apos;TypeScript&apos;</span>, <span className="text-foreground">&apos;Next.js&apos;</span>,
                {'\n'}
                {'    '}<span className="text-foreground">&apos;Go&apos;</span>, <span className="text-foreground">&apos;Node.js&apos;</span>, <span className="text-foreground">&apos;Python&apos;</span>,
                {'\n'}
                {'  '}],
                {'\n'}
                {'  '}practices: [
                {'\n'}
                {'    '}<span className="text-foreground">&apos;Database Design&apos;</span>, <span className="text-foreground">&apos;REST APIs&apos;</span>,
                {'\n'}
                {'    '}<span className="text-foreground">&apos;Testing&apos;</span>, <span className="text-foreground">&apos;Deployment&apos;</span>,
                {'\n'}
                {'  '}],
                {'\n'}
                {'}'};
              </code>
            </pre>
            <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-xs text-muted-foreground">
              <span>3+ years building software</span>
              <span className="text-accent">freelance · academic · business</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
