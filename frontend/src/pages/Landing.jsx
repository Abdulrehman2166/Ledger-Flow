import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll, useTransform as useT } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Cpu, Globe, ArrowRight, Activity, TrendingUp, Zap, Lock } from 'lucide-react';
import LedgerBackground from '../components/LedgerBackground';
import TiltCard from '../components/ui/TiltCard';
import NeonText from '../components/ui/NeonText';
import { ease } from '../motion/presets';
import logo from '../assets/logo.png';
import introVideo from '../assets/intro.mp4';

/* ── Reusable animated stat badge ───────────────────── */
const StatBadge = ({ label, value, color = '#f59e0b', icon: Icon, delay = 0, style = {} }) => (
  <motion.div
    className="absolute hidden xl:flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border border-white/10 bg-charcoal-900/85 backdrop-blur-xl shadow-2xl"
    style={style}
    initial={{ opacity: 0, scale: 0.7, y: 12 }}
    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
    transition={{
      opacity:  { duration: 0.5, delay },
      scale:    { duration: 0.5, delay },
      y:        { duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.8 },
    }}
  >
    {Icon && <Icon size={14} style={{ color }} />}
    <div>
      <div className="text-[9px] font-mono text-charcoal-500 uppercase tracking-widest leading-none mb-0.5">{label}</div>
      <div className="text-[13px] font-black" style={{ color }}>{value}</div>
    </div>
    {/* Pulsing dot */}
    <motion.span
      className="absolute -top-1 -right-1 w-2 h-2 rounded-full"
      style={{ background: color }}
      animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.3, 0.8] }}
      transition={{ duration: 2, repeat: Infinity, delay: delay * 0.3 }}
    />
  </motion.div>
);

/* ── Mini dashboard preview card (hero visual) ────── */
const HoloDashboard = () => (
  <motion.div
    className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[340px] pointer-events-none"
    style={{ perspective: '800px' }}
    initial={{ opacity: 0, x: 60 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 1, delay: 1, ease }}
  >
    <motion.div
      className="relative w-full rounded-2xl border border-white/10 bg-charcoal-900/70 backdrop-blur-xl overflow-hidden shadow-2xl"
      animate={{ rotateY: [-3, 3, -3], rotateX: [1, -1, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-charcoal-900/80">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500" style={{ clipPath: 'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)' }} />
          <span className="text-[10px] font-mono text-amber-500/80 tracking-widest uppercase">LedgerFlow</span>
        </div>
        <div className="flex items-center gap-1.5">
          <motion.span className="w-1.5 h-1.5 rounded-full bg-emerald-400" animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
          <span className="text-[9px] font-mono text-charcoal-500">LIVE</span>
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-3 gap-px bg-white/5 mx-4 mt-4 rounded-xl overflow-hidden">
        {[
          { l: 'Revenue',  v: '$4.82M', c: '#f59e0b', up: true },
          { l: 'Expenses', v: '$1.2M',  c: '#f87171', up: false },
          { l: 'Net',      v: '$3.6M',  c: '#4ade80', up: true },
        ].map((k, i) => (
          <motion.div
            key={i}
            className="bg-charcoal-800/80 p-3 text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 + i * 0.12 }}
          >
            <div className="text-[8px] font-mono text-charcoal-500 uppercase tracking-widest">{k.l}</div>
            <div className="text-[13px] font-black mt-1" style={{ color: k.c }}>{k.v}</div>
            <div className={`text-[8px] font-mono mt-0.5 ${k.up ? 'text-emerald-400' : 'text-danger-400'}`}>
              {k.up ? '▲' : '▼'} {k.up ? '12.3%' : '4.1%'}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mini bar chart */}
      <div className="px-4 pt-4 pb-2">
        <div className="text-[9px] font-mono text-charcoal-500 mb-2 uppercase tracking-widest">Revenue 6-mo</div>
        <div className="flex items-end gap-1.5 h-16">
          {[40, 65, 45, 80, 60, 95].map((h, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{ background: i === 5 ? '#f59e0b' : 'rgba(245,158,11,0.25)' }}
              initial={{ scaleY: 0, originY: 1 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: 1.5 + i * 0.08, duration: 0.5, ease }}
            >
              <div style={{ height: `${h}%`, minHeight: 4 }} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* AI alert */}
      <motion.div
        className="mx-4 mb-4 px-3 py-2 rounded-lg border border-danger-400/20 bg-danger-400/5 flex items-center gap-2"
        animate={{ borderColor: ['rgba(248,113,113,0.2)', 'rgba(248,113,113,0.45)', 'rgba(248,113,113,0.2)'] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        <Zap size={12} className="text-danger-400 shrink-0" />
        <span className="text-[9px] font-mono text-danger-400 uppercase tracking-wider">AI: 2 anomalies detected</span>
      </motion.div>

      {/* Scan overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, transparent, rgba(245,158,11,0.03), transparent)' }}
        animate={{ y: ['-100%', '200%'] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
      />
      {/* Top shimmer */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
    </motion.div>
  </motion.div>
);

/* ── Main container variants ─────────────────────────── */
const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.25 } },
};

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

/* ── Mouse parallax hook ─────────────────────────────── */
const useParallax = (strength = 0.02) => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smX = useSpring(mx, { stiffness: 50, damping: 20 });
  const smY = useSpring(my, { stiffness: 50, damping: 20 });
  const onMove = (e) => {
    mx.set((e.clientX - window.innerWidth / 2) * strength);
    my.set((e.clientY - window.innerHeight / 2) * strength);
  };
  return { x: smX, y: smY, onMove };
};

/* ── Landing Page ────────────────────────────────────── */
const Landing = () => {
  const scrollRef = useRef(null);
  const layer1 = useParallax(0.018);
  const layer2 = useParallax(0.032);

  return (
    <div
      className="relative min-h-screen bg-charcoal-950 overflow-x-hidden font-sans selection:bg-amber-500/30"
      onMouseMove={(e) => { layer1.onMove(e); layer2.onMove(e); }}
    >
      {/* ── Background ──────────────────────────────── */}
      <div className="fixed inset-0 z-0">
        <LedgerBackground />
      </div>

      {/* ── Background Video ───────────────────────── */}
      <div className="fixed inset-0 z-0 opacity-15 pointer-events-none overflow-hidden">
        <video
          src={introVideo}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
        {/* Holographic overlay on background video */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(245,158,11,0.1)_50%)] bg-[size:100%_4px]" />
      </div>

      {/* ── CRT scanline overlay ────────────────────── */}
      <div
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.07]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0) 50%, rgba(0,0,0,0.3) 50%)',
          backgroundSize: '100% 3px',
        }}
      />

      {/* ── Content ─────────────────────────────────── */}
      <div className="relative z-10 w-full min-h-screen flex flex-col pt-10">

        {/* ── Header ────────────────────────────────── */}
        <header className="px-8 lg:px-16 flex justify-between items-center w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="flex items-center gap-3"
          >
            <img src={logo} alt="LedgerFlow Logo" className="w-8 h-8 object-contain mix-blend-screen" />
            <span className="font-syne font-bold tracking-[0.2em] text-amber-500 text-lg uppercase">
              LedgerFlow // Core
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="hidden md:flex gap-5 items-center text-xs font-mono tracking-widest text-charcoal-400 uppercase"
          >
            <div className="flex items-center gap-2">
              <motion.span
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 10px rgba(16,185,129,0.9)', '0 0 0px rgba(16,185,129,0)'] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              />
              Sys_Status: Optimal
            </div>
            <div className="px-3 py-1 border border-charcoal-800 rounded bg-charcoal-900/50">
              Node: V-1.0.4
            </div>
            <Link
              to="/login"
              className="px-4 py-1.5 border border-amber-500/30 rounded bg-amber-500/5 text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/60 transition-all"
            >
              Log In
            </Link>
          </motion.div>
        </header>

        {/* ── Hero ──────────────────────────────────── */}
        <main className="flex-1 flex flex-col justify-center items-center px-6 lg:px-16 py-20 max-w-7xl mx-auto w-full">

          {/* Floating stat badges (parallax layer 2 - moves more) */}
          <div className="relative w-full">
            <StatBadge label="Net Revenue"  value="$4.82M"  icon={TrendingUp} color="#f59e0b" delay={1.1} style={{ top: '-40px', left: '0%' }} />
            <StatBadge label="AI Flags"     value="2 Active" icon={Zap}        color="#f87171" delay={1.4} style={{ top: '60px', right: '2%' }} />
            <StatBadge label="Branch Sync"  value="100%"    icon={Globe}       color="#2dd4bf" delay={1.7} style={{ bottom: '-20px', left: '2%' }} />
            <StatBadge label="Uptime"       value="99.97%"  icon={Lock}        color="#4ade80" delay={2.0} style={{ bottom: '-60px', right: '0%' }} />
          </div>

          <div className="relative w-full max-w-6xl flex flex-col lg:flex-row items-center gap-12">
            {/* Text block */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="flex flex-col items-start lg:items-center text-center lg:text-left flex-1"
              style={{ x: layer1.x, y: layer1.y }}
            >
              {/* Eyebrow badge */}
              <motion.div
                variants={item}
                className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 text-amber-500 text-[10px] font-black uppercase tracking-[0.3em]"
              >
                <Activity size={13} className="animate-pulse" />
                Next Generation Financial OS
              </motion.div>

              {/* Title with 3D depth layers */}
              <motion.div variants={item} className="relative mb-6">
                {/* Shadow/echo layer */}
                <h1
                  className="absolute font-syne font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter select-none pointer-events-none"
                  style={{ color: 'rgba(245,158,11,0.06)', transform: 'translate(4px,4px)' }}
                  aria-hidden
                >
                  The Autonomous<br />Financial Engine
                </h1>
                <h1 className="font-syne font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter text-white drop-shadow-2xl relative">
                  The Autonomous <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600">
                    Financial Engine
                  </span>
                </h1>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                variants={item}
                className="max-w-xl text-charcoal-300 text-sm md:text-base font-medium leading-relaxed mb-10"
              >
                A military-grade, AI-driven operating system designed to unify global liquidity,
                detect anomalies in real-time, and automate enterprise ledgers across synchronized branches.
              </motion.p>

              {/* CTA */}
              <motion.div variants={item} className="flex gap-5 items-center flex-col sm:flex-row">
                <Link
                  to="/login"
                  className="group relative px-8 py-4 bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-black uppercase tracking-[0.2em] text-xs rounded-xl overflow-hidden transition-all shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)]"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative z-10 flex items-center gap-3">
                    Initialize Terminal <ArrowRight size={16} />
                  </span>
                </Link>
                <a
                  href="#features"
                  className="text-xs font-bold uppercase tracking-[0.2em] text-charcoal-400 hover:text-amber-500 transition-colors flex items-center gap-2"
                >
                  Inspect Modules
                </a>
              </motion.div>

              {/* Live metrics strip */}
              <motion.div
                variants={item}
                className="mt-10 flex gap-6 flex-wrap justify-center lg:justify-start"
              >
                {[
                  { v: '$4.82M',  l: 'Net Revenue',  c: 'text-amber-400' },
                  { v: '12/12',   l: 'Nodes Online', c: 'text-teal-400'  },
                  { v: '99.97%',  l: 'Uptime',       c: 'text-emerald-400' },
                  { v: '<4ms',    l: 'Latency',      c: 'text-charcoal-200' },
                ].map((m, i) => (
                  <motion.div
                    key={i}
                    className="text-center"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + i * 0.1 }}
                  >
                    <div className={`text-xl font-black ${m.c}`}>{m.v}</div>
                    <div className="text-[9px] font-mono text-charcoal-500 uppercase tracking-widest">{m.l}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Holographic dashboard preview */}
            {/* Holographic dashboard preview */}
            <motion.div
              className="relative flex-1 max-w-sm w-full"
              style={{ x: layer2.x, y: layer2.y }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/10 bg-charcoal-900/40 backdrop-blur-xl p-6 shadow-2xl">
                {/* Simulated Chart */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-xs font-mono text-amber-500">LIVE // TRAJECTORY</div>
                  <div className="text-xs font-mono text-charcoal-500">+14.2%</div>
                </div>
                <div className="h-[120px] flex items-end gap-2 px-2">
                  {[40, 70, 50, 90, 60, 80, 95].map((h, i) => (
                    <motion.div
                      key={i}
                      className="flex-1 bg-amber-500/20 rounded-t"
                      style={{ height: `${h}%` }}
                      animate={{ height: [`${h}%`, `${h + 5}%`, `${h}%`] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    />
                  ))}
                </div>
                <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-charcoal-400">
                  <span>BLOCK #4829</span>
                  <span>SYNCED</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Features Grid ──────────────────────── */}
          <motion.div
            id="features"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
            className="mt-32 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl"
          >
            {/* Card 1 */}
            <motion.div variants={item}>
              <TiltCard
                glareColor="rgba(245,158,11,0.2)"
                maxTilt={14}
                scale={1.03}
                className="p-8 border border-charcoal-800 bg-charcoal-900/65 backdrop-blur-xl rounded-2xl text-left h-full flex flex-col shadow-2xl"
              >
                <motion.div
                  className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 border border-amber-500/25 text-amber-500"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(245,158,11,0.3)' }}
                >
                  <Shield size={22} />
                </motion.div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">Impenetrable Vault</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed mb-6 flex-1">
                  Quantum-resistant end-to-end encrypted ledger syncing. Multi-factor neural node authorization ensures your corporate liquidity is fully isolated from external cyber threats.
                </p>
                <div className="mt-auto">
                  <NeonText color="amber" glowIntensity="low" className="text-xs uppercase tracking-widest font-bold">
                    Protocol_Active
                  </NeonText>
                </div>
              </TiltCard>
            </motion.div>

            {/* Card 2 */}
            <motion.div variants={item}>
              <TiltCard
                glareColor="rgba(20,184,166,0.2)"
                maxTilt={14}
                scale={1.03}
                className="p-8 border border-charcoal-800 bg-charcoal-900/65 backdrop-blur-xl rounded-2xl text-left h-full flex flex-col shadow-2xl"
              >
                <motion.div
                  className="w-12 h-12 bg-teal-500/10 rounded-xl flex items-center justify-center mb-6 border border-teal-500/25 text-teal-400"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(45,212,191,0.3)' }}
                >
                  <Cpu size={22} />
                </motion.div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">AI Sentinel</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed mb-6 flex-1">
                  Predictive neural threat modeling and continuous anomaly detection. Our autonomous AI monitors all transactional pipelines in real-time, instantly flagging risks.
                </p>
                <div className="mt-auto">
                  <NeonText color="teal" glowIntensity="low" className="text-xs uppercase tracking-widest font-bold">
                    Scanning_Nodes
                  </NeonText>
                </div>
              </TiltCard>
            </motion.div>

            {/* Card 3 */}
            <motion.div variants={item}>
              <TiltCard
                glareColor="rgba(255,255,255,0.15)"
                maxTilt={14}
                scale={1.03}
                className="p-8 border border-charcoal-800 bg-charcoal-900/65 backdrop-blur-xl rounded-2xl text-left h-full flex flex-col shadow-2xl"
              >
                <motion.div
                  className="w-12 h-12 bg-charcoal-800 rounded-xl flex items-center justify-center mb-6 border border-charcoal-700 text-charcoal-200"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255,255,255,0.1)' }}
                >
                  <Globe size={22} />
                </motion.div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">Omni-Branch Parity</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed mb-6 flex-1">
                  Establish instantaneous holographic synchronization between isolated corporate branches globally. Reconcile millions of records per second to maintain a single source of truth.
                </p>
                <div className="mt-auto">
                  <NeonText color="white" glowIntensity="low" className="text-xs uppercase tracking-widest font-bold">
                    Sync_Rate: 100%
                  </NeonText>
                </div>
              </TiltCard>
            </motion.div>

            {/* Card 4 */}
            <motion.div variants={item}>
              <TiltCard
                glareColor="rgba(245,158,11,0.15)"
                maxTilt={14}
                scale={1.03}
                className="p-8 border border-charcoal-800 bg-charcoal-900/65 backdrop-blur-xl rounded-2xl text-left h-full flex flex-col shadow-2xl"
              >
                <motion.div
                  className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6 border border-amber-500/25 text-amber-500"
                  whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(245,158,11,0.3)' }}
                >
                  <TrendingUp size={22} />
                </motion.div>
                <h3 className="font-syne font-bold text-xl text-white mb-3">Predictive Ledger</h3>
                <p className="text-charcoal-400 text-sm leading-relaxed mb-6 flex-1">
                  Leverage advanced machine learning to forecast cash flow trajectories and simulate financial outcomes based on real-time market data streams.
                </p>
                <div className="mt-auto">
                  <NeonText color="amber" glowIntensity="low" className="text-xs uppercase tracking-widest font-bold">
                    Forecast_Active
                  </NeonText>
                </div>
              </TiltCard>
            </motion.div>
          </motion.div>

          {/* ── Live Terminal Simulation ────────────────── */}
          <motion.div
            className="mt-32 w-full max-w-6xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="text-center mb-12">
              <div className="text-xs font-mono text-amber-500 uppercase tracking-[0.3em] mb-3">Operational Flow</div>
              <h2 className="font-syne font-black text-3xl md:text-4xl text-white mb-4">Real-Time Intelligence</h2>
              <p className="text-charcoal-400 text-sm max-w-2xl mx-auto">
                Witness the power of LedgerFlow as it processes global enterprise data, detects anomalies, and secures your ledger autonomously.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Side: The Terminal */}
              <div className="panel p-6 h-[320px] flex flex-col font-mono text-xs text-charcoal-300 overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500/70" />
                    <span className="w-2 h-2 rounded-full bg-yellow-500/70" />
                    <span className="w-2 h-2 rounded-full bg-green-500/70" />
                    <span className="ml-2 text-[10px] text-charcoal-500">TERMINAL // LF_CORE</span>
                  </div>
                  <span className="text-[10px] text-amber-500/70">SECURE LINK</span>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2.5 scrollbar-hide">
                  <div className="text-emerald-400">&gt; [SUCCESS] Node authorized: NY_Branch_01</div>
                  <div className="text-charcoal-500">&gt; Fetching ledger state...</div>
                  <div className="text-charcoal-500">&gt; Analyzing 1,240 transactions in current block...</div>
                  <div className="text-danger-400">&gt; [ALERT] Duplicate invoice detected: INV-2847</div>
                  <div className="text-charcoal-500">&gt; Isolating transaction for review...</div>
                  <div className="text-amber-400">&gt; [WARN] Spending spike in Branch KHI-03 (Logistics)</div>
                  <div className="text-emerald-400">&gt; [SUCCESS] Inter-branch sync complete with 100% parity.</div>
                  <div className="text-teal-400">&gt; [AI] Running predictive model on cash flow...</div>
                  <div className="text-teal-400">&gt; Output: 94% confidence in Q3 growth trajectory.</div>
                  <div className="text-emerald-400">&gt; [SUCCESS] Ledger secured with quantum-resistant encryption.</div>
                  <div className="text-charcoal-500">&gt; Awaiting next block...</div>
                </div>
              </div>

              {/* Right Side: Description of the Flow */}
              <div className="space-y-8">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl border border-amber-500/30 flex items-center justify-center text-amber-500 shrink-0 bg-amber-500/5 shadow-[0_0_15px_rgba(245,158,11,0.1)]">
                    <span className="font-black text-sm">01</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1 font-syne">Unify & Sync</h4>
                    <p className="text-sm text-charcoal-400 leading-relaxed">Connect all your global branches into a single, real-time ledger. Eliminate data silos and reconcile millions of records per second.</p>
                  </div>
                </div>
                
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl border border-teal-400/30 flex items-center justify-center text-teal-400 shrink-0 bg-teal-400/5 shadow-[0_0_15px_rgba(45,212,191,0.1)]">
                    <span className="font-black text-sm">02</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1 font-syne">AI Surveillance</h4>
                    <p className="text-sm text-charcoal-400 leading-relaxed">Our autonomous neural networks scan every transaction to detect fraud, duplicates, and anomalies before they affect your bottom line.</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl border border-emerald-400/30 flex items-center justify-center text-emerald-400 shrink-0 bg-emerald-400/5 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                    <span className="font-black text-sm">03</span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-1 font-syne">Automate & Predict</h4>
                    <p className="text-sm text-charcoal-400 leading-relaxed">Automate payroll and invoices while getting precise machine learning forecasts for your future cash flow trajectories.</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Bottom CTA banner ─────────────────── */}
          <motion.div
            className="mt-24 w-full max-w-6xl relative overflow-hidden rounded-2xl border border-amber-500/15 bg-gradient-to-br from-amber-500/8 to-teal-500/5 backdrop-blur-xl p-10 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            {/* Shimmer sweep */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(105deg, transparent 30%, rgba(245,158,11,0.06) 50%, transparent 70%)' }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
            />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
            <h2 className="font-syne font-black text-3xl md:text-4xl text-white mb-3">
              Ready to initialize?
            </h2>
            <p className="text-charcoal-400 text-sm mb-7 max-w-lg mx-auto">
              Connect your enterprise node and gain access to the full financial intelligence suite.
            </p>
            <Link
              to="/login"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-amber-500 hover:bg-amber-400 text-charcoal-950 font-black uppercase tracking-[0.2em] text-xs rounded-xl overflow-hidden transition-all shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:shadow-[0_0_60px_rgba(245,158,11,0.5)] relative"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-3">
                Access Terminal <ArrowRight size={16} />
              </span>
            </Link>
          </motion.div>
        </main>

        {/* ── Footer ──────────────────────────────── */}
        <footer className="w-full border-t border-charcoal-800 py-6 px-8 flex justify-between items-center text-[10px] font-mono tracking-widest uppercase text-charcoal-500 bg-charcoal-950/80 backdrop-blur">
          <div>© 2026 LedgerFlow Corp</div>
          <div className="flex gap-6">
            <span className="hover:text-amber-500 transition-colors cursor-pointer">Documentation</span>
            <span className="hover:text-amber-500 transition-colors cursor-pointer">System Logs</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Landing;
