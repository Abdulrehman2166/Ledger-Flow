import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from './GlassPanel';
import clsx from 'clsx';

/**
 * Animated Counter for StatCard values
 */
const AnimatedCounter = ({ from = 0, to, duration = 1.5 }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    const increment = (to - from) / (duration * 60);
    let current = from;
    const interval = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(Math.floor(to));
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 1000 / 60);
    return () => clearInterval(interval);
  }, [from, to, duration]);

  return <span>{count}</span>;
};

/**
 * NEXUS Stat Card Component
 * Displays KPI with animated counter, trend, and icon
 *
 * @param {string} label - Stat label
 * @param {number} value - Stat value to animate to
 * @param {string} unit - Unit suffix (e.g., "%", "$", "K")
 * @param {string} trend - Trend indicator (e.g., "↑ 2.3%")
 * @param {React.Component} icon - Icon component
 */
export const StatCard = ({ label, value, unit = '', trend, icon: Icon }) => {
  const trendIsPositive = trend?.startsWith('↑');

  return (
    <GlassPanel className="col-span-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-nexus-dim-blue text-xs font-mono uppercase tracking-widest">
            {label}
          </p>
        </div>
        {trend && (
          <motion.span
            className={clsx(
              'text-xs font-bold ml-2',
              trendIsPositive ? 'text-nexus-cyber-cyan' : 'text-nexus-hot-pink'
            )}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {trend}
          </motion.span>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <div>
          <motion.div
            className="text-4xl font-display font-bold text-nexus-cyber-cyan"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <AnimatedCounter to={value} />
          </motion.div>
          <p className="text-nexus-dim-blue text-sm">{unit}</p>
        </div>
        {Icon && (
          <Icon
            size={32}
            className="text-nexus-electric-violet opacity-60"
            strokeWidth={1.5}
          />
        )}
      </div>

      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(0, 245, 255, 0.15), transparent 70%)',
        }}
      />
    </GlassPanel>
  );
};

export default StatCard;
