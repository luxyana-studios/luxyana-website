'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function Contact() {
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
                className="text-brand-primary dark:text-brand-secondary font-medium text-sm tracking-wide"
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
          <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">Say Hello</p>
          <h1 className="text-5xl md:text-6xl font-display mb-6 text-brand-dark dark:text-brand-light">
            Get In Touch
          </h1>
          <p className="text-lg text-earth-stone dark:text-brand-muted leading-relaxed">
            We&apos;d love to hear from you. Connect with us on social media, via email, or subscribe to our newsletter.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6 mb-10">
            {/* Newsletter */}
            <div className="card-organic">
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                Newsletter
              </h2>
              <p className="text-earth-stone dark:text-brand-muted text-sm leading-relaxed mb-5">
                Get monthly updates on new apps, learnings, and progress toward 10,000 users.
              </p>
              <form className="space-y-3">
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 rounded-xl border border-earth-sand dark:border-brand-muted/20 bg-brand-light/50 dark:bg-brand-dark/50 text-brand-dark dark:text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-secondary/50 placeholder:text-earth-stone/50"
                />
                <button
                  type="submit"
                  className="w-full btn-warm"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Social Media */}
            <div className="card-organic">
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-5">
                <svg className="w-6 h-6 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                </svg>
              </div>
              <h2 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                Follow Us
              </h2>
              <p className="text-earth-stone dark:text-brand-muted text-sm leading-relaxed mb-5">
                Connect with us on social media for daily updates and behind-the-scenes content.
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-warm text-center"
                >
                  Follow on Twitter
                </a>
                <a
                  href="https://github.com/luxyana-studios"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-warm text-center"
                >
                  Follow on GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Direct Email */}
          <div className="p-10 rounded-3xl bg-gradient-to-br from-brand-primary/10 to-brand-secondary/10 border border-brand-secondary/20 mb-10 text-center">
            <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">
              Direct Email
            </h2>
            <p className="text-earth-stone dark:text-brand-muted mb-6 leading-relaxed">
              For inquiries, partnerships, or just to say hello:
            </p>
            <a
              href="mailto:hello@luxyana.com"
              className="btn-warm inline-block"
            >
              hello@luxyana.com
            </a>
          </div>

          {/* Resources */}
          <div className="card-organic">
            <h2 className="text-xl font-display mb-6 text-brand-dark dark:text-brand-light">
              Resources
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://github.com/luxyana-studios/luxyana-business-plan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-5 rounded-xl border border-earth-sand/60 dark:border-brand-muted/10 hover:border-brand-secondary/40 hover:bg-brand-secondary/5 transition-all duration-300 text-center group"
              >
                <div className="font-display text-brand-primary dark:text-brand-secondary mb-2 group-hover:scale-105 transition-transform">
                  Business Plan
                </div>
                <p className="text-xs text-earth-stone dark:text-brand-muted">
                  See our Year 1 goals and strategy
                </p>
              </a>
              <Link
                href="/"
                className="p-5 rounded-xl border border-earth-sand/60 dark:border-brand-muted/10 hover:border-brand-secondary/40 hover:bg-brand-secondary/5 transition-all duration-300 text-center group"
              >
                <div className="font-display text-brand-primary dark:text-brand-secondary mb-2 group-hover:scale-105 transition-transform">
                  Homepage
                </div>
                <p className="text-xs text-earth-stone dark:text-brand-muted">
                  Back to home
                </p>
              </Link>
              <Link
                href="/apps"
                className="p-5 rounded-xl border border-earth-sand/60 dark:border-brand-muted/10 hover:border-brand-secondary/40 hover:bg-brand-secondary/5 transition-all duration-300 text-center group"
              >
                <div className="font-display text-brand-primary dark:text-brand-secondary mb-2 group-hover:scale-105 transition-transform">
                  Our Apps
                </div>
                <p className="text-xs text-earth-stone dark:text-brand-muted">
                  See what we&apos;re building
                </p>
              </Link>
              <Link
                href="/blog"
                className="p-5 rounded-xl border border-earth-sand/60 dark:border-brand-muted/10 hover:border-brand-secondary/40 hover:bg-brand-secondary/5 transition-all duration-300 text-center group"
              >
                <div className="font-display text-brand-primary dark:text-brand-secondary mb-2 group-hover:scale-105 transition-transform">
                  Blog
                </div>
                <p className="text-xs text-earth-stone dark:text-brand-muted">
                  Read our updates
                </p>
              </Link>
            </div>
          </div>

          {/* Legal Links */}
          <div className="mt-12 text-center">
            <div className="flex gap-6 justify-center text-sm">
              <Link
                href="/privacy"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <span className="text-earth-sand dark:text-brand-muted/30">·</span>
              <Link
                href="/terms"
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
