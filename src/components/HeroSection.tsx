import React from 'react';

export default function HeroSection() {
  return (
    <section id="top" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="hero-mesh"></div>
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2">
        <div className="vertical-text">Organizational Leadership • Business Operation Management • Corporate Sales Management • Sustainability & Governance</div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="fade-up" style={{ animationDelay: '0.1s' }}>
              <div className="section-tag mb-8">
                <span>Leadership · Strategy · Growth</span>
              </div>
            </div>
            <h1
              className="font-serif font-light leading-[0.92] tracking-tight fade-up"
              style={{ animationDelay: '0.3s', fontSize: 'clamp(3rem, 8.5vw, 7.5rem)' }}
            >
              Tanvir<br />
              <span className="italic" style={{ color: 'var(--accent)' }}>
                Anjum
              </span>
            </h1>
            <p
              className="mt-8 max-w-2xl text-lg lg:text-xl fade-up"
              style={{ animationDelay: '0.5s', color: 'var(--fg-dim)' }}
            >
              Sharing practical insights on{' '}
              <span style={{ color: 'var(--fg)' }}>leadership</span>,{' '}
              <span style={{ color: 'var(--fg)' }}>personal growth</span>,{' '}
              <span style={{ color: 'var(--fg)' }}>business</span>,{' '}
              <span style={{ color: 'var(--fg)' }}>productivity</span>, and{' '}
              <span style={{ color: 'var(--fg)' }}>lifelong learning</span> — to inspire better thinking and meaningful success.
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-4 fade-up" style={{ animationDelay: '0.7s' }}>
              <a
                href="#insights"
                className="btn-primary px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
              >
                Read Insights <i className="fas fa-arrow-right text-xs"></i>
              </a>
              <a
                href="#resume"
                className="btn-ghost px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
              >
                View Resume <i className="fas fa-file-lines text-xs"></i>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center items-center fade-up" style={{ animationDelay: '0.9s' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero.png"
              alt="Tanvir Anjum"
              className="h-[50vh] sm:h-[65vh] lg:h-[80vh] max-h-[80vh] w-auto object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.75)] transition-transform duration-500 hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-widest"
        style={{ color: 'var(--muted)' }}
      >
        <span>Scroll</span>
        <div
          className="w-px h-12 animate-pulse"
          style={{ background: 'linear-gradient(180deg, var(--accent), transparent)' }}
        ></div>
      </div>
    </section>
  );
}
