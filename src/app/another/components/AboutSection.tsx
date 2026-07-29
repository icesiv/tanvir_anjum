import React from 'react';

export default function AboutSection() {
  return (
    <section className="about" id="about">
      <div className="section-header">
        <h2>About Me</h2>
        <div className="gold-line"></div>
        <p>Executive leader with over 8 years of experience driving organizational excellence</p>
      </div>
      <div className="about-content">
        <div className="about-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/1eca6380f-6546-49a5-80f6-7a94d0af3c8e.png"
            alt="Tanvir Anjum"
          />
        </div>
        <div className="about-text">
          <h3>Driving Excellence Through Strategic Leadership</h3>
          <p>
            I am a seasoned executive with a proven track record of leading transformative
            initiatives across multinational organizations. Currently serving as Senior
            Executive Director at Walton Hi-Tech Industries PLC, I act as the strategic liaison
            to the Managing Director, driving enterprise-wide business planning and sustainable
            growth.
          </p>
          <p>
            My journey spans across safety management, project execution, corporate strategy,
            and business development—both in Bangladesh and internationally. I believe in the
            power of continuous learning, situational leadership, and building high-performing
            teams that deliver exceptional results.
          </p>
          <div className="about-stats">
            <div className="stat">
              <div className="stat-number">8+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat">
              <div className="stat-number">600Cr</div>
              <div className="stat-label">Revenue Growth</div>
            </div>
            <div className="stat">
              <div className="stat-number">150+</div>
              <div className="stat-label">Projects Delivered</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
