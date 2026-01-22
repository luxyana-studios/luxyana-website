'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function Apps() {
  const apps = [
    {
      name: 'App 1',
      category: 'Learning',
      description: 'Launching Month 3 - First app focusing on learning & entertainment',
      status: 'coming-soon',
    },
    {
      name: 'App 2',
      category: 'Learning',
      description: 'Launching Month 4 - Continuing our learning-focused mission',
      status: 'coming-soon',
    },
    {
      name: 'App 3',
      category: 'Productivity',
      description: 'Launching Month 5 - Expanding into productivity tools',
      status: 'coming-soon',
    },
    {
      name: 'App 4',
      category: 'Entertainment',
      description: 'Launching Month 7 - Deeper entertainment experience',
      status: 'coming-soon',
    },
    {
      name: 'App 5',
      category: 'Learning',
      description: 'Launching Month 10 - Advanced learning platform',
      status: 'coming-soon',
    },
    {
      name: 'App 6',
      category: 'Community',
      description: 'Launching Month 12 - Community & social features',
      status: 'coming-soon',
    },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    Learning: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    Productivity: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    Entertainment: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    Community: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-brand-light/70 dark:bg-brand-dark/70 backdrop-blur-md z-50 border-b border-earth-sand/40 dark:border-brand-muted/10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300"
          >
            <Image
              src="/panda.jpeg"
              alt="Luxyana"
              width={44}
              height={44}
              className="w-11 h-11 rounded-full ring-2 ring-brand-secondary/30"
            />
            <span className="text-xl font-display text-brand-primary tracking-tight">
              Luxyana
            </span>
          </Link>
          <div className="flex gap-8 items-center">
            <div className="hidden md:flex gap-10">
              <Link
                href="/about"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide"
              >
                About
              </Link>
              <Link
                href="/apps"
                className="text-brand-primary dark:text-brand-secondary font-medium text-sm tracking-wide"
              >
                Apps
              </Link>
              <Link
                href="/blog"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide"
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide"
              >
                Contact
              </Link>
            </div>
            <MobileMenu />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">What We&apos;re Building</p>
            <h1 className="text-5xl md:text-6xl font-display mb-6 text-brand-dark dark:text-brand-light">
              Our Apps
            </h1>
            <p className="text-lg text-earth-stone dark:text-brand-muted max-w-2xl mx-auto leading-relaxed">
              We&apos;re building 6 quality-first, ethical apps in Year 1. Coming to iOS and Android.
            </p>
          </div>
        </div>
      </section>

      {/* Apps Grid */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {apps.map((app, index) => (
              <div
                key={index}
                className="card-organic group"
              >
                <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-5 text-earth-moss group-hover:bg-brand-secondary/30 transition-colors duration-500">
                  {categoryIcons[app.category]}
                </div>
                <h3 className="text-xl font-display mb-2 text-brand-dark dark:text-brand-light">
                  {app.name}
                </h3>
                <p className="text-sm text-brand-primary dark:text-brand-secondary mb-3">
                  {app.category}
                </p>
                <p className="text-earth-stone dark:text-brand-muted text-sm leading-relaxed mb-5">
                  {app.description}
                </p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></span>
                  <span className="text-xs text-earth-stone dark:text-brand-muted">
                    {app.status === 'coming-soon' ? 'Coming Soon' : 'Available'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-organic">
            <h2 className="text-2xl font-display mb-8 text-brand-dark dark:text-brand-light">
              Launch Timeline
            </h2>
            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                <div className="w-20 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">
                  Month 3
                </div>
                <div className="flex-1">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary mb-2"></div>
                  <p className="text-earth-stone dark:text-brand-muted">App 1 launches</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-20 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">
                  Months 4-6
                </div>
                <div className="flex-1">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary/70 mb-2"></div>
                  <p className="text-earth-stone dark:text-brand-muted">Apps 2-3 launch (2 more apps)</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-20 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">
                  Months 7-12
                </div>
                <div className="flex-1">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary/40 mb-2"></div>
                  <p className="text-earth-stone dark:text-brand-muted">Apps 4-6 launch (3 more apps)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-display mb-8 text-brand-dark dark:text-brand-light text-center">
            What You Can Expect
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                Exceptional Design
              </h3>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                Thoughtful UX and attention to detail in every screen.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                Lightning Fast
              </h3>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                Optimized for performance and instant loading times.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                Privacy First
              </h3>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                Your data is yours. No sketchy tracking or selling data.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
              <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                Cross-Platform
              </h3>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                Native iOS and Android apps using React Native.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6 text-center">
        <Link href="/" className="btn-warm">
          Back Home
        </Link>
      </section>
    </main>
  );
}
