import React from 'react';
import { motion } from 'framer-motion';

/**
 * NEXUS Hologram Effect Component
 * Premium cyberpunk holographic animation with neon glows
 */
export const HologramEffect = ({ children, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Base hologram */}
      <div
        className="relative backdrop-blur-md"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 245, 255, 0.08) 0%, rgba(255, 46, 154, 0.04) 100%)',
          border: '1px solid rgba(0, 245, 255, 0.2)',
          boxShadow: 'inset 0 0 20px rgba(0, 245, 255, 0.08), 0 0 40px rgba(255, 46, 154, 0.15)',
        }}
      >
        {/* Animated shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.08) 50%, transparent 70%)',
          }}
          animate={{ x: ['-100%', '200%'] }}
          transition={{ duration: 3, repeat: Infinity }}
        />

        {/* Content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
};

export default HologramEffect;

