import React from 'react';
import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const panelVariants = {
  hidden: { opacity: 0, y: 24, rotateX: 8, scale: 0.98 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      delay: i * 0.08,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const AnimatedPanel = ({ children, className = '', index = 0, tilt = false, ...props }) => {
  const content = (
    <motion.div
      custom={index}
      variants={panelVariants}
      initial="hidden"
      animate="visible"
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className={`panel-3d ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
      {...props}
    >
      {children}
    </motion.div>
  );

  if (tilt) return <TiltCard className={className}>{children}</TiltCard>;
  return content;
};

export const StaggerGrid = ({ children, className = '' }) => (
  <motion.div
    className={className}
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: 0.07 } },
    }}
  >
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '' }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 20, rotateX: 6 },
      visible: {
        opacity: 1,
        y: 0,
        rotateX: 0,
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      },
    }}
    className={className}
    style={{ transformStyle: 'preserve-3d' }}
  >
    {children}
  </motion.div>
);

export default AnimatedPanel;
