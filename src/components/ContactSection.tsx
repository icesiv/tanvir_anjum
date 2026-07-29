import React from 'react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="hero-mesh opacity-40"></div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <div className="reveal">
          <div className="section-tag justify-center mb-8">
            <span>05 — Let&apos;s Connect</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-7xl font-light leading-[1.05] mb-8">
            Better thinking starts with<br />
            <em style={{ color: 'var(--accent)' }}>a conversation.</em>
          </h2>
          <p className="text-lg max-w-2xl mx-auto mb-12" style={{ color: 'var(--fg-dim)' }}>
            Whether you want to discuss strategic leadership, explore a speaking engagement, or share a perspective — I would be glad to hear from you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <a
              href="mailto:tanviranjum071423@yahoo.com"
              className="btn-primary px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
            >
              <i className="fas fa-envelope text-xs"></i> Write an Email
            </a>
            <a
              href="tel:+8801316449437"
              className="btn-ghost px-7 py-3.5 rounded-full text-sm inline-flex items-center gap-2"
            >
              <i className="fas fa-phone text-xs"></i> +880 1316 449437
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 text-sm">
            <a
              href="https://www.linkedin.com/in/tanvir-anjum-27b5842a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
              style={{ color: 'var(--fg-dim)' }}
            >
              <i className="fab fa-linkedin-in mr-2"></i> LinkedIn
            </a>
            <span style={{ color: 'var(--muted)' }}>·</span>
            <a href="#top" className="nav-link" style={{ color: 'var(--fg-dim)' }}>
              <i className="fas fa-globe mr-2"></i> Walton Hi-Tech
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
