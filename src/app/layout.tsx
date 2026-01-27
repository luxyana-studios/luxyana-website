import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Luxyana - Quality Indie Apps',
  description:
    'Building lovable, ethical, quality-first indie apps for learning and entertainment.',
  authors: [{ name: 'David & Alvaro' }],
  metadataBase: new URL('https://luxyana.com'),
  icons: {
    icon: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased relative min-h-screen bg-brand-light dark:bg-brand-dark">
        {/* Organic Background - Soft, breathing gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          {/* Simple gradient fallback for mobile (no blur, no animation) */}
          <div className="md:hidden absolute inset-0 bg-gradient-to-br from-brand-accent/10 via-transparent to-brand-secondary/10" />
          {/* Full animated blur effects for desktop only */}
          <div className="hidden md:block absolute -top-40 -right-40 w-[600px] h-[600px] bg-brand-accent/20 rounded-full blur-[150px] animate-breathe" />
          <div className="hidden md:block absolute -bottom-40 -left-40 w-[700px] h-[700px] bg-brand-secondary/25 rounded-full blur-[160px] animate-breathe-slow" />
          <div className="hidden md:block absolute top-1/3 left-1/2 w-[500px] h-[500px] bg-earth-sand/30 rounded-full blur-[140px] -translate-x-1/2 animate-breathe-delayed" />
        </div>
        {/* Subtle grain texture overlay */}
        <div className="grain-overlay"></div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
