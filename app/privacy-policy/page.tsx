'use client';

import Link from 'next/link';
import ScrollReveal from '../components/ScrollReveal';

export default function PrivacyPolicy() {
  return (
    <div className="relative min-h-screen pt-32 pb-20 px-4">
      <ScrollReveal>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white mb-8 tracking-wider text-center">
            PRIVACY <span className="text-blue-400">POLICY</span>
          </h1>

          <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-8 sm:p-12 space-y-6">
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📋</div>
              <h2 className="text-2xl font-bold text-white mb-4">Content Coming Soon</h2>
              <p className="text-zinc-400 text-lg">
                This page is under construction. Privacy policy content will be added soon.
              </p>
              <div className="mt-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded">
                <p className="text-blue-400 text-sm">
                  <strong>Note to Admin:</strong> Please add your privacy policy content here. 
                  Include sections such as: Information Collection, Data Usage, Cookie Policy, 
                  Data Security, User Rights, and Contact Information.
                </p>
              </div>
            </div>

            {/* Template Structure - Remove this when adding real content */}
            <div className="border-t border-zinc-700 pt-6 opacity-50">
              <h3 className="text-xl font-bold text-white mb-3">1. Information We Collect</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about what information you collect from users]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">2. How We Use Your Information</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about how you use collected information]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">3. Data Security</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about your data security measures]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">4. Your Rights</h3>
              <p className="text-zinc-400 mb-4">
                [Add content about user rights regarding their data]
              </p>

              <h3 className="text-xl font-bold text-white mb-3">5. Contact Us</h3>
              <p className="text-zinc-400">
                [Add contact information for privacy-related inquiries]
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
