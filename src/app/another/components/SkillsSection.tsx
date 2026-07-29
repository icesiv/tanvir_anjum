import React from 'react';

export default function SkillsSection() {
  return (
    <section id="skills">
      <div className="section-header">
        <h2>Core Competencies</h2>
        <div className="gold-line"></div>
        <p>Expertise developed through years of hands-on leadership</p>
      </div>
      <div className="skills-grid">
        <div className="skill-item fade-in">
          <div className="skill-icon">🎯</div>
          <h4>Strategic Planning</h4>
          <p>Enterprise-wide business planning and performance management</p>
        </div>
        <div className="skill-item fade-in">
          <div className="skill-icon">📊</div>
          <h4>Business Development</h4>
          <p>Revenue growth, market expansion, and channel development</p>
        </div>
        <div className="skill-item fade-in">
          <div className="skill-icon">🛡️</div>
          <h4>Safety & Compliance</h4>
          <p>EHS management, ISO standards, and regulatory compliance</p>
        </div>
        <div className="skill-item fade-in">
          <div className="skill-icon">👥</div>
          <h4>Team Leadership</h4>
          <p>Cross-functional team management and talent development</p>
        </div>
        <div className="skill-item fade-in">
          <div className="skill-icon">⚙️</div>
          <h4>Project Management</h4>
          <p>Complex project execution with budget and timeline control</p>
        </div>
        <div className="skill-item fade-in">
          <div className="skill-icon">💡</div>
          <h4>Innovation</h4>
          <p>Process improvement and organizational transformation</p>
        </div>
      </div>
    </section>
  );
}
