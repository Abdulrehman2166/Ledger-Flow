# 🚀 NEXUS Design System - React Implementation Guide

## Quick Start: Building the Design System

### Step 1: Create Design Tokens File

Create `frontend/src/theme/tokens.js`:

```javascript
export const tokens = {
  colors: {
    void: '#0a0e1a',
    charcoal: '#141823',
    cyberBlue: '#00d9ff',
    plasmaPurple: '#b320ff',
    neonCyan: '#00ffff',
    pulseAmber: '#ffa500',
    matrixGreen: '#00ff00',
    dangerRed: '#ff0055',
    ghostWhite: '#e0e3ea',
    mutedGrey: '#7a7d8a',
  },
  
  typography: {
    display: "'Space Grotesk', monospace",
    body: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace",
  },
  
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
    '2xl': '48px',
  },
  
  animation: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
    slower: '800ms',
    slowest: '1200ms',
    easeOut: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
    easeInOut: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
  },
};
```

### Step 2: Create Tailwind Config Extension

Update `frontend/tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        nexus: {
          void: '#0a0e1a',
          charcoal: '#141823',
          'cyber-blue': '#00d9ff',
          'plasma-purple': '#b320ff',
          'neon-cyan': '#00ffff',
          'pulse-amber': '#ffa500',
          'matrix-green': '#00ff00',
          'danger-red': '#ff0055',
          'ghost-white': '#e0e3ea',
          'muted-grey': '#7a7d8a',
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", 'monospace'],
        body: ["'Inter'", 'sans-serif'],
        mono: ["'JetBrains Mono'", 'monospace'],
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translate(0)' },
          '20%': { transform: 'translate(-2px, 2px)' },
          '40%': { transform: 'translate(-2px, -2px)' },
          '60%': { transform: 'translate(2px, 2px)' },
          '80%': { transform: 'translate(2px, -2px)' },
        },
        scanlines: {
          '0%': { textShadow: '0 0 4px rgba(0, 217, 255, 0.3)' },
          '50%': { textShadow: '0 0 8px rgba(0, 217, 255, 0.6)' },
          '100%': { textShadow: '0 0 4px rgba(0, 217, 255, 0.3)' },
        },
        float3d: {
          '0%, 100%': {
            transform: 'translateZ(0px) rotateX(0) rotateY(0)',
            textShadow: '3px 3px 0 #b320ff, 6px 6px 0 rgba(0, 217, 255, 0.5), 9px 9px 20px rgba(0, 0, 0, 0.5)',
          },
          '50%': {
            transform: 'translateZ(20px) rotateX(2deg) rotateY(2deg)',
            textShadow: '6px 6px 0 #b320ff, 12px 12px 0 rgba(0, 217, 255, 0.3), 15px 15px 25px rgba(0, 0, 0, 0.7)',
          },
        },
        ripple: {
          '0%': { width: '0', height: '0', opacity: '0.8' },
          '100%': { width: '200px', height: '200px', opacity: '0' },
        },
      },
      animation: {
        glitch: 'glitch 0.3s ease-in-out',
        scanlines: 'scanlines 1.5s ease-in-out infinite',
        float3d: 'float3d 3s ease-in-out infinite',
        ripple: 'ripple 0.6s ease-out',
      },
      backdropBlur: {
        xs: '2px',
        sm: '4px',
        md: '8px',
        lg: '12px',
        xl: '16px',
      },
      boxShadow: {
        'glow-blue': '0 0 20px rgba(0, 217, 255, 0.4)',
        'glow-purple': '0 0 20px rgba(179, 32, 255, 0.4)',
        'glow-cyan': '0 0 20px rgba(0, 255, 255, 0.3)',
      },
    },
  },
  plugins: [],
};
```

### Step 3: Create Base Components

Create `frontend/src/components/ui/Button.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  icon: Icon,
  ...props
}) => {
  const variants = {
    primary: {
      base: 'bg-gradient-to-r from-nexus-cyber-blue to-nexus-plasma-purple text-nexus-void border border-nexus-cyber-blue/30',
      hover: 'hover:shadow-glow-blue hover:border-nexus-cyber-blue/50',
      active: 'active:scale-95',
    },
    secondary: {
      base: 'bg-transparent border-2 border-nexus-cyber-blue/50 text-nexus-cyber-blue backdrop-blur-md',
      hover: 'hover:bg-nexus-cyber-blue/10 hover:border-nexus-cyber-blue',
      active: 'active:scale-95',
    },
    ghost: {
      base: 'bg-transparent text-nexus-cyber-blue',
      hover: 'hover:bg-nexus-cyber-blue/10 hover:text-nexus-cyber-blue',
      active: 'active:scale-95',
    },
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const buttonVariants = variants[variant] || variants.primary;
  const sizeClass = sizes[size] || sizes.md;

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      disabled={disabled}
      onClick={onClick}
      className={clsx(
        'relative rounded-lg font-mono font-bold uppercase tracking-widest',
        'transition-all duration-300',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariants.base,
        buttonVariants.hover,
        buttonVariants.active,
        sizeClass,
        className
      )}
      {...props}
    >
      {/* Ripple effect */}
      <div className="absolute inset-0 rounded-lg overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
          initial={{ x: '-100%' }}
          whileHover={{ x: '100%' }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {Icon && <Icon size={20} />}
        {children}
      </span>
    </motion.button>
  );
};
```

Create `frontend/src/components/ui/GlassPanel.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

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
        'bg-nexus-charcoal/60',
        'border border-nexus-cyber-blue/15',
        'rounded-xl p-6',
        'shadow-lg',
        'transition-all duration-300',
        className
      )}
      {...props}
    >
      {/* Gradient border accent (optional) */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(179, 32, 255, 0.05) 100%)',
          padding: '1px',
          borderRadius: 'inherit',
        }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
```

Create `frontend/src/components/ui/StatCard.jsx`:

```javascript
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlassPanel } from './GlassPanel';

const AnimatedCounter = ({ from = 0, to, duration = 1.5 }) => {
  const [count, setCount] = useState(from);

  useEffect(() => {
    const increment = (to - from) / (duration * 60); // 60fps
    let current = from;
    const interval = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(to);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, 1000 / 60);
    return () => clearInterval(interval);
  }, [from, to, duration]);

  return <span>{count}</span>;
};

export const StatCard = ({ label, value, unit = '', trend, icon: Icon }) => {
  const trendIsPositive = trend?.startsWith('↑');

  return (
    <GlassPanel className="col-span-1">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-nexus-muted-grey text-xs font-mono uppercase tracking-widest">
            {label}
          </p>
        </div>
        {trend && (
          <motion.span
            className={clsx(
              'text-xs font-bold ml-2',
              trendIsPositive ? 'text-nexus-matrix-green' : 'text-nexus-danger-red'
            )}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            {trend}
          </motion.span>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <div>
          <motion.div
            className="text-4xl font-display font-bold text-nexus-cyber-blue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <AnimatedCounter to={value} />
          </motion.div>
          <p className="text-nexus-muted-grey text-sm">{unit}</p>
        </div>
        {Icon && (
          <Icon
            size={32}
            className="text-nexus-plasma-purple opacity-50"
            strokeWidth={1.5}
          />
        )}
      </div>

      {/* Background glow */}
      <div
        className="absolute inset-0 rounded-xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(0, 217, 255, 0.1), transparent 70%)',
        }}
      />
    </GlassPanel>
  );
};
```

### Step 4: Create Interactive Elements

Create `frontend/src/components/ui/HologramEffect.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';

export const HologramEffect = ({ children, className = '' }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Base hologram */}
      <div
        className="relative backdrop-blur-md"
        style={{
          background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.1) 0%, rgba(179, 32, 255, 0.1) 100%)',
          border: '1px solid rgba(0, 217, 255, 0.3)',
          boxShadow: 'inset 0 0 20px rgba(0, 217, 255, 0.1), 0 0 20px rgba(0, 217, 255, 0.2)',
        }}
      >
        {/* Shine effect */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%)',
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
```

Create `frontend/src/components/ui/LoadingSpinner.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';

export const LoadingSpinner = ({ size = 60 }) => {
  const orbitVariants = (duration, reverse = false) => ({
    animate: {
      rotate: reverse ? 360 : 0,
      transition: {
        duration,
        repeat: Infinity,
        linear: true,
      },
    },
  });

  return (
    <div className="flex items-center justify-center">
      <div style={{ position: 'relative', width: size, height: size }}>
        {/* Orbit 1 */}
        <motion.div
          className="absolute inset-0 border-2 border-transparent border-t-nexus-cyber-blue rounded-full"
          variants={orbitVariants(2)}
          initial="animate"
          animate="animate"
        />

        {/* Orbit 2 */}
        <motion.div
          className="absolute inset-[30%] border-2 border-transparent border-t-nexus-cyber-blue rounded-full"
          variants={orbitVariants(1.5, true)}
          initial="animate"
          animate="animate"
        />

        {/* Orbit 3 */}
        <motion.div
          className="absolute inset-[40%] border-2 border-transparent border-t-nexus-plasma-purple rounded-full"
          variants={orbitVariants(1)}
          initial="animate"
          animate="animate"
        />

        {/* Center */}
        <motion.div
          className="absolute top-1/2 left-1/2 w-3 h-3 bg-nexus-cyber-blue rounded-full transform -translate-x-1/2 -translate-y-1/2 shadow-glow-blue"
          animate={{ boxShadow: ['0 0 8px rgba(0, 217, 255, 0.6)', '0 0 16px rgba(0, 217, 255, 1)'] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        />
      </div>
    </div>
  );
};
```

### Step 5: Create 3D Hover Effect Component

Create `frontend/src/components/ui/Tilt3D.jsx`:

```javascript
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const Tilt3D = ({ children, intensity = 10 }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 300, damping: 30 });
  const springY = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-intensity, intensity]);

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;

    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) / rect.width);
    y.set((e.clientY - centerY) / rect.height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
    >
      {children}
    </motion.div>
  );
};
```

### Step 6: Create Example Dashboard Page

Create `frontend/src/pages/NexusDashboard.jsx`:

```javascript
import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Zap, AlertCircle, TrendingUp } from 'lucide-react';
import { GlassPanel } from '../components/ui/GlassPanel';
import { StatCard } from '../components/ui/StatCard';
import { Button } from '../components/ui/Button';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';
import { HologramEffect } from '../components/ui/HologramEffect';
import { Tilt3D } from '../components/ui/Tilt3D';

export const NexusDashboard = () => {
  return (
    <div className="min-h-screen bg-nexus-void text-nexus-ghost-white">
      {/* Background grid effect */}
      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 p-8">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-display font-bold text-nexus-cyber-blue mb-2 animate-float3d">
            NEXUS SYSTEM
          </h1>
          <p className="text-nexus-muted-grey font-mono text-sm tracking-widest">
            Real-time operational intelligence
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="System Uptime"
            value={99.97}
            unit="%"
            trend="↑ 0.2%"
            icon={Activity}
          />
          <StatCard
            label="Active Nodes"
            value={247}
            unit="nodes"
            trend="↑ 12"
            icon={Zap}
          />
          <StatCard
            label="Data Flow"
            value={2.4}
            unit="PB/s"
            trend="↑ 0.3"
            icon={TrendingUp}
          />
          <StatCard
            label="Response Time"
            value={1.2}
            unit="ms"
            trend="↓ 0.1ms"
            icon={AlertCircle}
          />
        </div>

        {/* Hologram Panel */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <HologramEffect>
            <GlassPanel className="p-8">
              <h2 className="text-2xl font-display font-bold text-nexus-cyber-blue mb-4">
                System Status
              </h2>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm">Neural Processing</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-nexus-charcoal rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-nexus-cyber-blue to-nexus-neon-cyan"
                        initial={{ width: '0%' }}
                        animate={{ width: '87%' }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                    <span className="text-nexus-cyber-blue font-bold">87%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm">Memory Usage</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-nexus-charcoal rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-nexus-plasma-purple to-nexus-pulse-amber"
                        initial={{ width: '0%' }}
                        animate={{ width: '64%' }}
                        transition={{ duration: 1.5 }}
                      />
                    </div>
                    <span className="text-nexus-plasma-purple font-bold">64%</span>
                  </div>
                </div>
              </div>
            </GlassPanel>
          </HologramEffect>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button variant="primary" size="lg">
            INITIATE SCAN
          </Button>
          <Button variant="secondary" size="lg">
            VIEW LOGS
          </Button>
        </motion.div>

        {/* 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          <Tilt3D intensity={15}>
            <GlassPanel className="h-64 flex items-center justify-center">
              <div className="text-center">
                <LoadingSpinner size={80} />
                <p className="mt-4 font-mono text-sm text-nexus-muted-grey">Scanning systems...</p>
              </div>
            </GlassPanel>
          </Tilt3D>

          <Tilt3D intensity={15}>
            <GlassPanel className="p-8">
              <h3 className="text-xl font-display font-bold text-nexus-plasma-purple mb-4">
                Neural Matrix
              </h3>
              <p className="text-nexus-muted-grey text-sm leading-relaxed mb-4">
                AI-driven system analysis with real-time anomaly detection and predictive maintenance alerts.
              </p>
              <Button variant="ghost" className="w-full">
                ANALYZE
              </Button>
            </GlassPanel>
          </Tilt3D>
        </div>
      </div>
    </div>
  );
};

export default NexusDashboard;
```

---

## Implementation Checklist

- [ ] Install dependencies: `npm install framer-motion lucide-react`
- [ ] Set up Google Fonts: Space Grotesk, Inter, JetBrains Mono
- [ ] Create color tokens
- [ ] Build Button component
- [ ] Build GlassPanel component
- [ ] Build StatCard with animations
- [ ] Implement 3D Tilt effect
- [ ] Create Hologram effect
- [ ] Build Loading spinner
- [ ] Test responsive design
- [ ] Optimize performance
- [ ] Create Storybook for components
- [ ] Document all components

---

**Ready to build the future!** 🚀
