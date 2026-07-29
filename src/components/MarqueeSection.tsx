import React from 'react';

export default function MarqueeSection() {
  return (
    <section className="py-7 border-y overflow-hidden" style={{ borderColor: 'var(--line)' }}>
      <div className="flex marquee-track whitespace-nowrap">
        <div className="flex items-center gap-12 px-6 font-serif text-2xl italic" style={{ color: 'var(--fg-dim)' }}>
          <span>Strategic Leadership</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Operational Excellence</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Corporate Governance</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Sustainable Growth</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Cross-Cultural Teams</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Project Execution</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Lifelong Learning</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
        </div>
        <div className="flex items-center gap-12 px-6 font-serif text-2xl italic" style={{ color: 'var(--fg-dim)' }}>
          <span>Strategic Leadership</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Operational Excellence</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Corporate Governance</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Sustainable Growth</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Cross-Cultural Teams</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Project Execution</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
          <span>Lifelong Learning</span>
          <span style={{ color: 'var(--accent)' }}>✦</span>
        </div>
      </div>
    </section>
  );
}
