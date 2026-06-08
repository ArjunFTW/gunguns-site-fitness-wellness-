import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, HeartPulse, Star } from 'lucide-react';
import './Testimonials.css';

const ease = [0.22, 1, 0.36, 1];

const testimonials = [
  {
    name: 'Sarah T.',
    achievement: '8 Week Coaching',
    stat: '-7 KG IN 8 WEEKS',
    Icon: Check,
    img: '/assets/client1.png',
    quote: 'I finally stopped restarting every Monday. The meal plan was so easy I actually stuck with it.',
    shape: 'arch'
  },
  {
    name: 'Emily R.',
    achievement: '6 Week Coaching',
    stat: '-4 KG IN 6 WEEKS',
    Icon: HeartPulse,
    img: '/assets/client2.png',
    quote: 'The weekly check-ins made all the difference. I felt accountable without feeling pressured.',
    shape: 'soft'
  },
  {
    name: 'Maya K.',
    achievement: '10 Week Coaching',
    stat: '-5.5 KG IN 10 WEEKS',
    Icon: Star,
    img: '/assets/client1.png',
    quote: 'I never thought I could lose weight eating this much food. The high-protein plans kept me full all day.',
    shape: 'soft'
  }
];

const CountUp = ({ value }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-120px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;

    let frame;
    const start = performance.now();
    const duration = 1100;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return <span ref={ref}>{count}+</span>;
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="testimonials-section container flow-section">
      <div className="testi-bg-stain testi-stain-1" />
      <div className="testi-bg-stain testi-stain-2" />

      <motion.div
        className="manual-decor social-handwritten"
        initial={{ opacity: 0, y: 18, rotate: -8 }}
        whileInView={{ opacity: 0.78, y: 0, rotate: -8 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.75, delay: 0.22, ease }}
      >
        <CountUp value={23} /> women coached
      </motion.div>

      <motion.div
        className="manual-decor social-stars"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.7, delay: 0.38, ease }}
        aria-hidden="true"
      >
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} size={15} fill="currentColor" strokeWidth={0} />
        ))}
      </motion.div>

      <div className="testimonials-header">
        <motion.h2
          className="testimonials-headline"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-120px' }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } }
          }}
        >
          {['Real women.', 'Real fat loss.'].map((line) => (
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

        <motion.p
          className="testimonials-subline"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.85, delay: 0.2, ease }}
        >
          These women followed the same system I'll build for you.
        </motion.p>
      </div>

      <motion.div
        className="testimonials-gallery"
        initial={{ opacity: 0, x: 48 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-120px' }}
        transition={{ duration: 0.9, ease }}
      >
        <motion.div
          className="testimonials-track"
          drag="x"
          dragConstraints={{ left: -420, right: 0 }}
          dragElastic={0.08}
          whileTap={{ cursor: 'grabbing' }}
        >
          {testimonials.map(({ Icon, ...item }, index) => (
            <motion.article
              className={`testi-card interactive-card ${item.shape === 'arch' ? 'testi-card-left' : 'testi-card-right'}`}
              key={item.name}
              initial={{ opacity: 0, y: 70, rotate: index % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 1 : -1 }}
              whileHover={{
                y: -12,
                scale: 1.018,
                rotateX: 1.4,
                rotateY: index % 2 ? -1.8 : 1.8,
                boxShadow: '0 44px 88px rgba(0,0,0,0.12)'
              }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: index * 0.1, ease }}
            >
              <img src={item.img} alt={`${item.name} transformation story`} className="testi-image hover-image" loading="lazy" />

              <div className="stat-chip">
                <Icon size={14} strokeWidth={2} />
                {item.stat}
              </div>

              <div className="testi-overlay">
                <h3 className="client-name">{item.name}</h3>
                <span className="client-achievement">{item.achievement}</span>
                <p className="client-quote">"{item.quote}"</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Testimonials;
