import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import "../assets/css/Scroll.css"

const ScrollBorderRadius = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const maxBorderRadius = 40;
  const borderRadius = `${Math.max(maxBorderRadius - scrollY * 0.1, 0)}px`;
  const containerPadding = `${Math.max(20 - scrollY * 0.1, 0)}px`;

  return (
    <div className="container" style={{ border: 'none', padding: containerPadding, height: 'auto' }}>
      <motion.div className="scroll-border-radius" style={{ borderRadius }}>

        <div className="bottom-box">
          <div className="bb-top">
            <div className="story">
              <img src="./images/amitgajare.png" alt="amit gajare" />
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" />
              </svg>
            </div>
          </div>

          <div className="bb-bottom">
            <div className="text">
              <h3>Hello! I am Amit .</h3>
              <p>I'm an <span>experienced </span> full-stack web developer and programmer, committed to creating dynamic, responsive web applications. My coding skills and problem-solving abilities drive success in every project. Let's code brilliance!</p>
            </div>
            
            
          </div>
        </div>

      </motion.div>
    </div>
  );
};

export default ScrollBorderRadius;
