/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Cyberpunk palette colors
        cyber: {
          obsidian: '#070B14',
          cyan: '#00F5FF',
          pink: '#FF2E9A',
          violet: '#7C4DFF',
          // Additional accent shades
          cyanLight: '#66FFFF',
          pinkLight: '#FF6EBB',
          violetLight: '#B580FF',
        },
        // NEXUS Design System Colors - Premium Cyberpunk Fintech
        nexus: {
          'cyber-cyan': '#00F5FF',      // Neon cyan - primary accent
          'hot-pink': '#FF2E9A',        // Hot pink - secondary accent
          'electric-violet': '#7C4DFF', // Electric violet - tertiary
          'ice-blue': '#00D9FF',        // Ice blue - glow accents
          'obsidian': '#070B14',        // Dark obsidian - base background
          'deep-space': '#0A0E1F',      // Deep space - surface background
          'quantum-blue': '#1E3A8A',    // Quantum blue - panel background
          'neon-purple': '#A855F7',     // Neon purple - alternative accent
          'silver-glow': '#E8ECEF',     // Silver glow - text primary
          'dim-blue': '#64748B',        // Dim blue - text secondary
        },
        // Legacy colors (maintained for backward compatibility)
        charcoal: {
          950: '#020408',
          900: '#070b14',
          800: '#0c1220',
          700: '#101828',
          600: '#162035',
          500: '#1e2d47',
          400: '#2d4060',
          300: '#4a6080',
          200: '#8aaac8',
          100: '#cde4f5',
        },
        amber: {
          200: '#b2f5fd',
          300: '#67edfc',
          400: '#00f5ff',
          500: '#00d4e0',
          600: '#0099a8',
          700: '#006d78',
        },
        teal: { 400: '#ff6ec4', 500: '#ff2e9a' },
        danger: { 400: '#ff2e9a' },
        success: { 400: '#00f5c4' },
        info: { 400: '#00f5ff' },
        primary: {
          400: '#a78bff',
          500: '#7c4dff',
          600: '#5a32e0',
          700: '#3d1fb5',
        },
        accent: {
          pink: '#ff2e9a',
          purple: '#7c4dff',
          cyan: '#00f5ff',
          emerald: '#00f5c4',
        }
      },
      backgroundImage: {
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(0,245,255,0.03))',
        'neon-gradient': 'linear-gradient(90deg, #ff2e9a, #7c4dff, #00f5ff)',
      },
      boxShadow: {
        'glass': '0 8px 40px 0 rgba(0, 0, 0, 0.7)',
        'neon-blue': '0 0 20px rgba(0, 245, 255, 0.55)',
        'neon-purple': '0 0 20px rgba(124, 77, 255, 0.55)',
        'neon-pink': '0 0 20px rgba(255, 46, 154, 0.55)',
        'glow-bio-green': '0 0 30px rgba(0, 245, 196, 0.5)',
        'glow-quantum': '0 0 30px rgba(124, 77, 255, 0.5)',
        'glow-cyan': '0 0 25px rgba(0, 245, 255, 0.5)',
        'glow-pink': '0 0 25px rgba(255, 46, 154, 0.55)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        // NEXUS animations
        'glitch': 'glitch 0.3s ease-in-out',
        'scanlines': 'scanlines 1.5s ease-in-out infinite',
        'float3d': 'float3d 3s ease-in-out infinite',
        'ripple': 'ripple 0.6s ease-out',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(0, 245, 255, 0.3)' },
          '100%': { boxShadow: '0 0 28px rgba(0, 245, 255, 0.8)' },
        },
        // Cyberpunk keyframes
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
      }
    },
  },
  plugins: [],
}
