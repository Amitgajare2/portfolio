import React from 'react';
import '../assets/css/Marquee.css';

const ITEMS = ['Selected Work', 'Projects', 'Web Dev', 'Open Source', 'Creative Code'];

function MarqueeTrack({ reverse = false }) {
  const text = ITEMS.join('  ·  ') + '  ·  ';
  return (
    <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
      <div className="marquee-inner">
        <span>{text}</span>
        <span>{text}</span>
        <span>{text}</span>
      </div>
    </div>
  );
}

function Marquee() {
  return (
    <div className="marquee-container">
      <MarqueeTrack />
      <MarqueeTrack reverse />
    </div>
  );
}

export default Marquee;
