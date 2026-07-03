import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../assets/css/Navbar.css';

const navItems = [
  { label: 'Work',  id: 'work'  },
  { label: 'About', id: 'about' },
];

const RADIUS = 10;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY;
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? scrolled / total : 0);
      setVisible(scrolled > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const strokeDash = CIRCUMFERENCE - progress * CIRCUMFERENCE;

  return (
    <AnimatePresence>
      {visible && (
        <motion.nav
          className="macos-nav"
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0,   opacity: 1 }}
          exit={{   y: -80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          {/* scroll ring */}
          <div className="scroll-ring">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle
                cx="12" cy="12" r={RADIUS}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="2"
              />
              <circle
                cx="12" cy="12" r={RADIUS}
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={strokeDash}
                transform="rotate(-90 12 12)"
                style={{ transition: 'stroke-dashoffset 0.1s linear' }}
              />
            </svg>
            <span className="ring-percent">{Math.round(progress * 100)}</span>
          </div>

          <span className="macos-logo">AG</span>

          <div className="macos-links">
            {navItems.map((item) => (
              <button key={item.id} onClick={() => scrollTo(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

export default Navbar;
