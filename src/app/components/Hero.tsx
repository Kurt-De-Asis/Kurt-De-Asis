'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo } from '@/constants/data';

const EASE = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const specializations = ['Web Applications', 'REST APIs & Databases', 'Maintainable Systems'];

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '15', label: 'Projects Built' },
  { value: '7', label: 'Academic Honors' },
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 0.25], [0, -48]);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 22 });

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % specializations.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handlePortraitMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(x * 10);
    rotateX.set(-y * 10);
  };

  const resetPortrait = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-border pt-24 pb-16 sm:pt-28"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="animate-aura-drift pointer-events-none absolute -top-32 right-[-10%] h-[460px] w-[460px] rounded-full blur-[110px]"
        style={{ backgroundColor: 'var(--glow)' }}
        aria-hidden="true"
      />
      <div
        className="animate-aura-drift pointer-events-none absolute -bottom-40 left-[-8%] h-[380px] w-[380px] rounded-full blur-[120px]"
        style={{ backgroundColor: 'var(--accent-soft)', animationDelay: '-7s' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16 lg:px-8">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item} className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-success" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
              Available for full-time &amp; freelance roles
            </span>
          </motion.div>

          <motion.p variants={item} className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <span className="accent-gradient h-px w-8" aria-hidden="true" />
            {personalInfo.title}
          </motion.p>

          <motion.h1
            variants={item}
            className="text-4xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.65rem]"
          >
            Kurt Russel
            <br />
            <span className="gradient-text">Dizon De Asis</span>
          </motion.h1>

          <motion.div variants={item} className="mt-5 flex h-9 items-center text-lg font-medium sm:text-xl">
            <span className="mr-2 font-mono text-accent-2">&gt;</span>
            <span className="text-muted-foreground">Building </span>
            <AnimatePresence mode="wait">
              <motion.span
                key={specializations[roleIndex]}
                initial={{ opacity: 0, y: 12, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -12, filter: 'blur(6px)' }}
                transition={{ duration: 0.4, ease: EASE }}
                className="ml-1.5 text-foreground"
              >
                {specializations[roleIndex]}
              </motion.span>
            </AnimatePresence>
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="ml-1 inline-block h-5 w-0.5 bg-accent"
              aria-hidden="true"
            />
          </motion.div>

          <motion.p variants={item} className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I build practical, reliable, and maintainable web applications and software
            solutions — from frontend interfaces and backend APIs to database design,
            testing, and deployment.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg accent-gradient px-5 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/20 transition-shadow hover:shadow-xl hover:shadow-accent/30"
            >
              <span className="relative z-10">View Projects</span>
              <ArrowDownRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" aria-hidden="true" />
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-full" aria-hidden="true" />
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-accent/60 hover:bg-surface-hover"
            >
              Contact Me
              <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </motion.a>
            <motion.a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </motion.a>
            <motion.a
              href={`mailto:${personalInfo.email}`}
              whileHover={{ y: -2 }}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </motion.a>
          </motion.div>

          <motion.div variants={item} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-mono text-2xl font-semibold text-foreground sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE }}
          style={{ y: parallaxY, perspective: 1000 }}
          className="order-first mx-auto w-full max-w-[235px] sm:max-w-[300px] lg:order-last lg:max-w-[370px]"
        >
          <motion.div
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortrait}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative"
          >
            <div className="absolute -inset-3 rounded-[28px] opacity-60 blur-2xl accent-gradient" aria-hidden="true" />
            <div className="relative rounded-2xl accent-gradient p-[1.5px] shadow-2xl shadow-accent/10">
              <div className="relative overflow-hidden rounded-[15px] bg-surface">
                <div className="relative aspect-square w-full">
                  <Image
                    src="/pfp-light.jpg"
                    alt={personalInfo.name}
                    fill
                    sizes="(max-width: 640px) 235px, (max-width: 1024px) 300px, 370px"
                    className="object-cover dark:hidden"
                    priority
                  />
                  <Image
                    src="/pfp-dark.jpg"
                    alt=""
                    fill
                    sizes="(max-width: 640px) 235px, (max-width: 1024px) 300px, 370px"
                    className="hidden object-cover dark:block"
                    priority
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
                  <div className="absolute inset-x-5 bottom-4 flex items-end justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                        Portfolio · 2026
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-foreground">
                        {personalInfo.name}
                      </p>
                    </div>
                    <span className="rounded-md border border-border bg-background/80 px-2 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-sm">
                      PH
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <span
              className="pointer-events-none absolute -left-2 -top-2 h-6 w-6 rounded-tl-xl border-l-2 border-t-2 border-accent/70"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute -bottom-2 -right-2 h-6 w-6 rounded-br-xl border-b-2 border-r-2 border-accent-2/70"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
              className="animate-float-slow absolute -bottom-5 -left-4 rounded-xl border border-border bg-surface/95 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:-left-6"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                status
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 font-mono text-xs text-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                shipping reliable code
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85, ease: EASE }}
              className="absolute -right-3 -top-4 flex items-center gap-1.5 rounded-lg border border-border bg-surface/95 px-3 py-2 font-mono text-[11px] text-muted-foreground shadow-xl backdrop-blur-md sm:-right-5"
            >
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              Santa Rosa, PH
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
