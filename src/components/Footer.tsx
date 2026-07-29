import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 border-t" style={{ borderColor: 'var(--line)' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center font-serif text-lg font-medium"
              style={{ background: 'var(--accent)', color: 'var(--bg)' }}
            >
              T
            </div>
            <div>
              <div className="font-serif text-base font-medium leading-none">Tanvir Anjum</div>
              <div className="text-[10px] uppercase tracking-widest mt-1" style={{ color: 'var(--muted)' }}>
                © 2024 — All rights reserved
              </div>
            </div>
          </div>
          <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
            Dhaka · Bangladesh
          </div>
        </div>
      </div>
    </footer>
  );
}
