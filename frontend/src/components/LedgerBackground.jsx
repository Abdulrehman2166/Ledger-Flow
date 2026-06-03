import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const TICKERS = [
  'KHI +14.3%', 'LHR +8.7%', 'ISB -2.1%', 'INV-2903 CLEARED',
  'NET $4.82M', 'APPROVALS: 3', 'AI FLAGS: 2', 'BRANCH SYNC OK',
  'TXN-4401 VERIFIED', 'RISK: LOW', 'NODES: 12/12', 'LATENCY: 4ms',
  'LEDGER OK', 'UPTIME: 99.97%',
];

const LedgerBackground = () => {
  const canvasRef = useRef(null);
  const mouseRef  = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    let rafId;

    // Viewport helpers
    const W = () => canvas.width;
    const H = () => canvas.height;
    const FL = 550; // focal length

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const onMouse = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    /* ── 3-D particle ────────────────────────────── */
    class P3D {
      reset() {
        this.x3 = (Math.random() - 0.5) * W() * 2;
        this.y3 = (Math.random() - 0.5) * H() * 2;
        this.z3 = Math.random() * 800 + 80;
        this.vz = -(Math.random() * 0.3 + 0.07);
        this.amber = Math.random() > 0.62;
        this.r0   = Math.random() * 1.6 + 0.4;
        // cached projected coords (updated each frame)
        this.px = 0; this.py = 0; this.ps = 0;
      }
      constructor() { this.reset(); }

      project() {
        const s = FL / (FL + this.z3);
        const mx = (mouseRef.current.x - W() / 2) * 0.012 * (1 - s);
        const my = (mouseRef.current.y - H() / 2) * 0.012 * (1 - s);
        this.px = this.x3 * s + W() / 2 + mx;
        this.py = this.y3 * s + H() / 2 + my;
        this.ps = s;
      }

      tick() {
        this.z3 += this.vz;
        if (this.z3 < 1) this.reset();
        this.project();
      }
    }

    /* ── Orbit node ─────────────────────────────── */
    class Orbit {
      constructor(rx, ry, spd, phase, color, trail = 28) {
        this.rx = rx; this.ry = ry; this.spd = spd;
        this.a  = phase; this.color = color;
        this.trail = []; this.max = trail;
      }
      tick() {
        this.a += this.spd;
        const x = Math.cos(this.a) * this.rx + W() / 2;
        const y = Math.sin(this.a) * this.ry + H() / 2;
        this.trail.push({ x, y });
        if (this.trail.length > this.max) this.trail.shift();
      }
      draw() {
        if (this.trail.length < 2) return;
        ctx.save();
        ctx.lineWidth = 1;
        ctx.strokeStyle = this.color;
        for (let i = 1; i < this.trail.length; i++) {
          ctx.globalAlpha = (i / this.trail.length) * 0.18;
          ctx.beginPath();
          ctx.moveTo(this.trail[i - 1].x, this.trail[i - 1].y);
          ctx.lineTo(this.trail[i].x,     this.trail[i].y);
          ctx.stroke();
        }
        const { x, y } = this.trail[this.trail.length - 1];
        ctx.globalAlpha = 0.85;
        ctx.shadowBlur  = 10;
        ctx.shadowColor = this.color;
        ctx.fillStyle   = this.color;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // ── 70 particles (was 110 — big savings on connection loop)
    const particles = Array.from({ length: 70 }, () => new P3D());

    const orbits = [
      new Orbit(370, 155, 0.0026,  0,            '#f59e0b'),
      new Orbit(250, 270, -0.0017, Math.PI / 2,  '#2dd4bf'),
      new Orbit(440, 108, 0.0013,  Math.PI,      'rgba(245,158,11,0.4)'),
    ];

    // Reusable sorted buffer (no alloc per frame)
    const sorted = [...particles];

    let t = 0;

    /* ── Connection drawing ─────────────────────── *
     * Only check each particle against the next 7 in
     * sorted order — keeps it O(n*7) ≈ O(n) instead
     * of O(n²). Good enough for visual quality.     */
    const drawConnections = () => {
      ctx.lineWidth = 0.5;
      for (let i = 0; i < sorted.length; i++) {
        const pi = sorted[i];
        const limit = Math.min(sorted.length, i + 7);
        for (let j = i + 1; j < limit; j++) {
          const pj = sorted[j];
          const dx = pi.px - pj.px;
          const dy = pi.py - pj.py;
          // skip sqrt — compare squared distance
          const d2 = dx * dx + dy * dy;
          if (d2 < 7500) { // 7500 = 86.6² ≈ 87px threshold
            const alpha = (1 - Math.sqrt(d2) / 87) * 0.065 * ((pi.ps + pj.ps) / 2);
            ctx.globalAlpha  = alpha;
            ctx.strokeStyle  = (pi.amber || pj.amber) ? '#f59e0b' : '#3d4352';
            ctx.beginPath();
            ctx.moveTo(pi.px, pi.py);
            ctx.lineTo(pj.px, pj.py);
            ctx.stroke();
          }
        }
      }
    };

    /* ── Particle batch drawing ─────────────────── *
     * Draw amber and non-amber in separate passes so
     * we only set shadowBlur once per pass.          */
    const drawParticles = () => {
      // Non-amber pass (no glow)
      ctx.shadowBlur = 0;
      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        if (p.amber) continue;
        const r = p.r0 * p.ps * 3;
        if (r < 0.15) continue;
        ctx.globalAlpha = Math.min(0.28, p.ps * 0.42);
        ctx.fillStyle   = '#5a6275';
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Amber pass (glow only for near particles)
      ctx.shadowColor = '#f59e0b';
      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        if (!p.amber) continue;
        const r = p.r0 * p.ps * 3.2;
        if (r < 0.15) continue;
        ctx.globalAlpha = Math.min(0.7, p.ps * 1.0);
        ctx.shadowBlur  = p.ps > 0.55 ? 6 : 0; // glow only for near particles
        ctx.fillStyle   = '#f59e0b';
        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      t++;
      ctx.clearRect(0, 0, W(), H());

      // Tick + sort by z (far→near)
      for (let i = 0; i < particles.length; i++) particles[i].tick();
      sorted.sort((a, b) => b.z3 - a.z3);

      ctx.globalAlpha = 1;
      drawConnections();

      ctx.globalAlpha = 1;
      drawParticles();

      ctx.globalAlpha = 1;
      orbits.forEach(o => { o.tick(); o.draw(); });

      // Occasional pulse line from centre (cheap, infrequent)
      if (t % 150 === 0) {
        const ang = Math.random() * Math.PI * 2;
        const len = Math.random() * 180 + 80;
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(W() / 2, H() / 2);
        ctx.lineTo(W() / 2 + Math.cos(ang) * len, H() / 2 + Math.sin(ang) * len);
        ctx.strokeStyle  = '#f59e0b';
        ctx.globalAlpha  = 0.12;
        ctx.lineWidth    = 1;
        ctx.stroke();
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize',    resize);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <motion.div
      className="ledger-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2 }}
      aria-hidden
    >
      <canvas ref={canvasRef} className="ledger-bg-canvas" />

      <motion.div
        className="ledger-bg-orb ledger-bg-orb--amber"
        animate={{ x: [0, 40, -10, 0], y: [0, -25, 10, 0], scale: [1, 1.1, 0.95, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="ledger-bg-orb ledger-bg-orb--teal"
        animate={{ x: [0, -30, 15, 0], y: [0, 20, -10, 0], scale: [1, 1.06, 0.98, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="ledger-bg-grid" />

      <motion.div
        className="ledger-bg-scan"
        animate={{ y: ['-5%', '110%'] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
      />

      <motion.div
        className="ledger-bg-ticker"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      >
        {[...TICKERS, ...TICKERS].map((t, i) => (
          <span key={i} className="ledger-bg-ticker-item font-mono">{t}</span>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default LedgerBackground;
