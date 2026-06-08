import { motion } from 'framer-motion';
import { Dumbbell, MessageCircle, Utensils } from 'lucide-react';
import './Cta.css';

const ease = [0.22, 1, 0.36, 1];

const services = [
  { label: 'Custom Fat Loss Workouts', Icon: Dumbbell },
  { label: 'Personalised Meal Plans', Icon: Utensils },
  { label: 'Weekly Check-ins & Accountability', Icon: MessageCircle }
];

const Cta = () => {
  const scrollToHome = (event) => {
    event.preventDefault();
    document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="join" className="cta-section container flow-section">
      <div className="cta-bg-glow" />
      <div className="cta-particles" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, index) => (
          <motion.span
            key={index}
            className={`cta-particle particle-${index + 1}`}
            animate={{ y: [0, index % 2 ? -9 : 8, 0], opacity: [0.22, 0.48, 0.22] }}
            transition={{ duration: 5 + index * 0.28, repeat: Infinity, ease: 'easeInOut', delay: index * 0.18 }}
          />
        ))}
      </div>

      <motion.div
        className="cta-content"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-120px' }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.11 } }
        }}
      >
        <motion.h2
          className="cta-headline"
          variants={{
            hidden: { opacity: 0, y: 48, scale: 0.98 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease } }
          }}
        >
          Your plan is one message away.
        </motion.h2>

        <motion.p
          className="cta-subline"
          variants={{
            hidden: { opacity: 0, y: 24 },
            show: { opacity: 1, y: 0, transition: { duration: 0.82, ease } }
          }}
        >
          Tell me your goal, your routine, and your biggest struggle. I'll show you exactly where to start.
        </motion.p>

        <motion.div className="service-strip">
          {services.map(({ Icon, label }, index) => (
            <motion.div
              className="service-capsule"
              key={label}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-120px' }}
              animate={{ y: [0, -4, 0] }}
              transition={{
                opacity: { duration: 0.7, delay: 0.2 + index * 0.1, ease },
                y: { duration: 4 + index * 0.35, repeat: Infinity, ease: 'easeInOut', delay: index * 0.25 },
                scale: { duration: 0.7, delay: 0.2 + index * 0.1, ease }
              }}
            >
              <Icon className="service-icon" size={18} strokeWidth={1.8} />
              {label}
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="cta-button-wrapper"
          variants={{
            hidden: { opacity: 0, y: 28, scale: 0.95 },
            show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.85, ease } }
          }}
        >
          <a href="#home" className="join-button" onClick={scrollToHome}>
            GET YOUR PERSONALISED PLAN
          </a>
          <div className="button-reflection" />
        </motion.div>

        <motion.p
          className="cta-closing-text"
          variants={{
            hidden: { opacity: 0, y: 18 },
            show: { opacity: 0.74, y: 0, transition: { duration: 0.75, ease } }
          }}
        >
          No commitment required. Just a conversation to see if this is right for you.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default Cta;
