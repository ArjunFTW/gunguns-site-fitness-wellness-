import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import './PizzaProgress.css';

const navItems = [
  { label: 'Home', target: '#home', icon: '🍓' },
  { label: 'Results', target: '#progress', icon: '📈' },
  { label: 'Meal Plans', target: '#meal-plans', icon: '🥗' },
  { label: 'Recipes', target: '#recipes', icon: '🍳' },
  { label: 'Story', target: '#story', icon: '✨' },
  { label: 'Testimonials', target: '#testimonials', icon: '💬' },
  { label: 'Join', target: '#join', icon: '🔥' }
];

const PizzaProgress = () => {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const totalSlices = 8;
  const [visibleSlices, setVisibleSlices] = useState(totalSlices);

  useEffect(() => {
    return smoothProgress.on('change', (latest) => {
      const slicesRemaining = Math.max(0, Math.ceil(totalSlices * (1 - latest)));
      setVisibleSlices(slicesRemaining);
    });
  }, [smoothProgress, totalSlices]);

  const rotateX = mousePosition.y * -0.5;
  const rotateY = mousePosition.x * 0.5;

  const handleNavClick = (target) => {
    document.querySelector(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsOpen(false);
  };

  return (
    <div className="pizza-nav-shell">
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            className="pizza-menu-panel"
            aria-label="Section navigation"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item, index) => (
              <motion.button
                key={item.target}
                className="pizza-menu-item"
                onClick={() => handleNavClick(item.target)}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.42, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
              >
                <span aria-hidden="true">{item.icon}</span>
                {item.label}
              </motion.button>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <motion.button
        className="pizza-progress-container"
        type="button"
        aria-label={isOpen ? 'Close pizza navigation' : 'Open pizza navigation'}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        whileTap={{ scale: 0.94 }}
        style={{
          rotateX,
          rotateY,
          rotateZ: mousePosition.x * 0.2
        }}
      >
        <span className="pizza-button-glow" />
        <div className="pizza-wrapper">
          <svg viewBox="0 0 100 100" className="pizza-svg" aria-hidden="true">
            <circle cx="50" cy="50" r="48" fill="#e8d5b5" stroke="#d4b483" strokeWidth="2" />
            <circle cx="50" cy="50" r="42" fill="#d35400" />
            <circle cx="50" cy="50" r="40" fill="#f1c40f" />

            {[...Array(totalSlices)].map((_, i) => {
              const angle = (i * 360) / totalSlices;
              const isEaten = i >= visibleSlices;

              return (
                <motion.g
                  key={i}
                  className="pizza-slice"
                  initial={false}
                  animate={{ opacity: isEaten ? 0 : 1 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: '50px 50px', transform: `rotate(${angle}deg)` }}
                >
                  <path d="M 50 50 L 50 2 A 48 48 0 0 1 83.94 16.06 Z" fill="#e8d5b5" stroke="#d4b483" strokeWidth="1" />
                  <path d="M 50 50 L 50 8 A 42 42 0 0 1 79.69 20.3Z" fill="#d35400" />
                  <path d="M 50 50 L 50 10 A 40 40 0 0 1 78.28 21.71 Z" fill="#f1c40f" />
                  {i % 2 === 0 && <circle cx="60" cy="25" r="3" fill="#c0392b" />}
                  {i % 3 === 0 && <circle cx="65" cy="35" r="2.5" fill="#2c8a58" />}
                  {i % 2 !== 0 && <circle cx="58" cy="30" r="2" fill="#5f4b7a" />}
                </motion.g>
              );
            })}

            <g stroke="rgba(0,0,0,0.08)" strokeWidth="0.5">
              <line x1="50" y1="2" x2="50" y2="98" />
              <line x1="2" y1="50" x2="98" y2="50" />
              <line x1="16.06" y1="16.06" x2="83.94" y2="83.94" />
              <line x1="16.06" y1="83.94" x2="83.94" y2="16.06" />
            </g>
          </svg>
        </div>
      </motion.button>
    </div>
  );
};

export default PizzaProgress;
