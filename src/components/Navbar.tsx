'use client';

import React, { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      style={{ background: 'rgba(12, 11, 9, 0.75)', borderBottom: '1px solid var(--line)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">

          <div className="hidden sm:block">
            <div className="font-serif text-base font-medium leading-none">Tanvir Anjum</div>
            <div className="text-[10px] uppercase tracking-widest mt-1" style={{ color: 'var(--muted)' }}>
              Senior Executive Director
            </div>
          </div>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm">
          <a href="#philosophy" className="nav-link">
            Philosophy
          </a>
          <a href="#pillars" className="nav-link">
            Pillars
          </a>
          <a href="#insights" className="nav-link">
            Insights
          </a>
          <a href="#resume" className="nav-link">
            Resume
          </a>
          <a href="#contact" className="btn-primary px-5 py-2.5 rounded-full text-sm">
            Get in Touch
          </a>
        </div>
        <button
          id="menuBtn"
          onClick={toggleMenu}
          className="md:hidden text-2xl cursor-pointer"
          style={{ color: 'var(--fg)' }}
          aria-label="Open menu"
        >
          <i className={mobileMenuOpen ? 'fas fa-xmark' : 'fas fa-bars'}></i>
        </button>
      </div>
      {mobileMenuOpen && (
        <div
          id="mobileMenu"
          className="md:hidden border-t"
          style={{ borderColor: 'var(--line)', background: 'var(--bg)' }}
        >
          <div className="px-6 py-4 flex flex-col gap-4 text-sm">
            <a href="#philosophy" onClick={closeMenu} className="nav-link">
              Philosophy
            </a>
            <a href="#pillars" onClick={closeMenu} className="nav-link">
              Pillars
            </a>
            <a href="#insights" onClick={closeMenu} className="nav-link">
              Insights
            </a>
            <a href="#resume" onClick={closeMenu} className="nav-link">
              Resume
            </a>
            <a href="#contact" onClick={closeMenu} className="btn-primary px-5 py-2.5 rounded-full text-sm text-center">
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
