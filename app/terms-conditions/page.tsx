'use client';

import Link from 'next/link';
import ScrollReveal from '../components/ScrollReveal';

export default function TermsConditions() {
  return (
    <div className="relative min-h-screen pt-32 pb-20 px-4">
      <ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-8 tracking-wider text-center">
            TERMS & <span className="text-blue-400">CONDITIONS</span>
          </h1>

          <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 sm:p-12 space-y-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📜</div>
              <h2 className="text-2xl font-bold text-white mb-4">Content Coming Soon</h2>
              <p className="text-zinc-400 text-lg">
                This page is under construction. Terms and conditions content will be added soon.
              </p>
              <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded">
                <p className="text-blue-400 text-sm">
                  <strong>Note to Admin:</strong> Please add your terms and conditions content here. 
                  Include sections such as: Service Terms, User Responsibilities, Intellectual Property, 
                  Limitation of Liability, Governing Law, and Amendments.
                </p>
              </div>
            </div>

            {/* Template Structure - Remove this when adding real content */}
            <div className="border-t border-zinc-700 pt-6 opacity-50">
              <h3 className="text-xl font-bold text-white mb-3">1. Acceptance of Terms</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about accepting terms of service]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">2. Use of Services</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about how users can use your services]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">3. User Responsibilities</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about user obligations and responsibilities]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">4. Intellectual Property</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about intellectual property rights]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">5. Limitation of Liability</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about liability limitations]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">6. Governing Law</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about applicable laws and jurisdiction]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">7. Contact Information</h3>
              <p className="text-zinc-400">
                [Add contact information for terms-related inquiries]
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <Link 
              href="/"
              className="inline-block px-8 py-3 bg-blue-500 text-white uppercase tracking-wider text-sm font-light hover:bg-blue-600 transition-colors"
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
