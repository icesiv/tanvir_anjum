import React from 'react';

export default function InsightsSection() {
  return (
    <section id="insights">
      <div className="section-header">
        <h2>Areas of Insight</h2>
        <div className="gold-line"></div>
        <p>Practical wisdom for leaders, professionals, and lifelong learners</p>
      </div>
      <div className="insights-grid">
        <div className="insight-card fade-in">
          <div className="insight-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/14920865e-016a-4c1d-a14f-b1f94f3d028f.png"
              alt="Leadership"
            />
          </div>
          <div className="insight-content">
            <h3>Leadership</h3>
            <p>
              Effective leadership is about inspiring others to achieve their best. Learn
              situational leadership strategies that adapt to team dynamics and drive
              organizational success through influence, not authority.
            </p>
          </div>
        </div>
        <div className="insight-card fade-in">
          <div className="insight-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/1a360a285-189f-4be9-8e25-e9284f7f74cd.png"
              alt="Personal Growth"
            />
          </div>
          <div className="insight-content">
            <h3>Personal Growth</h3>
            <p>
              Continuous self-improvement is the foundation of lasting success. Discover
              frameworks for developing emotional intelligence, resilience, and the mindset
              needed to thrive in challenging environments.
            </p>
          </div>
        </div>
        <div className="insight-card fade-in">
          <div className="insight-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/12ec12a5a-f5a6-4f3a-bca2-1c9a7c174d55.png"
              alt="Business Strategy"
            />
          </div>
          <div className="insight-content">
            <h3>Business Strategy</h3>
            <p>
              Strategic thinking separates good leaders from great ones. Explore frameworks
              for market analysis, revenue growth, competitive positioning, and sustainable
              business expansion.
            </p>
          </div>
        </div>
        <div className="insight-card fade-in">
          <div className="insight-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/1b89faf0b-8e6f-4738-9f20-3f2c61b48d27.png"
              alt="Productivity"
            />
          </div>
          <div className="insight-content">
            <h3>Productivity</h3>
            <p>
              Working smarter, not harder. Master time management, priority setting, and systems
              that amplify your output while maintaining work-life balance and personal
              well-being.
            </p>
          </div>
        </div>
        <div className="insight-card fade-in">
          <div className="insight-image">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://image.qwenlm.ai/public_source/37a177bf-6ebc-4fbd-a898-08593747260b/15ffc0176-11ab-4915-87f4-0dbba11cf150.png"
              alt="Lifelong Learning"
            />
          </div>
          <div className="insight-content">
            <h3>Lifelong Learning</h3>
            <p>
              In a rapidly changing world, learning is the ultimate competitive advantage. Build
              habits and systems for continuous knowledge acquisition and skill development
              throughout your career.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
