import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingDown } from 'lucide-react';
import './ProgressTimeline.css';

const ease = [0.22, 1, 0.36, 1];

const milestones = [
  {
    week: 'Week 1-2',
    result: '1 — 1.5 kg',
    note: 'Building habits, reducing bloat',
  },
  {
    week: 'Week 4',
    result: '3 — 5 kg',
    note: 'Visible changes, clothes fit better',
  },
  {
    week: 'Week 8',
    result: '4 — 8 kg',
    note: 'Consistent routine, sustainable results',
  },
];

/* SVG chart data — gentle downward weight curve */
const chartPoints = [
  { x: 30, y: 30, label: 'Start' },
  { x: 120, y: 48, label: 'Week 1' },
  { x: 210, y: 72, label: 'Week 2' },
  { x: 340, y: 115, label: 'Week 4' },
  { x: 500, y: 168, label: 'Week 8' },
];

const pathD = chartPoints
  .map((p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = chartPoints[i - 1];
    const cx = (prev.x + p.x) / 2;
    return `C ${cx} ${prev.y}, ${cx} ${p.y}, ${p.x} ${p.y}`;
  })
  .join(' ');

const ProgressTimeline = () => {
  const chartRef = useRef(null);
  const isInView = useInView(chartRef, { once: true, margin: '-120px' });

  return (
    <section id="progress" className="progress-section container flow-section">
      <motion.div
        className="manual-decor progress-trend-icon"
        aria-hidden="true"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <TrendingDown size={36} strokeWidth={1} />
      </motion.div>

      <div className="progress-content">
        {/* LEFT COLUMN */}
        <motion.div
          className="progress-left"
          initial={{ opacity: 0, y: 54 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.9, ease }}
        >
          <motion.h2
            className="progress-headline"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-120px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {['What can change', 'in 8 weeks?'].map((line) => (
              <span key={line} className="headline-line">
                <motion.span
                  variants={{
                    hidden: { opacity: 0, y: 34 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.8, ease },
                    },
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          <motion.p
            className="progress-desc"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.85, delay: 0.25, ease }}
          >
            With personalised meals, custom workouts, and weekly accountability,
            most women see steady, sustainable fat loss — without crash diets or
            extreme restrictions.
          </motion.p>

          <motion.div
            className="milestone-list"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
            }}
          >
            {milestones.map((m) => (
              <motion.div
                className="milestone-item"
                key={m.week}
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  show: {
                    opacity: 1,
                    x: 0,
                    transition: { duration: 0.7, ease },
                  },
                }}
              >
                <span className="milestone-week">{m.week}</span>
                <span className="milestone-result">{m.result}</span>
                <span className="milestone-note">{m.note}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.span
            className="progress-disclaimer"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.55 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.7, delay: 0.7, ease }}
          >
            *Results vary based on starting point and consistency.
          </motion.span>
        </motion.div>

        {/* RIGHT COLUMN — ANIMATED CHART */}
        <motion.div
          className="progress-right"
          ref={chartRef}
          initial={{ opacity: 0, x: 50, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 1.05, delay: 0.15, ease }}
        >
          <div className="chart-card">
            <div className="chart-header">
              <span className="chart-title">Fat Loss Progress</span>
              <span className="chart-subtitle">Typical 8-week coaching result</span>
            </div>
            <svg
              viewBox="0 0 540 220"
              className="progress-chart"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0.6">
                  <stop offset="0%" stopColor="var(--accent-terracotta)" />
                  <stop offset="100%" stopColor="var(--accent-gold)" />
                </linearGradient>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--accent-terracotta)" stopOpacity="0.12" />
                  <stop offset="100%" stopColor="var(--accent-terracotta)" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid lines */}
              {[60, 100, 140, 180].map((y) => (
                <line
                  key={y}
                  x1="20"
                  y1={y}
                  x2="520"
                  y2={y}
                  stroke="rgba(0,0,0,0.04)"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Area fill */}
              <motion.path
                d={`${pathD} L 500 210 L 30 210 Z`}
                fill="url(#areaGrad)"
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                transition={{ duration: 1.2, delay: 0.5 }}
              />

              {/* Progress line */}
              <motion.path
                d={pathD}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Milestone dots + labels */}
              {chartPoints.map((p, i) => (
                <motion.g key={p.label}>
                  {/* Pulse ring */}
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="10"
                    fill="none"
                    stroke="var(--accent-terracotta)"
                    strokeWidth="1"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      isInView
                        ? { opacity: [0, 0.4, 0], scale: [0.5, 1.8, 2.2] }
                        : { opacity: 0 }
                    }
                    transition={{
                      duration: 2.5,
                      delay: 0.5 + i * 0.35,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                  />
                  {/* Dot */}
                  <motion.circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="#fff"
                    stroke="var(--accent-terracotta)"
                    strokeWidth="2"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      isInView
                        ? { opacity: 1, scale: 1 }
                        : { opacity: 0, scale: 0 }
                    }
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.3, ease }}
                    style={{ transformOrigin: `${p.x}px ${p.y}px` }}
                  />
                  {/* Label */}
                  <motion.text
                    x={p.x}
                    y={p.y - 16}
                    textAnchor="middle"
                    className="chart-label"
                    initial={{ opacity: 0, y: 8 }}
                    animate={
                      isInView ? { opacity: 0.7, y: 0 } : { opacity: 0, y: 8 }
                    }
                    transition={{ duration: 0.5, delay: 0.6 + i * 0.3, ease }}
                  >
                    {p.label}
                  </motion.text>
                </motion.g>
              ))}

              {/* Y-axis label */}
              <text
                x="10"
                y="18"
                className="chart-axis-label"
                fill="var(--text-muted)"
              >
                Weight
              </text>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProgressTimeline;
