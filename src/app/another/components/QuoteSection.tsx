import React from 'react';

export default function QuoteSection() {
  return (
    <section className="quote-section">
      <div className="quote-container fade-in">
        <div className="quote-mark">&ldquo;</div>
        <p className="quote-text">
          Success is not final, failure is not fatal: it is the courage to continue that counts.
          True leadership is about empowering others to achieve what they never thought possible.
        </p>
        <p className="quote-author">&mdash; Tanvir Anjum</p>
      </div>
    </section>
  );
}
