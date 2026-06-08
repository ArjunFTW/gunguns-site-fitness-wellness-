import { motion } from 'framer-motion';
import './Story.css';
import transfImage from '../assets/transf.jpg';

const ease = [0.22, 1, 0.36, 1];

const paragraphs = [
  'I spent years bouncing between extreme diets and complete burnout. I\'d lose weight fast, then gain it all back \u2014 and feel worse than before.',
  'The real shift happened when I stopped chasing quick results and started building a routine around my actual life \u2014 simple meals I\'d actually eat, workouts that didn\'t drain me, and small habits I could repeat every week.',
  'Now I coach women through the same grounded approach. No starving. No 2-hour gym sessions. Just consistency, accountability, and a plan that fits your real life.'
];

const Story = () => {
  return (
    <section id="story" className="story-section container flow-section">
      <motion.div
        className="manual-decor story-note"
        aria-hidden="true"
        initial={{ opacity: 0, y: 12, rotate: -7 }}
        whileInView={{ opacity: 0.72, y: 0, rotate: -7 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.75, ease }}
      >
        this is my story
      </motion.div>
      <motion.div
        className="manual-decor story-pin"
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="story-content">
        <div className="story-left">
          <motion.h2
            className="story-headline"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } }
            }}
          >
            {['I know what it', 'feels like to keep', 'restarting.'].map((line) => (
              <span key={line}>
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 34 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.82, ease } }
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.div
            className="story-desc"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.12, delayChildren: 0.22 } }
            }}
          >
            {paragraphs.map((line) => (
              <motion.p
                key={line}
                variants={{
                  hidden: { opacity: 0, y: 26 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.78, ease } }
                }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          <motion.span
            className="story-signature"
            initial={{ opacity: 0, x: -14 }}
            whileInView={{ opacity: 0.86, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.75, delay: 0.72, ease }}
          >
            — that's why I built a system women can actually stick to
          </motion.span>
        </div>

        <motion.div
          className="story-right"
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.95, delay: 0.15, ease }}
        >
          <motion.div
            className="story-comparison-frame hover-image"
            initial={{ opacity: 0, x: 46, scale: 0.96 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 1, delay: 0.25, ease }}
            style={{ display: 'block' }}
          >
            <span className="frame-label" style={{ zIndex: 10 }}>TRANSFORMATION</span>
            <img src={transfImage} alt="Transformation" className="story-image" loading="lazy" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
