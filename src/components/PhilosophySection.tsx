import React from 'react';

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <div className="reveal lg:sticky lg:top-32">
              <div className="section-tag mb-6">
                <span>01 — Philosophy</span>
              </div>
              <h2 className="font-serif text-5xl lg:text-6xl font-light leading-[1.05] mb-6">
                Better thinking,<br />
                <em style={{ color: 'var(--accent)' }}>meaningful</em> success.
              </h2>
              <p className="text-base" style={{ color: 'var(--fg-dim)' }}>
                Over a decade navigating boardrooms, dry docks, and breakthroughs — distilled into principles anyone can use.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 space-y-12">
            <div className="reveal">
              <blockquote className="pull-quote text-3xl lg:text-4xl mb-2">
                &quot;Leadership is not a title you hold — it is the clarity you bring when others are uncertain, and the discipline to act when it is uncomfortable.&quot;
              </blockquote>
              <div className="text-xs uppercase tracking-widest mt-6" style={{ color: 'var(--muted)' }}>
                — Tanvir Anjum
              </div>
            </div>
            <div className="reveal">
              <p className="text-lg leading-relaxed" style={{ color: 'var(--fg-dim)' }}>
                I have spent the last thirteen years moving between Singapore, the United Kingdom, and Bangladesh — building safety systems on shipyards, leading complex retrofit projects for the maritime industry, and eventually driving corporate strategy at one of Bangladesh&apos;s largest manufacturing enterprises. The thread through all of it is a simple belief:{' '}
                <span style={{ color: 'var(--fg)' }}>
                  most problems are thinking problems before they are execution problems.
                </span>
              </p>
              <p className="text-lg leading-relaxed mt-6" style={{ color: 'var(--fg-dim)' }}>
                This space is where I share what I am learning — not as a finished expert, but as a practitioner still in the arena. Expect essays on strategic leadership, frameworks for personal growth, field notes from scaling businesses, and the occasional honest reflection on what did not work.
              </p>
            </div>
            <div className="reveal grid sm:grid-cols-2 gap-4 pt-6">
              <div className="glass rounded-xl p-5">
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  Approach
                </div>
                <div className="font-serif text-xl">Situational leadership</div>
              </div>
              <div className="glass rounded-xl p-5">
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  Foundation
                </div>
                <div className="font-serif text-xl">Engineering discipline</div>
              </div>
              <div className="glass rounded-xl p-5">
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  Orientation
                </div>
                <div className="font-serif text-xl">Long-term compounding</div>
              </div>
              <div className="glass rounded-xl p-5">
                <div className="text-[10px] uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>
                  Method
                </div>
                <div className="font-serif text-xl">Systems over hustle</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
