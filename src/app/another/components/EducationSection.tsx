import React from 'react';

export default function EducationSection() {
  return (
    <section id="education" style={{ background: 'var(--secondary-dark)' }}>
      <div className="section-header">
        <h2>Education & Certifications</h2>
        <div className="gold-line"></div>
        <p>Continuous learning and professional development</p>
      </div>
      <div className="edu-cert-grid">
        <div>
          <h3 style={{ color: 'var(--gold)', fontSize: '1.8rem', marginBottom: '2rem' }}>
            Education
          </h3>
          <div className="edu-card fade-in">
            <h3>MBA</h3>
            <p className="year">2018</p>
            <p className="institution">
              Anglia Ruskin University, United Kingdom
              <br />
              <strong>First Class Merit</strong>
            </p>
          </div>
          <div className="edu-card fade-in" style={{ marginTop: '1.5rem' }}>
            <h3>BSc in Mechanical Engineering</h3>
            <p className="year">2011</p>
            <p className="institution">
              Islamic University of Technology (IUT)
              <br />
              <strong>First-class with CGPA: 3.48/4.00</strong>
            </p>
          </div>
        </div>
        <div>
          <h3 style={{ color: 'var(--gold)', fontSize: '1.8rem', marginBottom: '2rem' }}>
            Certifications
          </h3>
          <div className="cert-card fade-in">
            <h3>Occupational Health & Safety</h3>
            <p className="year">ISO 45001</p>
            <p className="institution">TÜV SÜD - Credential ID: IN/13993/144286</p>
          </div>
          <div className="cert-card fade-in" style={{ marginTop: '1.5rem' }}>
            <h3>Environmental Management</h3>
            <p className="year">ISO 14001:2015</p>
            <p className="institution">TÜV SÜD - Credential ID: IN/16344/173996</p>
          </div>
          <div className="cert-card fade-in" style={{ marginTop: '1.5rem' }}>
            <h3>Certified Supply Chain Manager</h3>
            <p className="year">CSCM</p>
            <p className="institution">
              International Supply Chain Education Alliance (ISCEA)
            </p>
          </div>
          <div className="cert-card fade-in" style={{ marginTop: '1.5rem' }}>
            <h3>Six Sigma & Leadership</h3>
            <p className="year">2018</p>
            <p className="institution">Singapore Management University (SMU)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
