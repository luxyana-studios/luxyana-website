'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function Blog() {
  const posts = [
    {
      title: "Why We're Building Apps",
      excerpt:
        "After 3 years of professional development, we decided to build our own products. Here's why.",
      date: 'Coming Soon',
      slug: 'why-we-are-building-apps',
      readTime: '5 min read',
    },
    {
      title: "Our First App: What We're Learning",
      excerpt:
        'Building our first app taught us a lot about users, design, and what it takes to ship quality.',
      date: 'Coming Soon',
      slug: 'first-app-learnings',
      readTime: '7 min read',
    },
    {
      title: 'Ethical Indie App Development',
      excerpt:
        "How we're approaching app development with ethics at the forefront, not as an afterthought.",
      date: 'Coming Soon',
      slug: 'ethical-indie-development',
      readTime: '8 min read',
    },
    {
      title: "The Indie Developer's Playbook",
      excerpt:
        'Strategic decisions we made to bootstrap 6 apps in Year 1 without external funding.',
      date: 'Coming Soon',
      slug: 'indie-developer-playbook',
      readTime: '10 min read',
    },
  ];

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
                className="text-brand-primary dark:text-brand-secondary font-medium text-sm tracking-wide"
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
          <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">Our Journal</p>
          <h1 className="text-5xl md:text-6xl font-display mb-6 text-brand-dark dark:text-brand-light">
            Blog
          </h1>
          <p className="text-lg text-earth-stone dark:text-brand-muted leading-relaxed">
            Follow our journey building 6 apps in Year 1. We share learnings, challenges, and wins.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto space-y-6">
          {posts.map((post, index) => (
            <article
              key={index}
              className="card-organic group cursor-pointer"
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-4">
                <h2 className="text-xl font-display text-brand-dark dark:text-brand-light group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors duration-300">
                  {post.title}
                </h2>
                <span className="text-xs font-medium px-3 py-1 bg-brand-secondary/20 text-brand-primary dark:text-brand-secondary rounded-full whitespace-nowrap self-start">
                  {post.date}
                </span>
              </div>
              <p className="text-earth-stone dark:text-brand-muted leading-relaxed mb-4">
                {post.excerpt}
              </p>
              <div className="flex gap-4 items-center text-sm">
                <span className="text-earth-stone/70 dark:text-brand-muted/70">
                  {post.readTime}
                </span>
                <span className="text-brand-primary dark:text-brand-secondary font-medium group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1">
                  Read More
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="p-12 rounded-3xl bg-gradient-to-br from-brand-primary to-earth-moss text-brand-light text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl font-display mb-4">Stay Updated</h2>
              <p className="mb-8 opacity-90 leading-relaxed max-w-md mx-auto">
                Subscribe to our newsletter to get updates about new apps, blog posts, and our journey.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="flex-1 px-5 py-4 rounded-full text-brand-dark bg-brand-light/95 focus:outline-none focus:ring-2 focus:ring-brand-secondary placeholder:text-earth-stone/60"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-brand-secondary text-brand-dark rounded-full font-medium hover:bg-brand-accent hover:text-brand-light transition-all duration-300"
                >
                  Subscribe
                </button>
              </form>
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
