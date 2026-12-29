'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { personalInfo } from '@/constants/data';
import type { ContactFormData } from '@/types';

const INITIAL_FORM: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Partial<ContactFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const validate = (): boolean => {
    const next: Partial<ContactFormData> = {};
    if (!formData.name.trim()) next.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) next.subject = 'Please add a subject.';
    if (!formData.message.trim()) next.message = 'Please write a message.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setStatus('idle');
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validate()) return;

    if (honeypot) {
      setFormData(INITIAL_FORM);
      setStatus('success');
      setFeedback('Thank you! Your message has been sent.');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website: honeypot }),
      });
      const data: { error?: string; message?: string } = await response.json().catch(() => ({}));

      if (response.ok) {
        setStatus('success');
        setFeedback(data.message ?? 'Thank you! Your message has been sent.');
        setFormData(INITIAL_FORM);
      } else {
        setStatus('error');
        setFeedback(
          data.error ?? 'Something went wrong. Please try again or email me directly.'
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Network error. Please try again or email me directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fieldClass = (field: keyof ContactFormData) =>
    `w-full rounded-lg border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-accent ${
      errors[field] ? 'border-error' : 'border-border'
    }`;

  return (
    <section id="contact" className="border-t border-border py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 / Contact"
          title="Get in Touch"
          description="Open to full-time roles, contract work, and freelance development projects. Send a message or reach me directly."
        />

        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="space-y-6">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/60"
            >
              <span className="rounded-lg bg-accent-soft p-2.5 text-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Email
                </p>
                <p className="mt-1 truncate text-sm font-medium text-foreground">
                  {personalInfo.email}
                </p>
              </div>
              <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
            </a>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground transition-colors hover:border-accent/60"
                >
                  <Github className="h-4 w-4 text-accent" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground transition-colors hover:border-accent/60"
                >
                  <Linkedin className="h-4 w-4 text-accent" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                </a>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Based in {personalInfo.location}.
            </p>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="rounded-xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-foreground">
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={fieldClass('name')}
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-foreground">
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={fieldClass('email')}
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-foreground">
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project, role, or inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={fieldClass('subject')}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-error">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-foreground">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or opportunity..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`${fieldClass('message')} resize-y`}
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-error">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="hidden" aria-hidden="true">
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(event) => setHoneypot(event.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'success' && (
              <p role="status" className="mt-4 rounded-lg border border-success/40 bg-accent-soft px-4 py-3 text-sm text-success">
                {feedback}
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="mt-4 rounded-lg border border-error/40 bg-accent-soft px-4 py-3 text-sm text-error">
                {feedback}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
