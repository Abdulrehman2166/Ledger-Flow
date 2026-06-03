import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

/**
 * NEXUS Button Component
 * Versatile button with multiple variants and animations
 *
 * @param {string} variant - 'primary' | 'secondary' | 'ghost' | 'state'
 * @param {string} size - 'xs' | 'sm' | 'md' | 'lg'
 * @param {boolean} disabled - Disable button
 * @param {React.ReactNode} icon - Icon component to display
 * @param {function} onClick - Click handler
 */
export const NexusButton = ({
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
      base: 'bg-gradient-to-r from-nexus-cyber-cyan to-nexus-electric-violet text-nexus-obsidian border border-nexus-cyber-cyan/30',
      hover: 'hover:shadow-neon-blue hover:border-nexus-cyber-cyan/60',
    },
    secondary: {
      base: 'bg-transparent border-2 border-nexus-hot-pink/50 text-nexus-hot-pink backdrop-blur-md',
      hover: 'hover:bg-nexus-hot-pink/10 hover:border-nexus-hot-pink hover:shadow-neon-pink',
    },
    ghost: {
      base: 'bg-transparent text-nexus-cyber-cyan',
      hover: 'hover:bg-nexus-cyber-cyan/10',
    },
    success: {
      base: 'bg-gradient-to-r from-nexus-cyber-cyan to-emerald-500 text-nexus-obsidian border border-nexus-cyber-cyan/30',
      hover: 'hover:shadow-neon-blue',
    },
  };

  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3 text-base',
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
        sizeClass,
        className
      )}
      {...props}
    >
      {/* Ripple effect overlay */}
      {variant === 'primary' || variant === 'success' ? (
        <div className="absolute inset-0 rounded-lg overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0"
            initial={{ x: '-100%' }}
            whileHover={{ x: '100%' }}
            transition={{ duration: 0.5 }}
            style={{ pointerEvents: 'none' }}
          />
        </div>
      ) : null}

      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {Icon && <Icon size={20} />}
        {children}
      </span>
    </motion.button>
  );
};

export default NexusButton;
