import React from 'react';
import { motion } from 'framer-motion';

/**
 * NeonText — renders glowing text.
 * Accepts either `text` prop or `children`, plus optional `glowIntensity`.
 */
const NeonText = ({
  text,
  children,
  color = 'amber',
  glowIntensity = 'medium',
  className = '',
  tag: Tag = 'span',
  animate: shouldAnimate = true,
}) => {
  const intensityMap = {
    low:    { blur: '6px',  opacity: 0.5 },
    medium: { blur: '10px', opacity: 0.7 },
    high:   { blur: '16px', opacity: 0.9 },
  };

  const colorMap = {
    amber: { text: '#f59e0b', shadow: 'rgba(245,158,11,0.65)' },
    teal:  { text: '#2dd4bf', shadow: 'rgba(45,212,191,0.65)'  },
    cyan:  { text: '#22d3ee', shadow: 'rgba(34,211,238,0.65)'  },
    red:   { text: '#f87171', shadow: 'rgba(248,113,113,0.65)' },
    white: { text: '#e0e3ea', shadow: 'rgba(224,227,234,0.45)' },
  };

  const { blur } = intensityMap[glowIntensity] || intensityMap.medium;
  const { text: textColor, shadow } = colorMap[color] || colorMap.amber;

  const content = (
    <Tag
      className={`font-bold tracking-wider ${className}`}
      style={{
        color: textColor,
        textShadow: `0 0 ${blur} ${shadow}, 0 0 ${blur} ${shadow}`,
      }}
    >
      {text ?? children}
    </Tag>
  );

  if (!shouldAnimate) return content;

  return (
    <motion.div
      animate={{ opacity: [1, 0.78, 1, 0.88, 1] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
      className="inline-block"
    >
      {content}
    </motion.div>
  );
};

export default NeonText;
