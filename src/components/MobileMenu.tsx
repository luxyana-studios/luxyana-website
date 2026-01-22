'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden flex flex-col gap-1.5 w-8 h-8 justify-center items-center"
        aria-label="Toggle menu"
      >
        <span
          className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${
            isOpen ? 'rotate-45 translate-y-2' : ''
          }`}
        ></span>
        <span
          className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${
            isOpen ? 'opacity-0' : ''
          }`}
        ></span>
        <span
          className={`w-5 h-0.5 bg-brand-primary dark:bg-brand-muted transition-all duration-300 ${
            isOpen ? '-rotate-45 -translate-y-2' : ''
          }`}
        ></span>
      </button>

      {/* Overlay Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-brand-dark/30 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Dropdown Menu from Top */}
      <div
        className={`fixed top-[73px] left-0 right-0 bg-brand-light/95 dark:bg-brand-dark/95 backdrop-blur-md z-50 md:hidden transform transition-all duration-300 ease-in-out border-b border-earth-sand/40 dark:border-brand-muted/10 ${
          isOpen ? 'opacity-100 visible h-screen' : 'opacity-0 invisible h-0'
        }`}
      >
        {/* Menu Items */}
        <div className="flex flex-col gap-8 px-6 py-12 h-full justify-start">
          <Link
            href="/about"
            className="text-brand-dark dark:text-brand-light hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 font-display text-2xl"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            href="/apps"
            className="text-brand-dark dark:text-brand-light hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 font-display text-2xl"
            onClick={() => setIsOpen(false)}
          >
            Apps
          </Link>
          <Link
            href="/blog"
            className="text-brand-dark dark:text-brand-light hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 font-display text-2xl"
            onClick={() => setIsOpen(false)}
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-brand-dark dark:text-brand-light hover:text-brand-primary dark:hover:text-brand-secondary transition-colors duration-300 font-display text-2xl"
            onClick={() => setIsOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
