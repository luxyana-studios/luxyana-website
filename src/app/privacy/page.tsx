'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function Privacy() {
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
          <MobileMenu />
        </div>
      </nav>

      {/* Content */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-brand-secondary text-sm tracking-[0.2em] uppercase mb-6">Legal</p>
          <h1 className="text-4xl md:text-5xl font-display mb-8 text-brand-dark dark:text-brand-light">
            Privacy Policy
          </h1>

          <div className="card-organic mb-8">
            <p className="text-sm text-earth-stone dark:text-brand-muted">Last updated: 2024</p>
          </div>

          <div className="space-y-8 text-earth-stone dark:text-brand-muted leading-relaxed">
            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Introduction</h2>
              <p>
                Luxyana (&quot;we&quot; or &quot;us&quot; or &quot;our&quot;) operates the Luxyana website and
                apps. This page informs you of our policies regarding the
                collection, use, and disclosure of personal data when you use our
                services and the choices you have associated with that data.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Information Collection and Use</h2>
              <p className="mb-4">
                We collect several different types of information for various
                purposes to provide and improve our service to you.
              </p>

              <h3 className="text-lg font-display mb-3 text-brand-dark dark:text-brand-light">Types of Data Collected</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>
                  <strong className="text-brand-dark dark:text-brand-light">Personal Data:</strong> Email address (if you subscribe to
                  our newsletter)
                </li>
                <li>
                  <strong className="text-brand-dark dark:text-brand-light">Usage Data:</strong> Information about how you access and
                  use our website
                </li>
                <li>
                  <strong className="text-brand-dark dark:text-brand-light">Device Information:</strong> Device type, operating system
                  version
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Security of Your Data</h2>
              <p>
                The security of your data is important to us but remember that no
                method of transmission over the Internet or method of electronic
                storage is 100% secure. While we strive to use commercially
                acceptable means to protect your personal data, we cannot guarantee
                its absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify
                you of any changes by posting the new Privacy Policy on this page
                and updating the &quot;Last updated&quot; date at the top of this Privacy
                Policy.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please contact
                us at{' '}
                <a href="mailto:hello@luxyana.com" className="text-brand-primary dark:text-brand-secondary hover:underline">
                  hello@luxyana.com
                </a>
              </p>
            </div>
          </div>

          <div className="mt-12">
            <Link href="/" className="btn-warm">
              Back Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
