import myCustomImage from '../assets/bluelehenga-hero.jpg';
import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import './Hero.css';

const Hero = () => {
  const { scrollY } = useScroll();
  const yImage = useTransform(scrollY, [0, 500], [0, 50]);
  const berryY = useTransform(scrollY, [0, 500], [0, -28]);
  const imageScale = useTransform(scrollY, [0, 650], [1, 1.045]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 20px shift
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePosition({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const headlineText = "LOSE FAT.\nSTAY CONSISTENT.\nFEEL STRONGER.";

  const scrollToSection = (selector) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Staggered reveal for headline words
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const wordVars = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] }
    }
  };

  return (
    <section id="home" className="hero-section container flow-section">
      {/* Background Detailing */}
      <div className="hero-bg-detail hero-bg-shadow"></div>
      <motion.div
        className="manual-decor hero-berry"
        aria-hidden="true"
        style={{ y: berryY }}
        animate={{ rotate: [-5, 4, -5] }}
        transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
      />

      <div className="hero-content">
        {/* LEFT COLUMN */}
        <div className="hero-left">
          <motion.div
            className="capsule-tag hero-pre-heading"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.1, ease: 'easeOut' }}
            style={{ transform: `translate(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px)` }}
          >
            PERSONALISED FAT LOSS COACHING FOR WOMEN
          </motion.div>

          <motion.h1
            className="hero-headline"
            variants={containerVars}
            initial="hidden"
            animate="show"
          >
            {headlineText.split('\n').map((line, i) => (
              <span key={i} className="headline-line">
                {line.split(' ').map((word, j) => (
                  <motion.span key={j} variants={wordVars} className="headline-word">
                    {word}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: 'easeOut' }}
          >
            I build your workouts, adjust your meals, and personally check in every week — so your fat loss actually sticks. No extreme diets. No guesswork. Just a system that works around your real life.
          </motion.p>

          <motion.div
            className="hero-cta-row"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: 'easeOut' }}
          >
            <button className="btn btn-primary" onClick={() => scrollToSection('#join')}>GET YOUR PERSONALISED PLAN</button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('#progress')}>SEE HOW COACHING WORKS</button>
          </motion.div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="hero-right">
          <motion.div
            className="hero-image-container"
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              y: yImage,
              scale: imageScale,
              x: mousePosition.x * -0.3,
              rotateX: mousePosition.y * -0.05,
              rotateY: mousePosition.x * 0.05
            }}
          >
            <div className="hero-image-frame">
              <img src={myCustomImage} alt="Coach" className="hero-image" />
            </div>

            {/* Floating Tags */}
            <motion.div
              className="capsule-tag floating-tag tag-protein"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              style={{ x: mousePosition.x * 0.6, y: mousePosition.y * 0.4 }}
            >
              4-8 KG IN 8 WEEKS
            </motion.div>

            <motion.div
              className="capsule-tag floating-tag tag-coaching"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              style={{ x: mousePosition.x * -0.4, y: mousePosition.y * -0.6 }}
            >
              1:1 COACHING
            </motion.div>

            <motion.div
              className="capsule-tag floating-tag tag-systems"
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
              style={{ x: mousePosition.x * 0.5, y: mousePosition.y * -0.3 }}
            >
              NO EXTREME DIETS
            </motion.div>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
