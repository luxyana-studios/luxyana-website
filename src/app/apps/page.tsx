'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';
import { useState, useEffect } from 'react';

const pandaQuotes = [
  {
    text: 'In the stillness between bamboo stalks, find the space where wisdom grows.',
    author: 'Red Panda Philosopher',
  },
  {
    text: 'The forest does not hurry, yet everything is accomplished in its season.',
    author: 'Red Panda Philosopher',
  },
  {
    text: 'Climb slowly. The view from the top matters less than what you notice on the way.',
    author: 'Red Panda Philosopher',
  },
];

export default function Apps() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setQuoteIndex((i) => (i + 1) % pandaQuotes.length);
        setFading(false);
      }, 500);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const upcomingApps = [
    {
      name: 'App 2',
      category: 'Learning',
      description: 'Launching Month 4 — Continuing our learning-focused mission',
    },
    {
      name: 'App 3',
      category: 'Productivity',
      description: 'Launching Month 5 — Expanding into productivity tools',
    },
    {
      name: 'App 4',
      category: 'Entertainment',
      description: 'Launching Month 7 — Deeper entertainment experience',
    },
    {
      name: 'App 5',
      category: 'Learning',
      description: 'Launching Month 10 — Advanced learning platform',
    },
    {
      name: 'App 6',
      category: 'Community',
      description: 'Launching Month 12 — Community & social features',
    },
  ];

  const categoryIcons: Record<string, React.ReactNode> = {
    Learning: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    Productivity: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    Entertainment: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    Community: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  };

  return (
    <main className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-brand-light/70 dark:bg-brand-dark/70 backdrop-blur-md z-50 border-b border-earth-sand/40 dark:border-brand-muted/10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-300">
            <Image src="/panda.jpeg" alt="Luxyana" width={44} height={44} className="w-11 h-11 rounded-full ring-2 ring-brand-secondary/30" />
            <span className="text-xl font-display text-brand-primary tracking-tight">Luxyana</span>
          </Link>
          <div className="flex gap-8 items-center">
            <div className="hidden md:flex gap-10">
              <Link href="/about" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide">About</Link>
              <Link href="/apps" className="text-brand-primary dark:text-brand-secondary font-medium text-sm tracking-wide">Apps</Link>
              <Link href="/blog" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide">Blog</Link>
              <Link href="/contact" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide">Contact</Link>
            </div>
            <MobileMenu />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-40 pb-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">What We&apos;re Building</p>
          <h1 className="text-5xl md:text-6xl font-display mb-6 text-brand-dark dark:text-brand-light">Our Apps</h1>
          <p className="text-lg text-earth-stone dark:text-brand-muted max-w-2xl mx-auto leading-relaxed">
            We&apos;re building 6 quality-first, ethical apps in Year 1. Coming to iOS and Android.
          </p>
        </div>
      </section>

      {/* ── Panda Quotes — Featured App ── */}
      <section className="pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section label */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-earth-sand/60 dark:to-brand-muted/20" />
            <p className="text-xs tracking-[0.2em] uppercase text-brand-secondary font-medium">App 1 · Now Live</p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-earth-sand/60 dark:to-brand-muted/20" />
          </div>

          {/* Featured card */}
          <div className="relative overflow-hidden rounded-[2.5rem] border border-earth-sand/50 dark:border-brand-muted/10 bg-gradient-to-br from-brand-light via-earth-sand/40 to-earth-sand/70 dark:from-brand-dark dark:via-brand-dark dark:to-brand-dark/80">

            {/* Ambient glow blobs */}
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-20 animate-breathe-slow pointer-events-none bg-brand-accent blur-3xl" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full opacity-15 animate-breathe-delayed pointer-events-none bg-brand-secondary blur-3xl" />

            {/* Decorative bamboo lines */}
            <svg className="absolute top-0 right-0 w-48 h-full opacity-[0.035] pointer-events-none" viewBox="0 0 200 400" fill="none" preserveAspectRatio="xMaxYMid slice">
              <line x1="40" y1="0" x2="40" y2="400" stroke="#8B7355" strokeWidth="12" />
              <line x1="41" y1="60" x2="95" y2="60" stroke="#8B7355" strokeWidth="8" />
              <line x1="41" y1="160" x2="95" y2="160" stroke="#8B7355" strokeWidth="8" />
              <line x1="41" y1="280" x2="95" y2="280" stroke="#8B7355" strokeWidth="8" />
              <line x1="120" y1="0" x2="120" y2="400" stroke="#8B7355" strokeWidth="10" />
              <line x1="121" y1="100" x2="170" y2="100" stroke="#8B7355" strokeWidth="6" />
              <line x1="121" y1="220" x2="170" y2="220" stroke="#8B7355" strokeWidth="6" />
              <line x1="121" y1="340" x2="170" y2="340" stroke="#8B7355" strokeWidth="6" />
            </svg>

            <div className="relative grid md:grid-cols-[1fr_auto] gap-0">
              {/* ── Left: Info panel ── */}
              <div className="p-10 md:p-14 flex flex-col justify-center">
                {/* Live badge */}
                <div className="inline-flex items-center gap-2 mb-8 self-start">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                  </span>
                  <span className="text-xs tracking-[0.18em] uppercase font-medium text-earth-moss dark:text-brand-secondary">
                    Available on iOS &amp; Android
                  </span>
                </div>

                {/* App icon + name */}
                <div className="flex items-center gap-5 mb-6">
                  <div className="w-[72px] h-[72px] rounded-[18px] overflow-hidden ring-2 ring-brand-secondary/40 shadow-lg flex-shrink-0">
                    <Image src="/panda.jpeg" alt="Panda Quotes icon" width={72} height={72} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h2 className="text-4xl font-display text-brand-dark dark:text-brand-light leading-none">
                      Panda Quotes
                    </h2>
                    <p className="text-sm text-brand-secondary mt-1.5 tracking-wide">Mindfulness &middot; Daily Wisdom</p>
                  </div>
                </div>

                <p className="text-[15px] text-earth-stone dark:text-brand-muted leading-relaxed mb-8 max-w-md">
                  Wisdom packed, panda-themed quotes delivered daily to your phone. Pause, breathe, and carry a thought with you — guided by a red panda philosopher who knows the bamboo trails of the mind.
                </p>

                {/* Quote preview card */}
                <div className="relative mb-8 rounded-2xl overflow-hidden border border-earth-sand/60 dark:border-brand-muted/10">
                  <div className="bg-white/70 dark:bg-brand-dark/50 backdrop-blur-sm p-6">
                    <div
                      className="transition-all duration-500 ease-in-out"
                      style={{ opacity: fading ? 0 : 1, transform: fading ? 'translateY(6px)' : 'translateY(0)' }}
                    >
                      <p className="text-[13px] leading-[1.7] text-brand-dark dark:text-brand-light font-display italic">
                        &ldquo;{pandaQuotes[quoteIndex].text}&rdquo;
                      </p>
                      <p className="text-[11px] text-earth-stone dark:text-brand-muted mt-3">
                        — {pandaQuotes[quoteIndex].author}
                      </p>
                    </div>
                  </div>
                  {/* Quote dots */}
                  <div className="flex gap-1.5 justify-center pb-4 bg-white/70 dark:bg-brand-dark/50">
                    {pandaQuotes.map((_, i) => (
                      <div
                        key={i}
                        className={`rounded-full h-1.5 transition-all duration-500 ${i === quoteIndex ? 'bg-brand-secondary' : 'bg-earth-sand'}`}
                        style={{ width: i === quoteIndex ? '20px' : '6px' }}
                      />
                    ))}
                  </div>
                </div>

                {/* Store buttons */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://apps.apple.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium transition-all duration-300 hover:opacity-80 hover:-translate-y-0.5 active:translate-y-0 bg-brand-dark dark:bg-brand-light text-brand-light dark:text-brand-dark"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                    App Store
                  </a>
                  <a
                    href="https://play.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-medium border-2 border-brand-primary/30 hover:border-brand-primary text-brand-primary transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M3.18 23.76c.28.15.59.21.91.17l12.44-7.19-2.78-2.78L3.18 23.76zM20.77 9.29c-.45-.39-9.88-5.71-10.39-6-.51-.29-1.05-.31-1.53-.04L2.03 7.4l8.56 8.56 10.18-5.88c.4-.23.64-.61.64-1.04 0-.43-.24-.52-.64-.75zM2.02 8.54C1.55 8.82 1.25 9.32 1.25 9.88v14.24c0 .56.3 1.06.77 1.34l.09.05 7.97-7.97V8.49L2.02 8.54zM21.48 14.07l-2.73 1.58-2.98-2.98 2.98-2.98 2.74 1.58c.78.45.78 1.35-.01 1.8z" />
                    </svg>
                    Google Play
                  </a>
                </div>
              </div>

              {/* ── Right: Phone mockup ── */}
              <div className="relative flex items-center justify-center px-8 pb-10 md:pb-0 md:pr-14 md:py-14">
                {/* Glow behind phone */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-48 h-80 rounded-full opacity-30 bg-brand-accent blur-3xl" />
                </div>

                {/* Phone shell */}
                <div className="relative flex-shrink-0 shadow-2xl rounded-[36px] border-[7px] border-brand-dark dark:border-brand-muted/40 bg-brand-dark overflow-hidden w-[200px] h-[400px]">
                  {/* Dynamic island */}
                  <div className="flex justify-center pt-2.5 pb-1 bg-brand-dark">
                    <div className="w-14 h-3.5 rounded-full bg-black/60" />
                  </div>

                  {/* App screen — terracotta accent, mirroring app's brandAccent */}
                  <div className="relative flex flex-col items-center justify-center gap-3 px-4 pb-5 bg-gradient-to-b from-brand-accent via-earth-clay to-earth-clay/80"
                    style={{ height: 'calc(100% - 36px)' }}>
                    {/* Decorative circles matching app style */}
                    <div className="absolute top-0 right-0 w-28 h-28 rounded-full bg-white/[0.08] translate-x-8 -translate-y-8 pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/[0.06] -translate-x-6 translate-y-6 pointer-events-none" />

                    {/* Panda circle */}
                    <div className="rounded-full overflow-hidden shadow-lg ring-2 ring-white/30 w-[72px] h-[72px]">
                      <Image src="/panda.jpeg" alt="Red Panda" width={72} height={72} className="w-full h-full object-cover" />
                    </div>

                    {/* Quote card */}
                    <div className="w-full rounded-2xl p-3 bg-brand-light">
                      <div className="transition-all duration-500" style={{ opacity: fading ? 0 : 1 }}>
                        <p className="text-[7.5px] italic leading-[1.5] text-center font-display text-brand-dark">
                          &ldquo;{pandaQuotes[quoteIndex].text.length > 70
                            ? pandaQuotes[quoteIndex].text.slice(0, 68) + '…'
                            : pandaQuotes[quoteIndex].text}&rdquo;
                        </p>
                        <p className="text-[6px] text-center mt-1.5 text-earth-stone">
                          — Red Panda Philosopher
                        </p>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="w-full space-y-1.5">
                      <div className="w-full rounded-full py-2 text-center text-[7.5px] font-bold bg-brand-light text-brand-dark">
                        I&apos;ll sit with this
                      </div>
                      <div className="w-full rounded-full py-2 text-center text-[7.5px] bg-white/20 text-brand-light">
                        Ask another question
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating bubbles */}
                <div className="absolute top-8 right-4 w-7 h-7 rounded-full bg-brand-secondary/40 animate-breathe-slow hidden md:block" />
                <div className="absolute bottom-16 left-2 w-4 h-4 rounded-full bg-brand-accent/50 animate-breathe hidden md:block" />
                <div className="absolute top-1/2 right-2 w-3 h-3 rounded-full bg-brand-primary/35 animate-breathe-delayed hidden md:block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Upcoming Apps ── */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-earth-sand/60 dark:to-brand-muted/20" />
            <p className="text-xs tracking-[0.2em] uppercase text-earth-stone dark:text-brand-muted font-medium">Coming Next</p>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-earth-sand/60 dark:to-brand-muted/20" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {upcomingApps.map((app, index) => (
              <div key={index} className="card-organic group">
                <div className="w-10 h-10 rounded-full bg-brand-secondary/15 flex items-center justify-center mb-5 text-earth-moss group-hover:bg-brand-secondary/25 transition-colors duration-500">
                  {categoryIcons[app.category]}
                </div>
                <h3 className="text-lg font-display mb-1.5 text-brand-dark dark:text-brand-light">{app.name}</h3>
                <p className="text-xs text-brand-primary dark:text-brand-secondary mb-3 tracking-wide">{app.category}</p>
                <p className="text-earth-stone dark:text-brand-muted text-sm leading-relaxed mb-5">{app.description}</p>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-accent animate-pulse" />
                  <span className="text-xs text-earth-stone dark:text-brand-muted">Coming Soon</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-organic">
            <h2 className="text-2xl font-display mb-8 text-brand-dark dark:text-brand-light">Launch Timeline</h2>
            <div className="space-y-6">
              <div className="flex gap-6 items-start">
                <div className="w-24 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">Month 3</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="text-xs text-green-600 dark:text-green-400 font-medium tracking-wide">Live</span>
                  </div>
                  <p className="text-earth-stone dark:text-brand-muted text-sm">Panda Quotes launches on iOS &amp; Android</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-24 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">Months 4–6</div>
                <div className="flex-1">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary/70 mb-2" />
                  <p className="text-earth-stone dark:text-brand-muted text-sm">Apps 2–3 launch (2 more apps)</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="w-24 flex-shrink-0 text-sm font-medium text-brand-primary dark:text-brand-secondary">Months 7–12</div>
                <div className="flex-1">
                  <div className="w-3 h-3 rounded-full bg-brand-secondary/40 mb-2" />
                  <p className="text-earth-stone dark:text-brand-muted text-sm">Apps 4–6 launch (3 more apps)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What to Expect ── */}
      <section className="pb-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-display mb-8 text-brand-dark dark:text-brand-light text-center">What You Can Expect</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />,
                title: 'Exceptional Design',
                desc: 'Thoughtful UX and attention to detail in every screen.',
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
                title: 'Lightning Fast',
                desc: 'Optimized for performance and instant loading times.',
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />,
                title: 'Privacy First',
                desc: 'Your data is yours. No sketchy tracking or selling data.',
              },
              {
                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />,
                title: 'Cross-Platform',
                desc: 'Native iOS and Android apps using React Native.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
                <div className="w-10 h-10 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-4">
                  <svg className="w-5 h-5 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">{icon}</svg>
                </div>
                <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">{title}</h3>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 px-6 text-center">
        <Link href="/" className="btn-warm">Back Home</Link>
      </section>
    </main>
  );
}
