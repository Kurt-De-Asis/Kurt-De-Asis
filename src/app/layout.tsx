import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Providers from './components/Providers';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import ServiceWorkerCleanup from './components/ServiceWorkerCleanup';
import Chatbot from './components/Chatbot';
import { personalInfo, siteUrl } from '@/constants/data';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const title = `${personalInfo.name} | Full-Stack Developer & Software Engineer`;
const description =
  'Kurt Russel Dizon De Asis is a Full-Stack Developer and Software Engineer with 3+ years of experience building web applications, APIs, and database-backed systems for freelance, academic, and business projects.';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    'Kurt Russel Dizon De Asis',
    'Full-Stack Developer',
    'Software Engineer',
    'React',
    'Next.js',
    'TypeScript',
    'Go',
    'Python',
    'Node.js',
    'PHP',
    'PostgreSQL',
    'MySQL',
    'REST APIs',
    'Santa Rosa Laguna',
    'Philippines',
  ],
  authors: [{ name: personalInfo.name }],
  creator: personalInfo.name,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    title,
    description,
    siteName: `${personalInfo.name} — Portfolio`,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: personalInfo.name,
  url: siteUrl,
  jobTitle: 'Full-Stack Developer | Software Engineer',
  email: `mailto:${personalInfo.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Santa Rosa',
    addressRegion: 'Laguna',
    addressCountry: 'PH',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'Saint Louis Anne Colleges of San Pedro Laguna Inc.',
  },
  sameAs: [personalInfo.github, personalInfo.linkedin],
  knowsAbout: [
    'Full-Stack Web Development',
    'Software Engineering',
    'Go',
    'Python',
    'TypeScript',
    'JavaScript',
    'React',
    'Next.js',
    'Node.js',
    'PHP',
    'PostgreSQL',
    'MySQL',
    'REST APIs',
    'Database Design',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>
          <ServiceWorkerCleanup />
          <ScrollProgress />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <Chatbot />
        </Providers>
      </body>
    </html>
  );
}
