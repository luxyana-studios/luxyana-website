'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function About() {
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
                className="text-brand-primary dark:text-brand-secondary font-medium text-sm tracking-wide"
              >
                About
              </Link>
              <Link
                href="/apps"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide"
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
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">
            Our Story
          </p>
          <h1 className="text-5xl md:text-6xl font-display mb-6 text-brand-dark dark:text-brand-light leading-[1.1]">
            About Luxyana
          </h1>
          <p className="text-lg text-earth-stone dark:text-brand-muted leading-relaxed max-w-2xl mx-auto">
            Two developers on a mission to create meaningful, ethical software
            that genuinely helps people.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-organic mb-12">
            <h2 className="text-3xl font-display mb-6 text-brand-dark dark:text-brand-light">
              How It Started
            </h2>
            <div className="space-y-4 text-earth-stone dark:text-brand-muted leading-relaxed">
              <p>
                David and Alvaro are experienced React Native developers who
                decided now is the right moment to build their own products.
              </p>
              <p>
                After 3 years of professional development, we realized that the
                best way to create products we truly believe in is to own them
                ourselves.
              </p>
              <p>
                Luxyana was born from a passion for quality, ethics in
                technology, and creating apps that genuinely solve real
                problems.
              </p>
            </div>
          </div>

          {/* Mission */}
          <div className="p-10 rounded-3xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 border border-brand-secondary/20 mb-12">
            <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">
              Our Mission
            </h2>
            <p className="text-xl font-display text-brand-primary dark:text-brand-secondary leading-relaxed">
              Build lovable, ethical, quality-first indie apps that make a real
              difference in people&apos;s lives.
            </p>
          </div>

          {/* Team */}
          <div className="mb-12">
            <h2 className="text-3xl font-display mb-8 text-brand-dark dark:text-brand-light text-center">
              Meet the Team
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card-organic text-center">
                <div className="w-16 h-16 rounded-full bg-brand-secondary/20 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-earth-moss"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-display mb-2 text-brand-dark dark:text-brand-light">
                  David
                </h3>
                <p className="text-brand-primary dark:text-brand-secondary text-sm mb-3">
                  Co-founder, Developer
                </p>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  3 years React Native. Full-stack: Frontend, Backend, DevOps.
                  Architecture enthusiast.
                </p>
              </div>
              <div className="card-organic text-center">
                <div className="w-16 h-16 rounded-full bg-brand-secondary/20 flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-earth-moss"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-display mb-2 text-brand-dark dark:text-brand-light">
                  Alvaro
                </h3>
                <p className="text-brand-primary dark:text-brand-secondary text-sm mb-3">
                  Co-founder, Developer
                </p>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  3 years React Native. Full-stack: Frontend, Backend, DevOps.
                  Product thinker.
                </p>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="mb-12">
            <h2 className="text-3xl font-display mb-8 text-brand-dark dark:text-brand-light text-center">
              Our Values
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
                <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                  Quality First
                </h3>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  No compromises on UX, performance, or reliability.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
                <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                  Ethical & Responsible
                </h3>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  Thoughtful use of technology. Respect user privacy.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
                <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                  Problem-Solving
                </h3>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  Build for real problems. Focus on genuine value.
                </p>
              </div>
              <div className="p-6 rounded-2xl bg-earth-sand/30 dark:bg-brand-dark/40">
                <h3 className="font-display text-lg mb-2 text-brand-dark dark:text-brand-light">
                  Indie Spirit
                </h3>
                <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                  Authentic, long-term thinking. Build what we&apos;re proud of.
                </p>
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="btn-warm text-center">
              Back Home
            </Link>
            <a
              href="https://github.com/luxyana-studios/luxyana-business-plan"
              target="_blank"
              className="btn-outline-warm text-center"
            >
              View Business Plan
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
