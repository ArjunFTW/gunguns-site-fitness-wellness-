import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import './Showcase.css';

const ease = [0.22, 1, 0.36, 1];

const cards = [
  {
    title: 'Power Bowl',
    img: '/assets/meal1.png',
    tags: ['Under 400 cal', '42g protein'],
    detail: '42g protein',
    rotate: -1.4,
    from: { opacity: 0, y: 72, rotate: -4 }
  },
  {
    title: 'Green Glow',
    img: '/assets/meal2.png',
    tags: ['10 min prep', 'Keeps cravings low'],
    detail: 'crisp + creamy',
    rotate: 1.2,
    from: { opacity: 0, x: 70, rotate: 4 }
  },
  {
    title: 'Morning Reset',
    img: '/assets/meal3.png',
    tags: ['High volume', 'Under 300 cal'],
    detail: '10 min prep',
    rotate: 0.8,
    from: { opacity: 0, x: -70, rotate: -3 }
  },
  {
    title: 'Vibrant Pitaya',
    img: '/assets/meal4.png',
    tags: ['Fiber rich', 'Keeps you full'],
    detail: 'guilt-free',
    rotate: -1,
    from: { opacity: 0, y: 72, scale: 0.92 }
  }
];

const Showcase = () => {
  const { scrollYProgress } = useScroll();
  const decorY = useTransform(scrollYProgress, [0, 1], [50, -90]);

  return (
    <section id="recipes" className="showcase-section container flow-section">
      <div className="showcase-bg-stain showcase-stain-1" />
      <div className="showcase-bg-stain showcase-stain-2" />
      <motion.div
        className="manual-decor showcase-annotation"
        style={{ y: decorY }}
        aria-hidden="true"
        animate={{ rotate: [-8, -3, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        your weekly fat loss fuel
      </motion.div>
      <motion.div
        className="manual-decor showcase-spark"
        aria-hidden="true"
        animate={{ y: [0, -8, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Sparkles size={28} strokeWidth={1.2} />
      </motion.div>

      <div className="showcase-content">
        <motion.div
          className="showcase-left"
          initial={{ opacity: 0, y: 46, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.95, ease }}
        >
          <h2 className="showcase-heading">
            <span className="accent-line">From the</span>
            <span>recipe</span>
            <span>vault</span>
          </h2>
          <p className="showcase-desc">
            Every recipe is calorie-counted, macro-tracked, and built for fat loss — without tasting like a diet. Quick prep, real flavour, repeatable weekly.
          </p>

          <div className="showcase-stats">
            <span className="stat-item">40+ recipes</span>
            <div className="stat-divider" />
            <span className="stat-item">calorie counted</span>
            <div className="stat-divider" />
            <span className="stat-item">fat loss focused</span>
          </div>

          <span className="showcase-note">all included in your coaching plan</span>
        </motion.div>

        <div className="showcase-right">
          {cards.map((card, index) => (
            <motion.article
              key={card.title}
              className="recipe-card interactive-card tilt-card"
              initial={card.from}
              whileInView={{ opacity: 1, x: 0, y: 0, rotate: card.rotate, scale: 1 }}
              whileHover={{
                y: -10,
                scale: 1.025,
                rotateX: 1.5,
                rotateY: index % 2 ? -2 : 2,
                boxShadow: '0 34px 70px rgba(216, 164, 147, 0.18)'
              }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.85, delay: index * 0.1, ease }}
            >
              <div className="card-image-wrapper hover-image">
                <img src={card.img} alt={card.title} className="card-image" loading="lazy" />
              </div>
              <div className="recipe-copy">
                <h3 className="recipe-title">{card.title}</h3>
                <span className="recipe-detail">{card.detail}</span>
                <div className="recipe-tags">
                  {card.tags.map((tag) => (
                    <span key={tag} className="recipe-tag">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
