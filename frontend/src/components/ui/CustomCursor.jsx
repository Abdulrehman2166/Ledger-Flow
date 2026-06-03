import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const TRAIL = 5;

const CustomCursor = () => {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [clicking, setClicking] = useState(false);

  const posRef = useRef({ x: -300, y: -300 });
  const trailRefs = useRef([]);
  const histRef = useRef(Array(TRAIL).fill({ x: -300, y: -300 }));
  const rafRef = useRef(null);

  // Motion values for raw mouse position
  const mx = useMotionValue(-300);
  const my = useMotionValue(-300);

  // Spring physics for the pen's smooth lag/inertia
  const sx = useSpring(mx, { stiffness: 150, damping: 22, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 150, damping: 22, mass: 0.7 });

  useEffect(() => {
    const onMove = (e) => {
      const { clientX: x, clientY: y } = e;
      posRef.current = { x, y };
      mx.set(x);
      my.set(y);
      if (!visible) setVisible(true);
    };

    const onOver = (e) => {
      const el = e.target;
      const hit =
        el.tagName === 'BUTTON' || el.tagName === 'A' ||
        el.closest('button') || el.closest('a') ||
        el.classList.contains('cursor-pointer');
      setHovering(!!hit);
    };

    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    // RAF loop for the trail
    const tick = () => {
      const { x, y } = posRef.current;
      histRef.current = [{ x, y }, ...histRef.current.slice(0, TRAIL - 1)];
      histRef.current.forEach((pt, i) => {
        const el = trailRefs.current[i];
        if (!el) return;
        const progress = 1 - i / TRAIL;
        const size = Math.max(1, 3 * progress);
        el.style.transform = `translate(${pt.x - size / 2}px, ${pt.y - size / 2}px)`;
        el.style.width = `${size}px`;
        el.style.height = `${size}px`;
        el.style.opacity = String(0.25 * progress);
      });

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.body.addEventListener('mouseleave', onLeave);
    document.body.classList.add('hide-default-cursor');

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.body.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('hide-default-cursor');
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      {/* 1. Data Trail — following the raw mouse position */}
      {Array.from({ length: TRAIL }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          className="fixed top-0 left-0 rounded-full pointer-events-none"
          style={{
            zIndex: 9995,
            background: 'rgba(245,158,11,0.3)',
            willChange: 'transform',
          }}
        />
      ))}

      {/* 2. The Fountain Pen — using Spring values for smooth movement */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none"
        style={{
          x: sx,
          y: sy,
          zIndex: 10000,
          scale: clicking ? 0.85 : 1,
        }}
        transition={{ scale: { duration: 0.1 } }}
      >
        <div
          className="relative"
          style={{
            transform: hovering ? 'rotate(30deg) scale(1.1)' : 'rotate(45deg)',
            transformOrigin: '0% 100%', // Pivot at the exact tip
            transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
            filter: 'drop-shadow(0 0 1px rgba(255,255,255,0.8)) drop-shadow(0 0 8px rgba(245,158,11,0.4))',
          }}
        >
          {/* Pen Body (Shaft) */}
          <div 
            className="absolute"
            style={{
              width: '6px',
              height: '35px',
              background: 'linear-gradient(to top, #242830, #111318)',
              bottom: '18px',
              left: '-3px',
              borderRadius: '1px 1px 0 0',
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}
          />
          
          {/* Accent Metal Ring (Section) */}
          <div 
            className="absolute"
            style={{
              width: '6px',
              height: '2px',
              background: '#2dd4bf', // Teal accent
              bottom: '18px',
              left: '-3px',
            }}
          />

          {/* The Nib (V-Style Arrowhead) */}
          <div 
            className="absolute"
            style={{
              width: '12px',
              height: '20px',
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #b45309 100%)', // Premium Gold/Amber gradient
              bottom: '0px',
              left: '-6px',
              clipPath: 'polygon(25% 0%, 75% 0%, 100% 35%, 50% 100%, 0% 35%)',
              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))',
            }}
          >
            {/* Nib Slit */}
            <div 
              style={{
                width: '1px',
                height: '10px',
                background: '#1a1d24',
                position: 'absolute',
                left: '5.5px',
                bottom: '2px',
              }}
            />
            {/* Breather Hole */}
            <div 
              style={{
                width: '2px',
                height: '2px',
                background: '#1a1d24',
                borderRadius: '50%',
                position: 'absolute',
                left: '5px',
                top: '6px',
              }}
            />
          </div>
        </div>

        {/* 3. Glowing Point at the exact tip (at 0,0 relative to parent) */}
        <div 
          className="absolute rounded-full"
          style={{
            width: '2px',
            height: '2px',
            background: '#ffffff',
            left: '-1px',
            top: '-1px',
            boxShadow: '0 0 4px #ffffff, 0 0 8px #f59e0b',
            zIndex: 10001,
          }}
        />

        {/* Small precision crosshair on hover */}
        {hovering && (
          <motion.div 
            className="absolute rounded-full border border-teal-400/40"
            style={{
              width: '20px',
              height: '20px',
              left: '-10px',
              top: '-10px',
            }}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.div>

      {/* 4. Click Ripple */}
      {clicking && (
        <motion.div
          className="fixed top-0 left-0 rounded-full pointer-events-none border border-amber-500"
          style={{
            x: posRef.current.x - 15,
            y: posRef.current.y - 15,
            width: 30, height: 30,
            zIndex: 9997,
          }}
          initial={{ scale: 0.5, opacity: 1 }}
          animate={{ scale: 2.5, opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      )}
    </>
  );
};

export default CustomCursor;
export { CustomCursor };
