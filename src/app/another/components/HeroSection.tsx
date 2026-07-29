'use client';

import React, { useState, useEffect } from 'react';

export default function HeroSection() {
  const [parallaxY, setParallaxY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setParallaxY(window.pageYOffset * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="hero">
      <div
        className="hero-bg"
        style={{ transform: `translateY(${parallaxY}px)` }}
      ></div>
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-badge">
            <span className="badge-dot"></span> Strategic Leadership
          </div>
          <h1>Tanvir Anjum</h1>
          <p className="subtitle">Senior Executive Director & Strategic Leader</p>
          <p className="tagline">
            Sharing practical insights on leadership, personal growth, business, productivity,
            and lifelong learning to inspire better thinking and meaningful success.
          </p>
          <div className="hero-buttons">
            <a href="#insights" className="btn btn-primary">
              Explore Insights
            </a>
            <a href="#experience" className="btn btn-secondary">
              View Resume
            </a>
          </div>
        </div>
        <div className="hero-image-container">
          <div className="hero-image-glow"></div>
          <div className="hero-image-wrapper">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero.png"
              alt="Tanvir Anjum"
              className="hero-img-80vh"
            />
            <div className="hero-img-badge floating-badge-1">
              <span className="badge-icon">💼</span>
              <div>
                <strong>Executive Director</strong>
                <small>Strategic Leadership</small>
              </div>
            </div>
            <div className="hero-img-badge floating-badge-2">
              <span className="badge-icon">💡</span>
              <div>
                <strong>Thought Leadership</strong>
                <small>Growth & Mentorship</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}