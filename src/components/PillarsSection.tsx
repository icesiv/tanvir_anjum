import React from 'react';

export default function PillarsSection() {
  return (
    <section id="pillars" className="py-32 relative" style={{ background: 'var(--bg-2)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="reveal max-w-3xl mb-20">
          <div className="section-tag mb-6">
            <span>02 — Five Pillars</span>
          </div>
          <h2 className="font-serif text-5xl lg:text-6xl font-light leading-[1.05]">
            The territories I keep <em style={{ color: 'var(--accent)' }}>returning to.</em>
          </h2>
          <p className="mt-6 text-lg" style={{ color: 'var(--fg-dim)' }}>
            Not topics to master once, but disciplines to revisit — because the questions get harder the further you go.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          <article className="pillar-card reveal rounded-2xl p-8 lg:col-span-2 lg:row-span-2 flex flex-col justify-between min-h-[400px]">
            <div>
              <div className="flex items-start justify-between mb-6">
                <span
                  className="pillar-num font-serif text-5xl font-light transition-colors duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                >
                  01
                </span>
                <i
                  className="pillar-arrow fas fa-arrow-up-right text-lg transition-all duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                ></i>
              </div>
              <h3 className="font-serif text-4xl lg:text-5xl font-light mb-5">Leadership</h3>
              <p className="text-base lg:text-lg leading-relaxed" style={{ color: 'var(--fg-dim)' }}>
                Influence is built before it is exercised. I write about situational leadership — reading the room, calibrating authority, building trust through repeated small acts, and making decisions when information is incomplete. Real leadership is mostly invisible until it isn&apos;t.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 text-xs">
              <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Situational awareness
              </span>
              <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Trust architecture
              </span>
              <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Decision frameworks
              </span>
              <span className="px-3 py-1 rounded-full" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Stakeholder alignment
              </span>
            </div>
          </article>

          <article className="pillar-card reveal rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-6">
                <span
                  className="pillar-num font-serif text-4xl font-light transition-colors duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                >
                  02
                </span>
                <i
                  className="pillar-arrow fas fa-arrow-up-right text-base transition-all duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                ></i>
              </div>
              <h3 className="font-serif text-2xl font-light mb-3">Personal Growth</h3>
              <p className="text-sm" style={{ color: 'var(--fg-dim)' }}>
                Growth is not a curve — it is a series of thresholds. Recognising them, crossing them, and not pretending you haven&apos;t.
              </p>
            </div>
          </article>

          <article className="pillar-card reveal rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-6">
                <span
                  className="pillar-num font-serif text-4xl font-light transition-colors duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                >
                  03
                </span>
                <i
                  className="pillar-arrow fas fa-arrow-up-right text-base transition-all duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                ></i>
              </div>
              <h3 className="font-serif text-2xl font-light mb-3">Business</h3>
              <p className="text-sm" style={{ color: 'var(--fg-dim)' }}>
                Strategy is what you choose not to do. Execution is everything you do anyway, brilliantly.
              </p>
            </div>
          </article>

          <article className="pillar-card reveal rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-6">
                <span
                  className="pillar-num font-serif text-4xl font-light transition-colors duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                >
                  04
                </span>
                <i
                  className="pillar-arrow fas fa-arrow-up-right text-base transition-all duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                ></i>
              </div>
              <h3 className="font-serif text-2xl font-light mb-3">Productivity</h3>
              <p className="text-sm" style={{ color: 'var(--fg-dim)' }}>
                Systems beat willpower. The goal is fewer, better decisions — protected by deliberate constraint.
              </p>
            </div>
          </article>

          <article className="pillar-card reveal rounded-2xl p-8 lg:col-span-2 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-6">
                <span
                  className="pillar-num font-serif text-4xl font-light transition-colors duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                >
                  05
                </span>
                <i
                  className="pillar-arrow fas fa-arrow-up-right text-base transition-all duration-500"
                  style={{ color: 'var(--fg-dim)' }}
                ></i>
              </div>
              <h3 className="font-serif text-2xl lg:text-3xl font-light mb-3">Lifelong Learning</h3>
              <p className="text-sm lg:text-base" style={{ color: 'var(--fg-dim)' }}>
                Curiosity is the only skill that compounds without depreciation. From mechanical engineering to MBA, from shipyard safety to corporate strategy — the discipline of staying a beginner is what keeps a career alive. Protect it like an asset, because it is one.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
