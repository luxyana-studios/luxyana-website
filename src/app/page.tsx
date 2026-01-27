'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

// Animation variants
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0 },
};

const slideInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// Smooth scroll function
const scrollToSection = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Apps data with refined structure
const apps = [
  { name: 'App 1', category: 'Learning', description: 'Learning & entertainment', month: 3, featured: true },
  { name: 'App 2', category: 'Learning', description: 'Continuing our learning mission', month: 4, featured: false },
  { name: 'App 3', category: 'Productivity', description: 'Expanding into productivity', month: 5, featured: false },
  { name: 'App 4', category: 'Entertainment', description: 'Deeper entertainment experience', month: 7, featured: true },
  { name: 'App 5', category: 'Learning', description: 'Advanced learning platform', month: 10, featured: false },
  { name: 'App 6', category: 'Community', description: 'Community & social features', month: 12, featured: true },
];

// Blog posts data
const posts = [
  {
    title: "Why We're Building Apps",
    excerpt: "After 3 years of professional development, we decided to build our own products.",
    readTime: '5 min',
    tag: 'Origins'
  },
  {
    title: "Our First App: Learnings",
    excerpt: 'What building our first app taught us about users, design, and shipping quality.',
    readTime: '7 min',
    tag: 'Product'
  },
  {
    title: 'Ethical Indie Development',
    excerpt: "Approaching app development with ethics at the forefront, not as an afterthought.",
    readTime: '8 min',
    tag: 'Values'
  },
];

// Values data
const values = [
  {
    title: 'Quality First',
    description: 'No compromises on experience. Every detail considered, every interaction refined.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
  {
    title: 'Ethical & Mindful',
    description: 'Thoughtful use of technology. Your privacy and wellbeing come before metrics.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
  },
  {
    title: 'Genuine Solutions',
    description: 'Apps built for real needs. We solve problems that matter to people\'s lives.',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707" />
      </svg>
    ),
  },
];

export default function Home() {
  const heroRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 767px)');
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <main className="min-h-screen scroll-smooth overflow-x-hidden">
      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Background Decorations - desktop only (mobile uses layout.tsx gradient) */}
      <div className="hidden md:block fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-secondary/[0.07] rounded-full blur-[120px] animate-breathe-slow" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-accent/[0.05] rounded-full blur-[100px] animate-breathe-delayed" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-brand-light/80 dark:bg-brand-dark/80 md:bg-brand-light/60 md:dark:bg-brand-dark/60 backdrop-blur-md md:backdrop-blur-xl z-50 border-b border-earth-sand/20 dark:border-brand-muted/5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-4 flex justify-between items-center">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity duration-500"
          >
            <Image
              src="/panda.jpeg"
              alt="Luxyana"
              width={40}
              height={40}
              className="w-10 h-10 rounded-full ring-2 ring-brand-secondary/20 ring-offset-2 ring-offset-brand-light dark:ring-offset-brand-dark"
            />
            <span className="text-xl font-display text-brand-primary tracking-tight">
              Luxyana
            </span>
          </button>
          <div className="hidden md:flex items-center gap-1">
            {['About', 'Apps', 'Blog', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="px-5 py-2 text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 text-sm tracking-wide rounded-full hover:bg-brand-primary/5"
              >
                {item}
              </button>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
            aria-label="Toggle menu"
          >
            <span className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-brand-dark/30 z-40 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile menu */}
      <div
        className={`fixed top-[73px] left-0 right-0 bg-brand-light/95 dark:bg-brand-dark/95 backdrop-blur-md z-50 md:hidden transition-all duration-300 ease-in-out border-b border-earth-sand/40 dark:border-brand-muted/10 ${
          menuOpen ? 'opacity-100 visible h-screen' : 'opacity-0 invisible h-0'
        }`}
      >
        <div className="flex flex-col gap-8 px-6 py-12">
          {['About', 'Apps', 'Blog', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setMenuOpen(false);
                scrollToSection(item.toLowerCase());
              }}
              className="text-left text-brand-dark dark:text-brand-light hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 font-display text-2xl"
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════════════════
          HERO SECTION - Asymmetric Editorial Layout
      ═══════════════════════════════════════════════════════════════════════════ */}
      <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center pt-24 pb-16 px-6 lg:px-8">
        <motion.div
          className="max-w-6xl mx-auto w-full relative z-10"
          style={isMobile ? undefined : { opacity: heroOpacity, y: heroY }}
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left column - Main content */}
            <motion.div
              className="lg:col-span-7 lg:pr-8"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.div variants={fadeUp} transition={{ duration: 0.7 }}>
                <span className="label-editorial mb-8 block">
                  Indie App Studio
                </span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-display text-brand-dark dark:text-brand-light leading-[0.95] tracking-tight mb-8"
                variants={fadeUp}
                transition={{ duration: 0.7 }}
              >
                Crafting apps
                <br />
                with <span className="text-editorial text-gradient-warm">care</span>
              </motion.h1>

              <motion.p
                className="text-lg lg:text-xl text-earth-stone dark:text-brand-muted max-w-xl leading-relaxed mb-10"
                variants={fadeUp}
                transition={{ duration: 0.7 }}
              >
                We build thoughtful, ethical apps that bring genuine value to your daily life.
                <span className="text-brand-primary dark:text-brand-secondary"> Quality over quantity, always.</span>
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                variants={fadeUp}
                transition={{ duration: 0.7 }}
              >
                <button onClick={() => scrollToSection('about')} className="btn-warm">
                  Discover Our Story
                </button>
                <button onClick={() => scrollToSection('contact')} className="btn-outline-warm">
                  Stay Connected
                </button>
              </motion.div>
            </motion.div>

            {/* Right column - Decorative feature */}
            <motion.div
              className="lg:col-span-5 relative"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <div className="relative aspect-square max-w-md mx-auto lg:max-w-none">
                {/* Floating decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {/* Main circle */}
                    <div className="absolute inset-[15%] rounded-full bg-gradient-to-br from-brand-secondary/20 via-brand-secondary/10 to-transparent border border-brand-secondary/20 animate-float" />

                    {/* Secondary circle */}
                    <div className="absolute top-0 right-0 w-1/2 h-1/2 rounded-full bg-gradient-to-br from-brand-accent/15 to-transparent border border-brand-accent/15 animate-float-reverse" />

                    {/* Stats cards */}
                    <motion.div
                      className="absolute bottom-[20%] left-0 p-5 rounded-2xl bg-brand-light/95 dark:bg-brand-dark/95 md:bg-brand-light/90 md:dark:bg-brand-dark/90 md:backdrop-blur-sm border border-earth-sand/40 dark:border-brand-muted/10 shadow-xl"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8, duration: 0.6 }}
                    >
                      <p className="text-3xl font-display text-brand-primary mb-1">6</p>
                      <p className="text-xs text-earth-stone dark:text-brand-muted tracking-wide">Apps in Year 1</p>
                    </motion.div>

                    <motion.div
                      className="absolute top-[15%] right-0 p-5 rounded-2xl bg-brand-light/95 dark:bg-brand-dark/95 md:bg-brand-light/90 md:dark:bg-brand-dark/90 md:backdrop-blur-sm border border-earth-sand/40 dark:border-brand-muted/10 shadow-xl"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1, duration: 0.6 }}
                    >
                      <p className="text-3xl font-display text-brand-secondary mb-1">10k</p>
                      <p className="text-xs text-earth-stone dark:text-brand-muted tracking-wide">User Goal</p>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <motion.button
            onClick={() => scrollToSection('about')}
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className="text-brand-muted/40 hover:text-brand-primary transition-colors duration-300"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.button>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          ABOUT SECTION - Magazine Editorial Layout
      ═══════════════════════════════════════════════════════════════════════════ */}
      <section id="about" className="relative py-32 lg:py-40 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section header - offset to left */}
          <motion.div
            className="mb-20 lg:mb-28"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span
              className="label-editorial mb-6 block"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Our Story
            </motion.span>
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-display text-brand-dark dark:text-brand-light leading-[1.1] max-w-3xl"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Two developers building
              <span className="text-editorial text-brand-secondary"> meaningful </span>
              software
            </motion.h2>
          </motion.div>

          {/* Editorial grid layout */}
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-24">
            {/* Story - larger column */}
            <motion.div
              className="lg:col-span-7"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideInLeft}
              transition={{ duration: 0.7 }}
            >
              <div className="card-feature">
                <div className="relative z-10">
                  <p className="text-sm text-brand-secondary tracking-[0.15em] uppercase mb-6">How It Started</p>
                  <div className="space-y-5 text-earth-stone dark:text-brand-muted leading-relaxed text-lg">
                    <p>
                      <span className="text-brand-dark dark:text-brand-light font-medium">David and Alvaro</span> are experienced React Native developers who decided now is the right moment to build their own products.
                    </p>
                    <p>
                      After 3 years of professional development, we realized that the best way to create products we truly believe in is to own them ourselves.
                    </p>
                    <p>
                      <span className="text-brand-primary dark:text-brand-secondary">Luxyana</span> was born from a passion for quality, ethics in technology, and creating apps that genuinely solve real problems.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Team cards - smaller column */}
            <motion.div
              className="lg:col-span-5 space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              {/* David */}
              <motion.div
                className="card-organic"
                variants={slideInRight}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-secondary/30 to-brand-secondary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-display text-earth-moss">D</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-display text-brand-dark dark:text-brand-light mb-1">David</h3>
                    <p className="text-sm text-brand-primary dark:text-brand-secondary mb-3">Co-founder & Developer</p>
                    <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                      3 years React Native. Full-stack: Frontend, Backend, DevOps. Architecture enthusiast.
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Alvaro */}
              <motion.div
                className="card-organic"
                variants={slideInRight}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-accent/30 to-brand-accent/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-display text-earth-clay">J</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-display text-brand-dark dark:text-brand-light mb-1">Alvaro</h3>
                    <p className="text-sm text-brand-primary dark:text-brand-secondary mb-3">Co-founder & Developer</p>
                    <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed">
                      3 years React Native. Full-stack: Frontend, Backend, DevOps. Product thinker.
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Mission statement - full width highlight */}
          <motion.div
            className="relative py-16 lg:py-20 mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="line-accent mb-12" />
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-sm text-brand-secondary tracking-[0.2em] uppercase mb-6">Our Mission</p>
              <p className="text-2xl sm:text-3xl lg:text-4xl font-display text-brand-dark dark:text-brand-light leading-snug">
                Build lovable, ethical, quality-first indie apps that make a
                <span className="text-editorial text-gradient-warm"> real difference </span>
                in people&apos;s lives.
              </p>
            </div>
            <div className="line-accent mt-12" />
          </motion.div>

          {/* Values - horizontal cards */}
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="card-organic group"
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <div className="w-12 h-12 rounded-2xl bg-brand-secondary/15 flex items-center justify-center mb-6 text-earth-moss group-hover:bg-brand-secondary/25 transition-colors duration-500">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display mb-3 text-brand-dark dark:text-brand-light">
                  {value.title}
                </h3>
                <p className="text-earth-stone dark:text-brand-muted leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          APPS SECTION - Bento Grid Layout
      ═══════════════════════════════════════════════════════════════════════════ */}
      <section id="apps" className="relative py-32 lg:py-40 px-6 lg:px-8 bg-earth-sand/10 dark:bg-brand-dark/40">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div
            className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-16 lg:mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
              <span className="label-editorial mb-6 block">What We&apos;re Building</span>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display text-brand-dark dark:text-brand-light leading-[1.1]">
                Our Apps
              </h2>
            </motion.div>
            <motion.div
              className="flex items-end"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <p className="text-lg text-earth-stone dark:text-brand-muted leading-relaxed lg:text-right">
                We&apos;re building <span className="text-brand-primary dark:text-brand-secondary font-medium">6 quality-first, ethical apps</span> in Year 1.
                Coming to iOS and Android.
              </p>
            </motion.div>
          </motion.div>

          {/* Bento Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {apps.map((app, index) => (
              <motion.div
                key={index}
                className={`card-organic group relative overflow-hidden ${app.featured ? 'md:row-span-2' : ''}`}
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                {/* Category badge */}
                <div className="flex items-center gap-2 mb-5">
                  <span className="px-3 py-1 text-xs tracking-wide bg-brand-secondary/15 text-earth-moss rounded-full">
                    {app.category}
                  </span>
                  <span className="text-xs text-earth-stone/60 dark:text-brand-muted/60">
                    Month {app.month}
                  </span>
                </div>

                <h3 className="text-2xl font-display mb-3 text-brand-dark dark:text-brand-light">
                  {app.name}
                </h3>

                <p className="text-earth-stone dark:text-brand-muted leading-relaxed mb-6">
                  {app.description}
                </p>

                {/* Status indicator */}
                <div className="flex items-center gap-2 mt-auto">
                  <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
                  <span className="text-xs text-earth-stone dark:text-brand-muted tracking-wide">
                    Coming Soon
                  </span>
                </div>

                {/* Hover decoration */}
                <div className="absolute -bottom-20 -right-20 w-40 h-40 rounded-full bg-brand-secondary/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            ))}
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="mt-16 lg:mt-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <div className="card-feature max-w-3xl mx-auto">
              <div className="relative z-10">
                <p className="text-sm text-brand-secondary tracking-[0.15em] uppercase mb-8 text-center">Launch Timeline</p>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
                  {[
                    { period: 'Month 3', label: 'App 1 launches', active: true },
                    { period: 'Months 4-6', label: 'Apps 2-3 launch', active: false },
                    { period: 'Months 7-12', label: 'Apps 4-6 launch', active: false },
                  ].map((milestone, i) => (
                    <div key={i} className="flex items-center gap-4 sm:flex-col sm:text-center">
                      <div className={`w-3 h-3 rounded-full ${milestone.active ? 'bg-brand-secondary' : 'bg-brand-secondary/40'}`} />
                      <div>
                        <p className="font-medium text-brand-primary dark:text-brand-secondary text-sm">{milestone.period}</p>
                        <p className="text-earth-stone dark:text-brand-muted text-sm">{milestone.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          BLOG SECTION - Magazine List Layout
      ═══════════════════════════════════════════════════════════════════════════ */}
      <section id="blog" className="relative py-32 lg:py-40 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Section header */}
          <motion.div
            className="text-center mb-16 lg:mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span
              className="label-editorial mb-6 block justify-center"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Our Journal
            </motion.span>
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-display text-brand-dark dark:text-brand-light mb-6"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Blog
            </motion.h2>
            <motion.p
              className="text-lg text-earth-stone dark:text-brand-muted max-w-xl mx-auto leading-relaxed"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Follow our journey building 6 apps in Year 1. We share learnings, challenges, and wins.
            </motion.p>
          </motion.div>

          {/* Blog posts - stacked editorial style */}
          <motion.div
            className="space-y-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            {posts.map((post, index) => (
              <motion.article
                key={index}
                className="group cursor-pointer"
                variants={fadeUp}
                transition={{ duration: 0.5 }}
              >
                <div className="py-8 border-b border-earth-sand/40 dark:border-brand-muted/10 hover:border-brand-secondary/40 transition-colors duration-500">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
                    {/* Number/Tag */}
                    <div className="flex items-center gap-4 lg:w-32 flex-shrink-0">
                      <span className="text-4xl font-display text-brand-secondary/40 group-hover:text-brand-secondary transition-colors duration-500">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="px-2 py-1 text-xs bg-brand-secondary/10 text-earth-moss rounded">
                        {post.tag}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-xl lg:text-2xl font-display text-brand-dark dark:text-brand-light group-hover:text-brand-primary dark:group-hover:text-brand-secondary transition-colors duration-300 mb-2">
                        {post.title}
                      </h3>
                      <p className="text-earth-stone dark:text-brand-muted leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-4 lg:w-32 flex-shrink-0 lg:justify-end">
                      <span className="text-sm text-earth-stone/60 dark:text-brand-muted/60">
                        {post.readTime}
                      </span>
                      <span className="text-brand-primary dark:text-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Coming soon overlay */}
                <div className="py-8 border-b border-transparent">
                  <div className="flex justify-center">
                    <span className="text-xs tracking-widest text-brand-secondary/60 uppercase">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          CONTACT SECTION - Split Layout
      ═══════════════════════════════════════════════════════════════════════════ */}
      <section id="contact" className="relative py-32 lg:py-40 px-6 lg:px-8 bg-earth-sand/10 dark:bg-brand-dark/40">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <motion.div
            className="max-w-2xl mb-16 lg:mb-24"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.span
              className="label-editorial mb-6 block"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Say Hello
            </motion.span>
            <motion.h2
              className="text-4xl sm:text-5xl lg:text-6xl font-display text-brand-dark dark:text-brand-light mb-6"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              Get In Touch
            </motion.h2>
            <motion.p
              className="text-lg text-earth-stone dark:text-brand-muted leading-relaxed"
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              We&apos;d love to hear from you. Connect with us on social media, via email, or subscribe to our newsletter.
            </motion.p>
          </motion.div>

          {/* Contact grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Newsletter */}
            <motion.div
              className="card-feature"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={slideInLeft}
              transition={{ duration: 0.6 }}
            >
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-brand-secondary/20 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display mb-3 text-brand-dark dark:text-brand-light">Newsletter</h3>
                <p className="text-earth-stone dark:text-brand-muted leading-relaxed mb-8">
                  Get monthly updates on new apps, learnings, and progress toward 10,000 users.
                </p>
                <form className="space-y-4">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    required
                    className="w-full px-5 py-4 rounded-2xl border border-earth-sand/40 dark:border-brand-muted/10 bg-brand-light/80 dark:bg-brand-dark/80 text-brand-dark dark:text-brand-light focus:outline-none focus:ring-2 focus:ring-brand-secondary/30 focus:border-brand-secondary/50 placeholder:text-earth-stone/40 transition-all duration-300"
                  />
                  <button type="submit" className="w-full btn-warm">
                    Subscribe
                  </button>
                </form>
              </div>
            </motion.div>

            {/* Social + Email */}
            <motion.div
              className="space-y-6"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={staggerContainer}
            >
              {/* Social */}
              <motion.div
                className="card-organic"
                variants={slideInRight}
                transition={{ duration: 0.6 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-brand-secondary/20 flex items-center justify-center mb-6">
                  <svg className="w-7 h-7 text-earth-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-2xl font-display mb-3 text-brand-dark dark:text-brand-light">Follow Us</h3>
                <p className="text-earth-stone dark:text-brand-muted leading-relaxed mb-6">
                  Connect with us on social media for daily updates.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-full border border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-brand-light transition-all duration-300 text-sm font-medium"
                  >
                    Twitter
                  </a>
                  <a
                    href="https://github.com/luxyana-studios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-full border border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-brand-light transition-all duration-300 text-sm font-medium"
                  >
                    GitHub
                  </a>
                </div>
              </motion.div>

              {/* Direct email */}
              <motion.div
                className="p-8 rounded-3xl bg-gradient-to-br from-brand-primary via-brand-primary to-earth-moss text-brand-light relative overflow-hidden"
                variants={slideInRight}
                transition={{ duration: 0.6 }}
              >
                <div className="absolute top-0 right-0 w-48 h-48 bg-brand-secondary/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent/10 rounded-full blur-2xl" />
                <div className="relative z-10">
                  <h3 className="text-2xl font-display mb-3">Direct Email</h3>
                  <p className="opacity-80 mb-6 leading-relaxed">
                    For inquiries, partnerships, or just to say hello:
                  </p>
                  <a
                    href="mailto:hello@luxyana.com"
                    className="inline-block px-6 py-3 bg-brand-light text-brand-primary rounded-full font-medium hover:bg-brand-secondary hover:text-brand-dark transition-all duration-300"
                  >
                    hello@luxyana.com
                  </a>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════════
          FOOTER - Clean & Minimal
      ═══════════════════════════════════════════════════════════════════════════ */}
      <footer className="py-16 lg:py-20 px-6 lg:px-8 border-t border-earth-sand/20 dark:border-brand-muted/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            {/* Brand */}
            <div className="md:col-span-4">
              <button onClick={() => scrollToSection('hero')} className="flex items-center gap-3 mb-5">
                <Image src="/panda.jpeg" alt="Luxyana" width={36} height={36} className="w-9 h-9 rounded-full" />
                <span className="text-xl font-display text-brand-primary">Luxyana</span>
              </button>
              <p className="text-sm text-earth-stone dark:text-brand-muted leading-relaxed max-w-xs">
                Quality indie apps crafted with care and intention. Building meaningful software for real people.
              </p>
            </div>

            {/* Links */}
            <div className="md:col-span-8 grid grid-cols-3 gap-8">
              <div>
                <h4 className="text-brand-dark dark:text-brand-light font-medium mb-5 text-sm">Navigate</h4>
                <ul className="space-y-3 text-sm">
                  <li><button onClick={() => scrollToSection('about')} className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">About</button></li>
                  <li><button onClick={() => scrollToSection('apps')} className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Apps</button></li>
                  <li><button onClick={() => scrollToSection('blog')} className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Blog</button></li>
                  <li><button onClick={() => scrollToSection('contact')} className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Contact</button></li>
                </ul>
              </div>
              <div>
                <h4 className="text-brand-dark dark:text-brand-light font-medium mb-5 text-sm">Community</h4>
                <ul className="space-y-3 text-sm">
                  <li><a href="https://twitter.com/luxyana" target="_blank" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Twitter</a></li>
                  <li><a href="https://github.com/luxyana-studios" target="_blank" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">GitHub</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-brand-dark dark:text-brand-light font-medium mb-5 text-sm">Legal</h4>
                <ul className="space-y-3 text-sm">
                  <li><Link href="/privacy" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Privacy</Link></li>
                  <li><Link href="/terms" className="text-earth-stone dark:text-brand-muted hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300">Terms</Link></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-earth-sand/20 dark:border-brand-muted/5 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-earth-stone dark:text-brand-muted">
              &copy; 2026 Luxyana. Made with intention.
            </p>
            <div className="flex items-center gap-2 text-sm text-earth-stone/60 dark:text-brand-muted/60">
              <span className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
              <span>Building in public</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
