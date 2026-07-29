'use client';

import React from 'react';

export default function PrintButton() {
  return (
    <a
      href="/TANVIR_ANJUM.pdf"
      download="TANVIR_ANJUM.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="btn-primary px-6 py-3 rounded-full text-sm inline-flex items-center gap-2 cursor-pointer"
    >
      <i className="fas fa-download text-xs"></i> Download PDF
    </a>
  );
}

