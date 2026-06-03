import React from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, Zap, AlertCircle } from 'lucide-react';
import { NexusButton, GlassPanel, StatCard, HologramEffect, Tilt3D } from '../components/ui';

const ComponentShowcase = () => {
  return (
    <div className="min-h-screen bg-nexus-void text-nexus-ghost-white p-8">
      {/* Grid background */}
      <div
        className="fixed inset-0 opacity-3 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(0deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(0, 217, 255, 0.05) 25%, rgba(0, 217, 255, 0.05) 26%, transparent 27%, transparent 74%, rgba(0, 217, 255, 0.05) 75%, rgba(0, 217, 255, 0.05) 76%, transparent 77%, transparent)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl font-display font-bold text-nexus-cyber-blue mb-2">
            NEXUS DESIGN SYSTEM
          </h1>
          <p className="text-nexus-muted-grey font-mono text-sm tracking-widest">
            Ultra-futuristic component library showcase
          </p>
        </motion.div>

        {/* Buttons Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            BUTTONS
          </h2>
          <div className="flex flex-wrap gap-4">
            <NexusButton variant="primary" size="lg">
              Primary Button
            </NexusButton>
            <NexusButton variant="secondary" size="lg">
              Secondary Button
            </NexusButton>
            <NexusButton variant="ghost" size="lg">
              Ghost Button
            </NexusButton>
            <NexusButton variant="success" size="lg">
              Success Button
            </NexusButton>
            <NexusButton variant="primary" size="lg" disabled>
              Disabled Button
            </NexusButton>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            STAT CARDS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
        </section>

        {/* Glass Panels Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            GLASS PANELS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassPanel>
              <h3 className="text-xl font-bold text-nexus-cyber-blue mb-4">
                Standard Panel
              </h3>
              <p className="text-nexus-muted-grey">
                A frosted glass effect container with backdrop blur and optional animations.
              </p>
            </GlassPanel>

            <GlassPanel hoverEffect={true}>
              <h3 className="text-xl font-bold text-nexus-cyber-blue mb-4">
                With Hover Effect
              </h3>
              <p className="text-nexus-muted-grey">
                Hover over this panel to see the lift animation and glow effect.
              </p>
            </GlassPanel>
          </div>
        </section>

        {/* Hologram Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            HOLOGRAM EFFECT
          </h2>
          <HologramEffect>
            <GlassPanel animate={false}>
              <h3 className="text-xl font-bold text-nexus-cyber-blue mb-2">
                Holographic Container
              </h3>
              <p className="text-nexus-muted-grey mb-4">
                With animated shine effect that continuously sweeps across.
              </p>
              <p className="text-sm text-nexus-muted-grey italic">
                Watch the holographic shine animation above
              </p>
            </GlassPanel>
          </HologramEffect>
        </section>

        {/* 3D Tilt Section */}
        <section className="mb-16">
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            3D TILT EFFECT
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Tilt3D intensity={15}>
              <GlassPanel animate={false}>
                <h3 className="text-xl font-bold text-nexus-cyber-blue mb-4">
                  Move Your Mouse
                </h3>
                <p className="text-nexus-muted-grey">
                  Move your mouse over this card to see the 3D tilt effect in action.
                </p>
              </GlassPanel>
            </Tilt3D>

            <Tilt3D intensity={10}>
              <GlassPanel animate={false}>
                <h3 className="text-xl font-bold text-nexus-plasma-purple mb-4">
                  3D Card
                </h3>
                <p className="text-nexus-muted-grey">
                  Uses spring physics for smooth, responsive rotation tracking.
                </p>
              </GlassPanel>
            </Tilt3D>
          </div>
        </section>

        {/* Color Palette */}
        <section>
          <h2 className="text-2xl font-display font-bold text-nexus-plasma-purple mb-6">
            COLOR PALETTE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { name: 'Cyber Blue', color: '#00d9ff' },
              { name: 'Plasma Purple', color: '#b320ff' },
              { name: 'Neon Cyan', color: '#00ffff' },
              { name: 'Matrix Green', color: '#00ff00' },
              { name: 'Pulse Amber', color: '#ffa500' },
              { name: 'Danger Red', color: '#ff0055' },
              { name: 'Void Black', color: '#0a0e1a' },
              { name: 'Deep Charcoal', color: '#141823' },
              { name: 'Ghost White', color: '#e0e3ea' },
              { name: 'Muted Grey', color: '#7a7d8a' },
            ].map((item) => (
              <div key={item.name} className="space-y-2">
                <div
                  className="w-full h-24 rounded-lg border border-white/20"
                  style={{ backgroundColor: item.color }}
                />
                <p className="text-sm text-nexus-muted-grey text-center">{item.name}</p>
                <p className="text-xs text-nexus-muted-grey text-center font-mono">{item.color}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="text-nexus-muted-grey text-sm font-mono tracking-widest">
            NEXUS DESIGN SYSTEM v1.0 • READY FOR PRODUCTION
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ComponentShowcase;
