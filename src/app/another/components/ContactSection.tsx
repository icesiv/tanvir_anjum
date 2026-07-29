import React from 'react';

export default function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="section-header">
        <h2>Get In Touch</h2>
        <div className="gold-line"></div>
        <p>Let&apos;s connect and explore opportunities for collaboration</p>
      </div>
      <div className="contact-content">
        <div className="contact-info">
          <div className="contact-item fade-in">
            <h4>Email</h4>
            <p>tanviranjum071423@yahoo.com</p>
          </div>
          <div className="contact-item fade-in">
            <h4>Phone</h4>
            <p>+880 1316 449437</p>
          </div>
          <div className="contact-item fade-in">
            <h4>Location</h4>
            <p>Bashundara R/A, Dhaka, Bangladesh</p>
          </div>
        </div>
        <div style={{ marginTop: '3rem' }}>
          <a
            href="https://www.linkedin.com/in/tanvir-anjum-27b5842a9/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Connect on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
