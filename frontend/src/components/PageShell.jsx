import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import { pageVariants, itemVariants } from '../motion/presets';

export const PageLoader = ({ label = 'Syncing ledger data...' }) => (
  <motion.div
    className="page-loader"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
    <Loader2 className="w-9 h-9 text-amber-400 animate-spin" />
    <p className="font-mono text-[11px] text-charcoal-400 tracking-wider mt-3">{label}</p>
  </motion.div>
);

export const PageHeader = ({ title, highlight, subtitle, actions }) => (
  <motion.header
    variants={itemVariants}
    className="flex flex-wrap justify-between items-end gap-4 mb-6"
  >
    <motion.div variants={itemVariants}>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-charcoal-100">
        {title}{' '}
        {highlight && <span className="text-amber-400">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="text-charcoal-400 text-sm mt-1 max-w-xl">{subtitle}</p>
      )}
    </motion.div>
    {actions && <motion.div variants={itemVariants}>{actions}</motion.div>}
  </motion.header>
);

export const AnimatedPanel = ({ children, className = '', delay = 0, onClick }) => (
  <motion.div
    variants={itemVariants}
    transition={{ delay }}
    whileHover={{ y: -2, transition: { duration: 0.2 } }}
    onClick={onClick}
    className={`panel animated-panel ${className}`}
  >
    <span className="animated-panel-shine" aria-hidden />
    {children}
  </motion.div>
);

export const StaggerGrid = ({ children, className = '' }) => (
  <motion.div variants={pageVariants} className={className}>
    {children}
  </motion.div>
);

export const StaggerItem = ({ children, className = '' }) => (
  <motion.div variants={itemVariants} className={className}>
    {children}
  </motion.div>
);

export const AnimatedTableRow = ({ children, index = 0, className = '', onClick }) => (
  <motion.tr
    custom={index}
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0, x: -6 },
      visible: (i) => ({
        opacity: 1,
        x: 0,
        transition: { delay: i * 0.035, duration: 0.3 },
      }),
    }}
    whileHover={{ backgroundColor: 'rgba(245,158,11,0.04)' }}
    className={className}
    onClick={onClick}
  >
    {children}
  </motion.tr>
);

const PageShell = ({ children, className = '' }) => (
  <motion.div
    variants={pageVariants}
    initial="hidden"
    animate="visible"
    className={`page-shell ${className}`}
  >
    {children}
  </motion.div>
);

export default PageShell;
