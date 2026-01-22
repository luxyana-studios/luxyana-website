'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';
import { motion } from 'framer-motion';

// Animation variants - reusable animation configs
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};


const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15 // Each child animates 0.15s after the previous
    }
  }
};

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation - Warm & Minimal */}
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
                className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide"
              >
                Contact
              </Link>
            </div>
            <MobileMenu />
          </div>
        </div>
      </nav>

      {/* Hero Section - Serene & Inviting */}
      <section className="relative pt-40 pb-32 px-6 min-h-[80vh] flex items-center">
        <motion.div
          className="max-w-4xl mx-auto text-center relative z-10"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.p
            className="text-brand-secondary dark:text-brand-secondary/80 text-sm tracking-[0.2em] uppercase mb-6 font-medium"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            Indie App Studio
          </motion.p>
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-display mb-8 text-brand-dark dark:text-brand-light leading-[1.1] tracking-tight"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            Crafting apps with
            <span className="block text-gradient-warm mt-2">care & intention</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-earth-stone dark:text-brand-muted mb-12 max-w-2xl mx-auto leading-relaxed"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            We build thoughtful, ethical apps that bring genuine value to your daily life.
            Quality over quantity, always.
          </motion.p>
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <Link href="/about" className="btn-warm">
              Discover Our Story
            </Link>
            <Link href="/contact" className="btn-outline-warm">
              Stay Connected
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Values Section - Organic Cards */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-4">Our Philosophy</p>
            <h2 className="text-4xl md:text-5xl font-display text-brand-dark dark:text-brand-light">
              Why Luxyana
            </h2>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {/* Value 1 */}
            <motion.div className="card-organic group" variants={fadeUp} transition={{ duration: 0.5 }}>
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-6 group-hover:bg-brand-secondary/30 transition-colors duration-500">
                <svg className="w-6 h-6 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                Quality First
              </h3>
              <p className="text-earth-stone dark:text-brand-muted leading-relaxed">
                No compromises on experience. Every detail is considered, every interaction refined.
              </p>
            </motion.div>

            {/* Value 2 */}
            <motion.div className="card-organic group" variants={fadeUp} transition={{ duration: 0.5 }}>
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-6 group-hover:bg-brand-secondary/30 transition-colors duration-500">
                <svg className="w-6 h-6 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                Ethical & Mindful
              </h3>
              <p className="text-earth-stone dark:text-brand-muted leading-relaxed">
                Thoughtful use of technology. Your privacy and wellbeing come before metrics.
              </p>
            </motion.div>

            {/* Value 3 */}
            <motion.div className="card-organic group" variants={fadeUp} transition={{ duration: 0.5 }}>
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center mb-6 group-hover:bg-brand-secondary/30 transition-colors duration-500">
                <svg className="w-6 h-6 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
                </svg>
              </div>
              <h3 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                Genuine Solutions
              </h3>
              <p className="text-earth-stone dark:text-brand-muted leading-relaxed">
                Apps built for real needs. We solve problems that matter to people&apos;s lives.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Apps Preview - Warm & Inviting */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-4">What We&apos;re Building</p>
            <h2 className="text-4xl md:text-5xl font-display text-brand-dark dark:text-brand-light">
              Our Apps
            </h2>
          </motion.div>
          <motion.div
            className="grid md:grid-cols-2 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div
              className="p-10 rounded-3xl bg-gradient-to-br from-brand-primary/90 to-earth-moss/90 text-brand-light relative overflow-hidden group"
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              <div className="relative z-10">
                <span className="text-sm tracking-wider opacity-80 uppercase">Coming Soon</span>
                <h3 className="text-3xl font-display mt-2 mb-4">First Creation</h3>
                <p className="opacity-90 leading-relaxed mb-6">
                  Something special in Learning & Entertainment. Arriving Month 3, 2026.
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse"></span>
                  <span className="opacity-80">In Development</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="p-10 rounded-3xl bg-earth-sand/50 dark:bg-brand-dark/60 border border-earth-sand dark:border-brand-muted/20 group"
              variants={fadeUp}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm tracking-wider text-brand-primary dark:text-brand-secondary uppercase">Year One</span>
              <h3 className="text-3xl font-display mt-2 mb-4 text-brand-dark dark:text-brand-light">
                More to Come
              </h3>
              <p className="text-earth-stone dark:text-brand-muted leading-relaxed mb-6">
                Six thoughtfully crafted apps planned. Each one made with the same care and attention.
              </p>
              <Link
                href="/apps"
                className="inline-flex items-center gap-2 text-brand-primary dark:text-brand-secondary hover:gap-3 transition-all duration-300 text-sm font-medium"
              >
                View Roadmap
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section - Warm & Welcoming */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="p-12 md:p-16 rounded-3xl bg-gradient-to-br from-brand-primary to-brand-primary/80 text-brand-light text-center relative overflow-hidden"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-secondary/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-display mb-4">Join Our Journey</h2>
              <p className="text-lg opacity-90 mb-10 max-w-lg mx-auto leading-relaxed">
                Be the first to know when we launch. No spam, just meaningful updates.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-4 rounded-full text-brand-dark bg-brand-light/95 focus:outline-none focus:ring-2 focus:ring-brand-secondary placeholder:text-earth-stone/60"
                  required
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-brand-secondary text-brand-dark rounded-full font-medium hover:bg-brand-accent hover:text-brand-light transition-all duration-300 active:scale-[0.98]"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer - Clean & Warm */}
      <footer className="py-16 px-6 border-t border-earth-sand/40 dark:border-brand-muted/10">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <Image
                  src="/panda.jpeg"
                  alt="Luxyana"
                  width={32}
                  height={32}
                  className="w-8 h-8 rounded-full"
                />
                <span className="text-lg font-display text-brand-primary">Luxyana</span>
              </Link>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                Quality indie apps crafted with care.
              </p>
            </div>
            <div>
              <h4 className="text-brand-dark dark:text-brand-light font-medium mb-4 text-sm tracking-wide">Product</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/apps" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    Apps
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    About
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-brand-dark dark:text-brand-light font-medium mb-4 text-sm tracking-wide">Community</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a href="https://twitter.com/luxyana" target="_blank" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://github.com/luxyana-studios" target="_blank" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    GitHub
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-brand-dark dark:text-brand-light font-medium mb-4 text-sm tracking-wide">Legal</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link href="/privacy" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-earth-sand/30 dark:border-brand-muted/10 text-center">
            <p className="text-sm text-earth-stone dark:text-brand-muted">
              &copy; 2026 Luxyana. Made with intention.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
