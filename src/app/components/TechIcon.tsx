import type { ReactNode } from 'react';

const MONOGRAMS: Record<string, string> = {
  Go: 'Go',
  Python: 'Py',
  JavaScript: 'JS',
  TypeScript: 'TS',
  PHP: 'PHP',
  Java: 'JV',
  'Next.js': 'N',
  'Express.js': 'Ex',
  Django: 'Dj',
  'REST APIs': 'API',
  PostgreSQL: 'PG',
  MySQL: 'My',
  SQLite: 'Sq',
  Firebase: 'Fb',
  SQL: 'SQL',
  Vite: 'V',
  WSL: 'WSL',
  Linux: 'Ln',
  'GitHub Copilot': 'CP',
  Cursor: 'Cu',
  Claude: 'Cl',
  ChatGPT: 'AI',
  OpenCode: 'OC',
};

function brandMark(name: string): ReactNode {
  switch (name) {
    case 'React':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="10" ry="4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case 'Vue.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 4h4l6 10 6-10h4L12 21 2 4z" />
        </svg>
      );
    case 'Tailwind CSS':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.92 1.36C13.4 10.84 14.6 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.92-1.36C15.6 7.16 14.4 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.92 1.36C8.4 16.84 9.6 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.92-1.36C10.6 13.16 9.4 12 7 12z" />
        </svg>
      );
    case 'Node.js':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2 21 7v10l-9 5-9-5V7l9-5z" />
        </svg>
      );
    case 'Git':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M12 2 22 12 12 22 2 12 12 2z" />
          <circle cx="12" cy="8" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="12" cy="16" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="16" cy="12" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'GitHub':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      );
    case 'Docker':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="11" width="3" height="3" />
          <rect x="7" y="11" width="3" height="3" />
          <rect x="11" y="11" width="3" height="3" />
          <rect x="7" y="7" width="3" height="3" />
          <path d="M2 16h18c0 2.5-2 4-5 4H7c-3 0-5-1.5-5-4z" />
        </svg>
      );
    case 'HTMX':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M4 17 10 7l4 7 6-7" />
        </svg>
      );
    default:
      return null;
  }
}

export default function TechIcon({ name }: { name: string }) {
  const mark = brandMark(name);
  if (mark) {
    return (
      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center [&>svg]:h-full [&>svg]:w-full">
        {mark}
      </span>
    );
  }

  return (
    <span
      className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center font-mono text-[9px] font-semibold tracking-tight"
      aria-hidden="true"
    >
      {MONOGRAMS[name] ?? name.slice(0, 2)}
    </span>
  );
}
