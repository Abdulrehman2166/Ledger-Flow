import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, ArrowRight, Shield, Cpu, Globe } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import toast from 'react-hot-toast';
import LedgerBackground from '../components/LedgerBackground';
import { NexusButton } from '../components/ui/NexusButton';
import { ease } from '../motion/presets';
import logo from '../assets/logo.png';
import topVideo from '../assets/on top.mp4';

/* ── Full-page 3D tilt hook ──────────────────────────── */
const use3DPage = () => {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smX = useSpring(mx, { stiffness: 60, damping: 18 });
  const smY = useSpring(my, { stiffness: 60, damping: 18 });
  const rotateX = useTransform(smY, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(smX, [-0.5, 0.5], ['-6deg', '6deg']);

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5);
    my.set(e.clientY / window.innerHeight - 0.5);
  };

  return { rotateX, rotateY, onMove };
};

/* ── Floating 3D stat widget ─────────────────────────── */
const FloatWidget = ({ children, delay = 0, style = {} }) => (
  <motion.div
    className="absolute hidden lg:flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-charcoal-900/80 backdrop-blur-xl text-[11px] font-mono text-charcoal-300 shadow-2xl"
    style={style}
    initial={{ opacity: 0, scale: 0.8, y: 10 }}
    animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
    transition={{
      opacity: { duration: 0.5, delay },
      scale: { duration: 0.5, delay },
      y: { duration: 4, repeat: Infinity, ease: 'easeInOut', delay: delay + 0.5 },
    }}
  >
    {children}
  </motion.div>
);

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { rotateX, rotateY, onMove } = use3DPage();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email, password);
      toast.success('System link established.');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Authorization failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-charcoal-950 flex items-center justify-center p-6 relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onMouseMove={onMove}
    >
      <LedgerBackground />

      {/* ── Background Video ───────────────────────── */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none overflow-hidden">
        <video
          src={topVideo}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        />
        {/* Holographic overlay on background video */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0)_50%,rgba(245,158,11,0.1)_50%)] bg-[size:100%_4px]" />
      </div>

      {/* Floating stat widgets around card */}
      <FloatWidget delay={1.0} style={{ top: '20%', left: '4%' }}>
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        Uptime: 99.97%
      </FloatWidget>
      <FloatWidget delay={1.3} style={{ top: '35%', right: '5%' }}>
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        AI Flags: 2
      </FloatWidget>
      <FloatWidget delay={1.6} style={{ bottom: '30%', left: '5%' }}>
        <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
        Nodes: 12 / 12
      </FloatWidget>
      <FloatWidget delay={1.9} style={{ bottom: '22%', right: '4%' }}>
        <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
        Net: $4.82M
      </FloatWidget>

      {/* 3D-tilting card wrapper */}
      <motion.div
        className="w-full max-w-[1000px] z-10"
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: '1200px' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease }}
      >
        {/* Ambient glow behind card */}
        <div
          className="absolute -inset-6 rounded-3xl pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.08), transparent 70%)',
            transform: 'translateZ(-40px)',
            filter: 'blur(30px)',
          }}
        />

        <motion.div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden shadow-2xl border border-white/10 bg-charcoal-900/85 backdrop-blur-xl rounded-2xl relative">
          {/* Top shimmer edge */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />

          {/* ── Branding Side ─────────────── */}
          <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-amber-600/10 to-teal-500/5 border-r border-white/5 relative overflow-hidden">
            {/* Background hex grid */}
            <div className="absolute inset-0 ledger-bg-grid opacity-20 pointer-events-none" />

            {/* Animated background orb */}
            <motion.div
              className="absolute -top-20 -right-20 w-64 h-64 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.12), transparent 70%)' }}
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />

            <div className="relative z-10">
              {/* Logo */}
              <motion.div
                className="flex items-center gap-3 mb-8"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <img src={logo} alt="LedgerFlow Logo" className="w-10 h-10 object-contain mix-blend-screen" />
                <span className="text-[11px] font-mono tracking-[0.25em] text-amber-500/70 uppercase">LedgerFlow // Core</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-5xl font-black text-amber-400 tracking-tighter mb-4 drop-shadow-[0_0_20px_rgba(245,158,11,0.3)]"
              >
                LedgerFlow
              </motion.h1>
              <p className="text-charcoal-400 font-medium max-w-xs text-base leading-relaxed">
                The autonomous financial operating system for the next generation.
              </p>
            </div>

            <div className="space-y-6 relative z-10">
              {[
                { icon: Shield, label: 'Military-Grade Security', desc: 'End-to-end encrypted ledger.', color: 'text-amber-400', glow: 'rgba(245,158,11,0.2)' },
                { icon: Cpu, label: 'AI-Driven Insights', desc: 'Predictive SME analytics.', color: 'text-teal-400', glow: 'rgba(45,212,191,0.2)' },
                { icon: Globe, label: 'Multi-Branch Sync', desc: 'Real-time data parity.', color: 'text-charcoal-200', glow: 'rgba(255,255,255,0.1)' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.12 }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <motion.div
                    className="p-3 bg-white/5 rounded-xl border border-white/8 shrink-0"
                    whileHover={{ scale: 1.1, boxShadow: `0 0 20px ${item.glow}` }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <item.icon className={item.color} size={20} />
                  </motion.div>
                  <div>
                    <div className="font-bold text-sm text-charcoal-100">{item.label}</div>
                    <div className="text-[11px] text-charcoal-400 font-medium">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-2.5 text-[10px] font-black uppercase tracking-[0.3em] text-charcoal-500 relative z-10">
              <motion.div
                className="w-2 h-2 rounded-full bg-emerald-500"
                animate={{ boxShadow: ['0 0 0px rgba(16,185,129,0)', '0 0 10px rgba(16,185,129,0.8)', '0 0 0px rgba(16,185,129,0)'] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              System Terminal Online
            </div>
          </div>

          {/* ── Form Side ─────────────────── */}
          <div className="p-10 lg:p-14 flex flex-col justify-center bg-charcoal-900/60 backdrop-blur-xl relative overflow-hidden">
            {/* Scan line inside form */}
            <motion.div
              className="absolute left-0 right-0 h-[60px] pointer-events-none"
              style={{ background: 'linear-gradient(to bottom, transparent, rgba(245,158,11,0.025), transparent)' }}
              animate={{ y: ['-10%', '120%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            />

            {/* Mobile logo */}
            <div className="mb-8 lg:hidden text-center">
              <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">
                LedgerFlow
              </h1>
            </div>

            <motion.div
              className="mb-10"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              <h2 className="text-3xl font-black tracking-tight text-white mb-1">
                System Access
              </h2>
              <p className="text-charcoal-400 text-sm font-medium">
                Link with the enterprise core nodes.
              </p>
              {/* Decorative line */}
              <div className="mt-4 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-amber-500/40 to-transparent" />
                <span className="text-[9px] font-mono text-charcoal-500 tracking-widest uppercase">Secure Channel</span>
                <div className="h-px flex-1 bg-gradient-to-l from-amber-500/40 to-transparent" />
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              className="space-y-7"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              {/* Email */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal-400 ml-1">
                  Protocol Identifier
                </label>
                <div className="relative group">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-500 group-focus-within:text-amber-500 transition-colors"
                    size={18}
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input w-full pl-12 py-4 font-semibold text-white placeholder:text-charcoal-600 focus:ring-2 focus:ring-amber-500/30"
                    placeholder="operator@ledgerflow.io"
                    required
                  />
                  <motion.div
                    className="absolute inset-0 rounded-xl pointer-events-none"
                    style={{ background: 'linear-gradient(to right, rgba(245,158,11,0.04), transparent)' }}
                    initial={{ opacity: 0 }}
                    whileFocusWithin={{ opacity: 1 }}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-charcoal-400 ml-1">
                  Access Cipher
                </label>
                <div className="relative group">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal-500 group-focus-within:text-amber-500 transition-colors"
                    size={18}
                  />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="glass-input w-full pl-12 py-4 font-semibold text-white placeholder:text-charcoal-600"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              {/* Remember / Back */}
              <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-[0.15em]">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-4 h-4 rounded border border-white/15 bg-white/5 flex items-center justify-center group-hover:border-amber-500/50 transition-all">
                    <div className="w-2 h-2 rounded-sm bg-amber-500 opacity-0 group-hover:opacity-20 transition-opacity" />
                  </div>
                  <span className="text-charcoal-500 group-hover:text-charcoal-300 transition-colors">Persistence</span>
                </label>
                <Link to="/" className="text-amber-500 hover:text-amber-400 transition-all hover:scale-105 inline-block">
                  ← Reboot System
                </Link>
              </div>

              {/* Submit button with NEXUS styling */}
              <NexusButton
                type="submit"
                disabled={loading}
                variant="primary"
                size="lg"
                className="w-full"
                icon={loading ? undefined : ArrowRight}
              >
                {loading ? (
                  <>
                    <motion.span
                      className="w-4 h-4 border-2 border-nexus-void/40 border-t-nexus-void rounded-full inline-block"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Establishing Link...
                  </>
                ) : (
                  <>Link Terminal</>
                )}
              </NexusButton>
            </motion.form>

            {/* Security notice */}
            <motion.div
              className="mt-8 flex items-center gap-2 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <Shield size={12} className="text-charcoal-500" />
              <p className="text-[10px] font-mono uppercase tracking-widest text-charcoal-500">
                256-bit encrypted · Node v1.0.4
              </p>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Login;
