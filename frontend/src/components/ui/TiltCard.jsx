import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TiltCard = ({
  children,
  className = '',
  glareColor = 'rgba(245,158,11,0.18)',
  maxTilt = 12,
  scale = 1.03,
}) => {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);

  const smoothX = useSpring(x, { stiffness: 180, damping: 22 });
  const smoothY = useSpring(y, { stiffness: 180, damping: 22 });
  const scaleSpring = useSpring(1, { stiffness: 200, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [`${maxTilt}deg`, `-${maxTilt}deg`]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [`-${maxTilt}deg`, `${maxTilt}deg`]);

  // Glare radial gradient follows mouse
  const glareStyle = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, ${glareColor} 0%, transparent 65%)`
  );

  // Ambient glow direction follows tilt
  const shadowStyle = useTransform(
    [smoothX, smoothY],
    ([sx, sy]) =>
      `${-sx * 20}px ${sy * 20}px 40px rgba(245,158,11,0.12), 0 0 60px rgba(0,0,0,0.4)`
  );

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
    glareX.set(((e.clientX - rect.left) / rect.width) * 100);
    glareY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    scaleSpring.set(scale);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    x.set(0);
    y.set(0);
    glareX.set(50);
    glareY.set(50);
    scaleSpring.set(1);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        scale: scaleSpring,
        transformStyle: 'preserve-3d',
        boxShadow: shadowStyle,
      }}
      className={`relative group ${className}`}
    >
      {/* Back ambient glow - behind the card in Z */}
      <motion.div
        className="absolute -inset-3 rounded-2xl pointer-events-none"
        style={{
          background: glareStyle,
          transform: 'translateZ(-30px)',
          filter: 'blur(24px)',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.4s ease',
        }}
      />

      {/* Top edge highlight — shifts with tilt */}
      <motion.div
        className="absolute inset-x-0 top-0 h-px pointer-events-none rounded-t-2xl"
        style={{
          background: useTransform(
            smoothX,
            [-0.5, 0, 0.5],
            [
              'linear-gradient(to right, transparent, rgba(255,255,255,0.06), rgba(255,255,255,0.18))',
              'linear-gradient(to right, transparent, rgba(255,255,255,0.18), transparent)',
              'linear-gradient(to right, rgba(255,255,255,0.18), rgba(255,255,255,0.06), transparent)',
            ]
          ),
        }}
      />

      {/* Left edge highlight */}
      <motion.div
        className="absolute inset-y-0 left-0 w-px pointer-events-none rounded-l-2xl"
        style={{
          background: useTransform(
            smoothY,
            [-0.5, 0.5],
            [
              'linear-gradient(to bottom, rgba(255,255,255,0.14), transparent)',
              'linear-gradient(to bottom, transparent, rgba(255,255,255,0.08))',
            ]
          ),
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s',
        }}
      />

      {/* Glare overlay — follows mouse */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none z-20"
        style={{
          background: glareStyle,
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* Shimmer sweep on hover */}
      <div
        className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none z-10"
        aria-hidden
      >
        <motion.div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.06) 50%, transparent 65%)',
          }}
          initial={{ x: '-100%' }}
          animate={hovered ? { x: '200%' } : { x: '-100%' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      </div>

      {/* Content elevated in Z */}
      <div
        style={{ transform: 'translateZ(24px)', transformStyle: 'preserve-3d' }}
        className="relative z-10 w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;
