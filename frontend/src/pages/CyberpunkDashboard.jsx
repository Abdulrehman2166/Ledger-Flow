import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp, Zap, AlertCircle, Brain, Cpu, Database, Radar } from 'lucide-react';
import { NexusButton, GlassPanel, StatCard, HologramEffect, Tilt3D, NeuralNetworkBackground } from '../components/ui';

const CyberpunkDashboard = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <div className="min-h-screen bg-nexus-obsidian text-nexus-silver-glow overflow-hidden">
      {/* Premium Animated Background */}
      <NeuralNetworkBackground />

      <div className="fixed inset-0 pointer-events-none">
        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-3"
          style={{
            backgroundImage: `
              linear-gradient(0deg, transparent 24%, rgba(0, 245, 255, 0.03) 25%, rgba(0, 245, 255, 0.03) 26%, transparent 27%, transparent 74%, rgba(0, 245, 255, 0.03) 75%, rgba(0, 245, 255, 0.03) 76%, transparent 77%, transparent),
              linear-gradient(90deg, transparent 24%, rgba(0, 245, 255, 0.03) 25%, rgba(0, 245, 255, 0.03) 26%, transparent 27%, transparent 74%, rgba(0, 245, 255, 0.03) 75%, rgba(0, 245, 255, 0.03) 76%, transparent 77%, transparent)
            `,
            backgroundSize: '50px 50px',
          }}
        />

        {/* Subtle floating accent orbs */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(0, 245, 255, 0.05), transparent 70%)' }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255, 46, 154, 0.05), transparent 70%)' }}
          animate={{ scale: [1.15, 1, 1.15], opacity: [0.2, 0.1, 0.2] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 p-8">
        <motion.div
          className="max-w-7xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Premium Header */}
          <motion.div className="mb-12" variants={itemVariants}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-6xl font-black bg-gradient-to-r from-nexus-cyber-cyan via-nexus-electric-violet to-nexus-hot-pink bg-clip-text text-transparent mb-2">
                  LedgerFlow
                </h1>
                <p className="text-nexus-dim-blue font-mono text-sm tracking-widest uppercase">
                  AI-Powered Quantum Financial Dashboard v2.0
                </p>
              </div>
              <motion.div
                className="text-nexus-cyber-cyan"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              >
                <Radar size={48} />
              </motion.div>
            </div>
          </motion.div>

          {/* Premium KPI Stats Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
            variants={itemVariants}
          >
            <StatCard
              label="Total Assets"
              value={245.8}
              unit="M$"
              trend="↑ 12.5%"
              icon={Activity}
            />
            <StatCard
              label="Portfolio Performance"
              value={18.7}
              unit="%"
              trend="↑ 2.3%"
              icon={TrendingUp}
            />
            <StatCard
              label="Active AI Agents"
              value={47}
              unit="nodes"
              trend="↑ 8"
              icon={Brain}
            />
            <StatCard
              label="Data Processing"
              value={2.4}
              unit="PB/s"
              trend="↑ 0.3"
              icon={Cpu}
            />
          </motion.div>

          {/* Premium Holographic Analytics */}
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8"
            variants={itemVariants}
          >
            {/* Main Holographic Chart */}
            <div className="lg:col-span-2">
              <HologramEffect>
                <GlassPanel animate={false}>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-2xl font-bold text-nexus-cyber-cyan">
                        Holographic Portfolio Analysis
                      </h2>
                      <motion.div
                        className="w-3 h-3 rounded-full bg-nexus-cyber-cyan"
                        animate={{ boxShadow: ['0 0 10px #00F5FF', '0 0 20px #00F5FF', '0 0 10px #00F5FF'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                    </div>

                    {/* Animated Chart Placeholder */}
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map((item) => (
                        <motion.div
                          key={item}
                          className="flex items-center"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: item * 0.1 }}
                        >
                          <div className="flex-1">
                            <div className="text-sm text-nexus-dim-blue mb-1">Asset Class {item}</div>
                            <div className="relative h-8 bg-nexus-deep-space/50 rounded border border-nexus-cyber-cyan/20 overflow-hidden">
                              <motion.div
                                className="h-full bg-gradient-to-r from-nexus-cyber-cyan to-nexus-electric-violet"
                                initial={{ width: '0%' }}
                                animate={{ width: `${20 + item * 15}%` }}
                                transition={{ delay: 0.5 + item * 0.1, duration: 1.5 }}
                              />
                            </div>
                          </div>
                          <div className="ml-4 text-nexus-cyber-cyan font-mono text-sm">
                            {20 + item * 15}%
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="flex gap-3 pt-4">
                      <NexusButton variant="primary" size="sm">
                        ANALYZE
                      </NexusButton>
                      <NexusButton variant="secondary" size="sm">
                        EXPORT
                      </NexusButton>
                    </div>
                  </div>
                </GlassPanel>
              </HologramEffect>
            </div>

            {/* AI Neural Interface */}
            <Tilt3D intensity={12}>
              <HologramEffect>
                <GlassPanel animate={false}>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Brain className="text-nexus-electric-violet" size={24} />
                      <h3 className="text-lg font-bold text-nexus-hot-pink">Neural AI</h3>
                    </div>
                    <p className="text-nexus-dim-blue text-sm">
                      Quantum-powered analytics processing financial data in real-time.
                    </p>

                    {/* Neural nodes animation */}
                    <div className="space-y-2">
                      {['Pattern Recognition', 'Risk Analysis', 'Prediction'].map((label, idx) => (
                        <motion.div
                          key={label}
                          className="flex items-center gap-2"
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.2 }}
                        >
                          <motion.div
                            className="w-2 h-2 rounded-full bg-nexus-cyber-cyan"
                            animate={{ scale: [1, 1.5, 1] }}
                            transition={{ duration: 2, repeat: Infinity, delay: idx * 0.3 }}
                          />
                          <span className="text-xs text-nexus-dim-blue">{label}</span>
                        </motion.div>
                      ))}
                    </div>

                    <NexusButton variant="ghost" size="sm" className="w-full mt-4">
                      QUERY AI
                    </NexusButton>
                  </div>
                </GlassPanel>
              </HologramEffect>
            </Tilt3D>
          </motion.div>

          {/* Floating Transaction Panels */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
            variants={itemVariants}
          >
            {[
              { title: 'Real-Time Transactions', icon: Zap, count: 2847 },
              { title: 'Market Alerts', icon: AlertCircle, count: 12 },
            ].map((panel, idx) => (
              <Tilt3D key={idx} intensity={10}>
                <GlassPanel>
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-bold text-nexus-cyber-cyan">{panel.title}</h3>
                    <panel.icon className="text-nexus-hot-pink" size={20} />
                  </div>
                  <div className="text-4xl font-black text-transparent bg-gradient-to-r from-nexus-cyber-cyan to-nexus-electric-violet bg-clip-text">
                    {panel.count}
                  </div>
                  <p className="text-nexus-dim-blue text-sm mt-2">
                    {idx === 0 ? 'Processing across quantum network' : 'Requires immediate attention'}
                  </p>
                </GlassPanel>
              </Tilt3D>
            ))}
          </motion.div>

          {/* AI Assistant Interface */}
          <motion.div variants={itemVariants}>
            <HologramEffect>
              <GlassPanel>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-6">
                    <Cpu className="text-nexus-electric-violet" size={24} />
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-nexus-cyber-cyan to-nexus-hot-pink bg-clip-text text-transparent">
                      Quantum Finance Assistant
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {[
                      'Portfolio optimization recommendations',
                      'Risk assessment and mitigation strategies',
                      'Predictive market analysis',
                    ].map((item, idx) => (
                      <motion.div
                        key={idx}
                        className="flex items-center gap-3 p-3 bg-nexus-deep-space/40 rounded border border-nexus-cyber-cyan/10"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <motion.div
                          className="w-2 h-2 rounded-full bg-nexus-cyber-cyan"
                          animate={{ opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                        />
                        <span className="text-sm text-nexus-silver-glow">{item}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex gap-3 mt-6">
                    <NexusButton variant="primary" className="flex-1">
                      ACTIVATE AI
                    </NexusButton>
                    <NexusButton variant="secondary">
                      SETTINGS
                    </NexusButton>
                  </div>
                </div>
              </GlassPanel>
            </HologramEffect>
          </motion.div>

          {/* Footer Status */}
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <p className="text-nexus-dim-blue text-xs font-mono tracking-widest uppercase">
              ► SYSTEM STATUS: ONLINE | QUANTUM PROCESSORS: 100% | AI NODES: ACTIVE | SECURITY: ENCRYPTED
            </p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default CyberpunkDashboard;
