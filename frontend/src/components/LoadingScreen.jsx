import React from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';

/* ── 3D Concentric Ring Spinner ─────────────────────── */
const Rings3D = () => (
  <div
    className="relative mx-auto mb-8"
    style={{ width: 96, height: 96, perspective: '400px' }}
  >
    {/* Outer ring – rotates on Y axis (3D flip) */}
    <motion.div
      className="absolute inset-0 rounded-full"
      style={{
        border: '2px solid rgba(245,158,11,0.25)',
        transformStyle: 'preserve-3d',
      }}
      animate={{ rotateY: 360 }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
    />

    {/* Middle ring – rotates on X axis */}
    <motion.div
      className="absolute inset-[10px] rounded-full"
      style={{
        border: '1.5px solid rgba(245,158,11,0.45)',
        transformStyle: 'preserve-3d',
      }}
      animate={{ rotateX: 360 }}
      transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
    />

    {/* Inner ring – flat spin with glow */}
    <motion.div
      className="absolute inset-[22px] rounded-full"
      style={{
        border: '2px solid #f59e0b',
        boxShadow: '0 0 18px rgba(245,158,11,0.55), inset 0 0 10px rgba(245,158,11,0.1)',
      }}
      animate={{ rotate: 360 }}
      transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
    />

    {/* Conic sweep (radar effect) */}
    <motion.div
      className="absolute inset-0 rounded-full overflow-hidden"
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    >
      <div
        className="w-full h-full rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 60%, rgba(245,158,11,0.25) 90%, transparent 100%)',
        }}
      />
    </motion.div>

    {/* Centre pulse dot */}
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.img
        src={logo}
        alt="LedgerFlow Logo"
        className="w-8 h-8 object-contain mix-blend-screen"
        animate={{ scale: [1, 1.1, 1], opacity: [1, 0.8, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  </div>
);

/* ── Audio-bar data stream ───────────────────────────── */
const DataBars = () => (
  <div className="mt-6 flex gap-[5px] justify-center items-end h-6">
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <motion.div
        key={i}
        className="w-[3px] rounded-full bg-amber-500"
        style={{ opacity: 0.55 }}
        animate={{ scaleY: [0.3, 1, 0.5, 0.9, 0.3] }}
        transition={{
          duration: 0.9,
          repeat: Infinity,
          delay: i * 0.1,
          ease: 'easeInOut',
        }}
      />
    ))}
  </div>
);

/* ── Animated progress track ─────────────────────────── */
const ProgressTrack = () => (
  <div className="w-48 h-[2px] mx-auto mt-5 bg-charcoal-800 rounded-full overflow-hidden">
    <motion.div
      className="h-full rounded-full bg-amber-500"
      style={{ boxShadow: '0 0 10px rgba(245,158,11,0.7)' }}
      initial={{ x: '-100%' }}
      animate={{ x: ['−100%', '120%'] }}
      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
);

/* ── Minimal background for loading state ────────────── */
const LoadingBg = () => (
  <motion.div
    className="absolute inset-0 overflow-hidden pointer-events-none"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
  >
    {/* Grid */}
    <div className="ledger-bg-grid opacity-25" />

    {/* Pulsing concentric rings */}
    {[300, 210, 140].map((sz, i) => (
      <motion.div
        key={i}
        className="absolute top-1/2 left-1/2 rounded-full border border-amber-500/10"
        style={{
          width: sz,
          height: sz,
          marginLeft: -sz / 2,
          marginTop: -sz / 2,
        }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.15, 0.4, 0.15] }}
        transition={{ duration: 2.2 + i * 0.5, repeat: Infinity, delay: i * 0.35 }}
      />
    ))}

    {/* Corner accent lines */}
    {[
      'top-8 left-8 border-t border-l',
      'top-8 right-8 border-t border-r',
      'bottom-8 left-8 border-b border-l',
      'bottom-8 right-8 border-b border-r',
    ].map((cls, i) => (
      <motion.div
        key={i}
        className={`absolute w-10 h-10 border-amber-500/30 ${cls}`}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, repeat: Infinity, delay: i * 0.4 + 0.5 }}
      />
    ))}

    {/* Faint horizontal scan */}
    <motion.div
      className="absolute left-0 right-0 h-[80px] pointer-events-none"
      style={{
        background:
          'linear-gradient(to bottom, transparent, rgba(245,158,11,0.04), transparent)',
      }}
      animate={{ y: ['-5%', '110%'] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
    />
  </motion.div>
);

/* ── Main LoadingScreen export ───────────────────────── */
const LoadingScreen = ({ message = 'Loading LedgerFlow...' }) => (
  <div className="loading-screen">
    <LoadingBg />

    <motion.div
      className="loading-screen-content relative z-10"
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Logo hex above rings */}
      <motion.div
        className="mx-auto mb-4 w-8 h-8 bg-amber-500"
        style={{
          clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
          boxShadow: '0 0 20px rgba(245,158,11,0.5)',
        }}
        animate={{
          boxShadow: [
            '0 0 8px rgba(245,158,11,0.3)',
            '0 0 24px rgba(245,158,11,0.7)',
            '0 0 8px rgba(245,158,11,0.3)',
          ],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />

      <Rings3D />

      <p className="loading-screen-text font-mono tracking-[0.22em]">{message}</p>

      <ProgressTrack />
      <DataBars />

      {/* System init lines */}
      <div className="mt-5 flex flex-col gap-1 items-center">
        {['Authenticating node...', 'Loading ledger state...', 'Syncing branches...'].map(
          (line, i) => (
            <motion.p
              key={i}
              className="text-[9px] font-mono tracking-widest text-charcoal-500 uppercase"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: [0, 0.7, 0] }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.6 + 0.3,
                repeatDelay: 4,
              }}
            >
              {line}
            </motion.p>
          )
        )}
      </div>
    </motion.div>
  </div>
);

export default LoadingScreen;
