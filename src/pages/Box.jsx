import React from 'react';
import "../assets/css/box.css";

const skills = ['React', 'Node.js', 'Python', 'JavaScript', 'HTML/CSS', 'C++'];

function Box() {
  return (
    <div className="about-section" id="about">

      <div className="about-header">
        <span className="about-label">About</span>
      </div>

      <div className="about-body">

        <div className="about-content">
          <p className="about-bio">
            I'm a full-stack developer and programmer who enjoys building things for the web.
            I'm always learning, always curious, and always up for a new challenge.
          </p>

          <div className="about-skills">
            {skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>

          <div className="about-available">
            <span className="available-dot" />
            <span>Available for freelance &amp; collaboration — preferably in Hindi 🇮🇳</span>
          </div>
        </div>

        <div className="about-graph">
          <span className="graph-label">GitHub Contributions</span>
            <img
              src="https://ghchart.rshah.org/4ade80/Amitgajare2"
              alt="Amitgajare2 GitHub contribution chart"
              className="github-graph"
            />
        </div>

      </div>

    </div>
  );
}

export default Box;
