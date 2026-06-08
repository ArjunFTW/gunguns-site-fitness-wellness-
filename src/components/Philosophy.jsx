import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, Leaf } from 'lucide-react';
import './Philosophy.css';
import foodImage from '../assets/food.jpg';

const ease = [0.22, 1, 0.36, 1];

const Philosophy = () => {
  const { scrollYProgress } = useScroll();
  const imageY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -24]);

  const headline = ['Meals that make', 'fat loss', 'easy.'];
  const checks = ['High protein + calorie controlled', 'Under 20 min prep', 'Indian-friendly options', 'Keeps you full while cutting'];

  return (
    <section id="meal-plans" className="philosophy-section container flow-section">
      <motion.div
        className="manual-decor meal-leaf"
        aria-hidden="true"
        animate={{ y: [0, -8, 0], rotate: [-4, 2, -4] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Leaf size={42} strokeWidth={1} />
      </motion.div>
      <motion.div
        className="manual-decor meal-dot"
        aria-hidden="true"
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />

      <div className="philosophy-content">
        <motion.div
          className="philosophy-left"
          style={{ y: textY }}
          initial={{ opacity: 0, y: 54 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.h2
            className="philosophy-headline"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {headline.map((line) => (
              <span key={line} className="headline-line">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 34 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } }
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.p
            className="philosophy-desc"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.85, delay: 0.25, ease }}
          >
            High-protein, calorie-controlled meal plans built around foods you already eat — including Indian-friendly options. Designed to keep you full while you lose fat, without bland food or starvation.
          </motion.p>

          <motion.span
            className="philosophy-note"
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7, delay: 0.42, ease }}
          >
            Included in every coaching plan. I adjust these for you monthly.
          </motion.span>
        </motion.div>

        <div className="philosophy-right">
          <motion.div
            className="note-card interactive-card"
            initial={{ opacity: 0, x: 50, y: -18, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.95, delay: 0.28, ease }}
          >
            {checks.map((item) => (
              <div className="note-item" key={item}>
                <Check className="check-mark" size={16} strokeWidth={2} />
                {item}
              </div>
            ))}
          </motion.div>

          <motion.div
            className="meal-image-panel hover-image"
            style={{ y: imageY }}
            initial={{ opacity: 0, x: 70, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 1.05, delay: 0.1, ease }}
          >
            <img src={foodImage} alt="Luxury healthy meal" className="meal-image" loading="lazy" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philosophy;
