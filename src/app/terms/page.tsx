'use client';

import Link from 'next/link';
import Image from 'next/image';
import MobileMenu from '@/components/MobileMenu';

export default function Terms() {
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
            Terms of Service
          </h1>

          <div className="card-organic mb-8">
            <p className="text-sm text-earth-stone dark:text-brand-muted">Last updated: 2024</p>
          </div>

          <div className="space-y-8 text-earth-stone dark:text-brand-muted leading-relaxed">
            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Agreement to Terms</h2>
              <p>
                These Terms of Service (&quot;Terms&quot;) constitute a legal agreement
                between you and Luxyana (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) concerning
                your use of our website and apps.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Use License</h2>
              <p className="mb-4">
                Permission is granted to temporarily download one copy of the
                materials (information or software) on Luxyana&apos;s website or apps for
                personal, non-commercial transitory viewing only. This is the grant
                of a license, not a transfer of title, and under this license you
                may not:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the website or apps</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or &quot;mirror&quot; the materials on any other server</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Disclaimer</h2>
              <p>
                The materials on Luxyana&apos;s website and apps are provided on an &apos;as
                is&apos; basis. Luxyana makes no warranties, expressed or implied, and
                hereby disclaims and negates all other warranties including, without
                limitation, implied warranties or conditions of merchantability,
                fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Limitations</h2>
              <p>
                In no event shall Luxyana or its suppliers be liable for any damages
                (including, without limitation, damages for loss of data or profit,
                or due to business interruption) arising out of the use or inability
                to use the materials on Luxyana&apos;s website or apps.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Accuracy of Materials</h2>
              <p>
                The materials appearing on Luxyana&apos;s website and apps could include
                technical, typographical, or photographic errors. Luxyana does not
                warrant that any of the materials on its website or apps are
                accurate, complete, or current.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Links</h2>
              <p>
                Luxyana has not reviewed all of the sites linked to its website and
                is not responsible for the contents of any such linked site. The
                inclusion of any link does not imply endorsement by Luxyana of the
                site. Use of any such linked website is at the user&apos;s own risk.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Modifications</h2>
              <p>
                Luxyana may revise these Terms of Service for its website and apps
                at any time without notice. By using this website or apps, you are
                agreeing to be bound by the then current version of these Terms of
                Service.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Governing Law</h2>
              <p>
                These Terms and Conditions are governed by and construed in
                accordance with the laws of the jurisdiction in which Luxyana
                operates, and you irrevocably submit to the exclusive jurisdiction
                of the courts in that location.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display mb-4 text-brand-dark dark:text-brand-light">Contact Us</h2>
              <p>
                If you have any questions about these Terms of Service, please
                contact us at{' '}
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
