import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

/**
 * NEXUS Glass Panel Component
 * Frosted glass effect container with optional animations
 *
 * @param {boolean} hoverEffect - Enable hover lift animation
 * @param {boolean} animate - Enable entrance animation
 * @param {string} className - Additional CSS classes
 */
export const GlassPanel = ({
  children,
  className = '',
  hoverEffect = true,
  animate = true,
  ...props
}) => {
  const panelVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    hover: hoverEffect && { y: -4, boxShadow: '0 0 25px rgba(0, 217, 255, 0.2)' },
  };

  return (
    <motion.div
      initial={animate ? 'initial' : false}
      animate={animate ? 'animate' : false}
      whileHover={hoverEffect ? 'hover' : false}
      variants={panelVariants}
      transition={{ duration: 0.3 }}
      className={clsx(
        'relative backdrop-blur-lg',
        'bg-nexus-deep-space/60 border border-nexus-cyber-cyan/20',
        'rounded-xl p-6',
        'shadow-lg shadow-nexus-cyber-cyan/10',
        'transition-all duration-300',
        className
      )}
      {...props}
    >
      {/* Gradient border accent */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.1) 0%, rgba(255, 46, 154, 0.05) 100%)',
          padding: '1px',
          borderRadius: 'inherit',
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

export default GlassPanel;
