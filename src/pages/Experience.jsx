import React from 'react';
import '../assets/css/Experience.css';

const experiences = [
  {
    id: 1,
    role: 'Open Source Contributor',
    company: 'GitHub',
    period: '2023 - Present',
    description: 'Contributed to Sera UI, an open-source UI component library for React, Next.js, and Tailwind CSS, and PatternCraft, a modern CSS/Tailwind patterns and gradients project.',
    highlights: [
      'Improved frontend UI components, styling, and responsiveness',
      'Enhanced documentation for better developer experience',
      'Collaborated using Git, GitHub Issues, and Pull Requests',
      'Followed open-source contribution workflows and best practices'
    ]
  }
];

function Experience() {
  return (
    <div className="experience-section">
      
      <div className="experience-header">
        <span className="experience-label">Experience</span>
      </div>

      <div className="experience-list">
        {experiences.map((exp, index) => (
          <div key={exp.id} className="experience-card">
            
            <div className="exp-meta">
              <span className="exp-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="exp-period">{exp.period}</span>
            </div>

            <div className="exp-content">
              <div className="exp-header-text">
                <h3 className="exp-role">{exp.role}</h3>
                <span className="exp-company">{exp.company}</span>
              </div>

              <p className="exp-description">{exp.description}</p>

              <ul className="exp-highlights">
                {exp.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Experience;
