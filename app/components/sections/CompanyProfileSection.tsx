import ScrollReveal from '../ScrollReveal';
import SectionHeader from '../ui/SectionHeader';

/**
 * Company Profile section — provides a downloadable PDF of the full company profile.
 * The PDF lives in `public/Ikodio-Company-Profile.pdf` and is served from the site root.
 */
export default function CompanyProfileSection() {
  const pdfHref = '/Ikodio-Company-Profile.pdf';
  const downloadName = 'Ikodio-Company-Profile.pdf';

  return (
    <section
      id="company-profile"
      className="relative pt-16 sm:pt-20 pb-16 sm:pb-20 px-4 overflow-hidden"
    >
      <ScrollReveal>
        <div className="max-w-7xl mx-auto relative z-10">
          <SectionHeader
            title="COMPANY"
            highlight="PROFILE"
            subtitle="Get the full story — download our complete company profile"
          />

          <div className="max-w-4xl mx-auto">
            <div className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 p-6 sm:p-12">
              <div className="flex flex-col md:flex-row items-center gap-6 sm:gap-10">
                {/* Icon */}
                <div className="shrink-0 w-20 h-24 sm:w-28 sm:h-32 bg-blue-500/10 border border-blue-400/30 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="w-10 h-10 sm:w-14 sm:h-14 text-blue-400"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"
                    />
                  </svg>
                </div>

                {/* Text + CTA */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl sm:text-4xl font-bold text-white mb-3 sm:mb-4">
                    Ikodio <span className="text-blue-400">Company Profile</span>
                  </h2>
                  <p className="text-zinc-400 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                    Discover our vision, services, leadership, and portfolio in a single
                    document. Perfect for partners, clients, and investors who want the
                    complete picture of who we are.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                    <a
                      href={pdfHref}
                      download={downloadName}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-400 text-white font-semibold tracking-wider uppercase text-sm transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"
                        />
                      </svg>
                      Download PDF
                    </a>

                    <a
                      href={pdfHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-zinc-700 hover:border-blue-400 hover:text-blue-400 text-zinc-300 font-semibold tracking-wider uppercase text-sm transition-colors"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="w-5 h-5"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                        />
                      </svg>
                      Preview
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
