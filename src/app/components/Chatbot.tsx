'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Image from 'next/image';
import { Maximize2, Minimize2, Send, User, X } from 'lucide-react';
import { education, experience, personalInfo, projects, softwareSkills } from '@/constants/data';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const quickQuestions = [
  'Who are you?',
  'What are your skills?',
  'Show me your projects',
  'How do I contact you?',
];

function generateResponse(question: string): string {
  const q = question.toLowerCase();

  if ((q.includes('who') && q.includes('you')) || q.includes('about')) {
    return `I'm ${personalInfo.name}, a Full-Stack Developer and Software Engineer with 3+ years of experience building web applications and software solutions for freelance, academic, and business projects. I work across frontend and backend development, databases, APIs, testing, debugging, and deployment.`;
  }

  if (q.includes('skill') || q.includes('tech') || q.includes('stack')) {
    const groups = softwareSkills.reduce<Record<string, string[]>>((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill.name);
      return acc;
    }, {});
    return Object.entries(groups)
      .map(([category, items]) => `${category}: ${items.join(', ')}`)
      .join('\n\n');
  }

  if (q.includes('project') || q.includes('work')) {
    const featured = projects.filter((project) => project.featured);
    return `${featured
      .map((project, index) => `${index + 1}. ${project.title}${project.client ? ` — ${project.client}` : ''}`)
      .join('\n')}\n\nExplore the Projects section or my GitHub profile for source code: ${personalInfo.github}`;
  }

  if (q.includes('experience') || q.includes('role') || q.includes('job')) {
    return experience
      .map((job) => `${job.role} at ${job.company} (${job.startDate} – ${job.endDate})`)
      .join('\n');
  }

  if (q.includes('education') || q.includes('degree') || q.includes('school')) {
    return `${education.degree} from ${education.institution} (${education.startDate} – ${education.endDate}). Achievements include ${education.achievements.slice(0, 3).join(', ')}, among others listed in the About section.`;
  }

  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire')) {
    return `Email: ${personalInfo.email}\nGitHub: ${personalInfo.github}\nLinkedIn: ${personalInfo.linkedin}\n\nYou can also use the contact form on this page.`;
  }

  return 'Ask me about my background, technical skills, projects, experience, education, or how to get in touch.';
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'intro',
      role: 'assistant',
      content: `Welcome to ${personalInfo.name}'s portfolio. Ask about my skills, projects, experience, or how to get in touch.`,
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const sendMessage = (content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      { id: crypto.randomUUID(), role: 'user', content: trimmed },
      { id: crypto.randomUUID(), role: 'assistant', content: generateResponse(trimmed) },
    ]);
    setInputValue('');
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open portfolio assistant"
        className="group fixed bottom-5 right-5 z-50 rounded-full border border-accent/60 bg-surface p-2.5 text-accent shadow-lg transition-all hover:scale-105 hover:border-accent hover:bg-surface-hover hover:shadow-accent/20"
      >
        <span className="animate-pulse-ring pointer-events-none absolute inset-0 rounded-full border border-accent/60" aria-hidden="true" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.section
            aria-label="Portfolio assistant"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-[400px] flex-col overflow-hidden rounded-xl border border-border bg-surface sm:right-5"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative h-7 w-7 overflow-hidden rounded-md border border-border">
                  <Image
                    src="/pfp-light.jpg"
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-cover dark:hidden"
                  />
                  <Image
                    src="/pfp-dark.jpg"
                    alt=""
                    width={28}
                    height={28}
                    className="hidden h-full w-full object-cover dark:block"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">Portfolio Assistant</p>
                  <p className="font-mono text-[10px] text-muted-foreground">Kurt De Asis</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsMinimized((value) => !value)}
                  aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                  className="rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  {isMinimized ? <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" /> : <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                  className="rounded p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                <div className="max-h-80 space-y-3 overflow-y-auto bg-background p-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex items-start gap-2 ${message.role === 'user' ? 'justify-end' : ''}`}
                    >
                      {message.role === 'assistant' && (
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border bg-surface text-accent">
                          <User className="h-3 w-3" aria-hidden="true" />
                        </span>
                      )}
                      <p
                        className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-xs leading-relaxed ${
                          message.role === 'user'
                            ? 'bg-accent text-accent-foreground'
                            : 'border border-border bg-surface text-foreground'
                        }`}
                      >
                        {message.content}
                      </p>
                    </div>
                  ))}
                  <div ref={endRef} />
                </div>

                <div className="flex gap-1.5 overflow-x-auto border-t border-border px-4 py-2.5">
                  {quickQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="shrink-0 rounded-md border border-border bg-background px-2.5 py-1.5 text-[11px] text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
                    >
                      {question}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    sendMessage(inputValue);
                  }}
                  className="flex gap-2 border-t border-border p-3"
                >
                  <label htmlFor="chat-input" className="sr-only">
                    Ask a question about this portfolio
                  </label>
                  <input
                    id="chat-input"
                    type="text"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                    placeholder="Ask a question..."
                    className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground outline-none focus:border-accent"
                  />
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    aria-label="Send message"
                    className="rounded-lg bg-accent p-2 text-accent-foreground transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
