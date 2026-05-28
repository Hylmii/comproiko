/**
 * Hero section — the first thing visitors see.
 * Pure presentational, no state needed.
 */
export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-32 sm:pt-24 pb-16 sm:pb-20"
    >
      <div className="relative z-10 text-center w-full max-w-4xl">
        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 sm:mb-8 tracking-wider leading-tight opacity-0 animate-[fade-in_1s_ease-in-out_0.3s_forwards]">
          <span className="inline-block bg-linear-to-r from-blue-400 to-purple-500 text-transparent bg-clip-text">
            LIMITLESS
          </span>
          <br />
          <span className="text-blue-400 inline-block transform hover:scale-105 transition-transform">
            INNOVATION
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-400 mb-10 sm:mb-16 leading-relaxed max-w-2xl mx-auto px-4 opacity-0 animate-[fade-in_1s_ease-in-out_0.8s_forwards]">
          Empowering businesses with cutting-edge technology solutions
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col gap-4 sm:gap-6 justify-center items-stretch sm:items-center mt-8 sm:mt-12 mb-12 sm:mb-16 max-w-md sm:max-w-none mx-auto opacity-0 animate-[fade-in_1s_ease-in-out_1.3s_forwards]">
          <button
            onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 sm:px-10 py-3 sm:py-4 bg-transparent border-2 border-white text-white rounded-none uppercase tracking-wider sm:tracking-widest text-sm sm:text-base font-light hover:bg-white hover:text-black transition-all duration-300 overflow-hidden w-full sm:w-auto transform hover:-rotate-1"
          >
            <span className="relative z-10">View Our Work</span>
          </button>

          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 sm:px-10 py-3 sm:py-4 bg-blue-500 text-white rounded-none uppercase tracking-wider sm:tracking-widest text-sm sm:text-base font-light hover:bg-blue-600 transition-colors w-full sm:w-auto transform hover:rotate-1"
          >
            <span className="relative z-10">Get in Touch</span>
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="flex flex-col items-center opacity-0 animate-bounce-delayed">
          <span className="text-white text-xs uppercase tracking-widest mb-2">Scroll</span>
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
