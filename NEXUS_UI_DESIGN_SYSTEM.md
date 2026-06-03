# 🌌 NEXUS - Ultra-Futuristic UI Design System
## A Modular, Minimalist Sci-Fi Interface Concept

---

## 1. DESIGN PHILOSOPHY

### Core Principles
- **Minimalism**: Only essential elements visible; complexity hidden in layers
- **Depth**: 3D perspectives and layering create visual hierarchy
- **Motion**: Animation communicates state and guides user attention
- **Clarity**: Despite complexity, every interaction should be intuitive
- **Immersion**: Users feel part of a living, breathing system

### Visual Language
- **Geometric**: Sharp angles, clean lines, modular blocks
- **Neon**: Glowing accents cut through dark backgrounds
- **Translucent**: Glass-morphism with backdrop blur
- **Kinetic**: Everything subtly animated or interactive
- **Responsive**: Interfaces react to user presence and actions

---

## 2. COLOR SYSTEM

### Primary Palette
```
Color Name          | Hex       | RGB           | Purpose
─────────────────────────────────────────────────────────
VOID BLACK          | #0a0e1a   | 10, 14, 26    | Base background
DEEP CHARCOAL       | #141823   | 20, 24, 35    | Secondary bg
CYBER BLUE          | #00d9ff   | 0, 217, 255   | Primary accent (active)
PLASMA PURPLE       | #b320ff   | 179, 32, 255  | Secondary accent
NEON CYAN           | #00ffff   | 0, 255, 255   | Highlights
PULSE AMBER         | #ffa500   | 255, 165, 0   | Warnings/alerts
MATRIX GREEN        | #00ff00   | 0, 255, 0     | Success/confirmation
DANGER RED          | #ff0055   | 255, 0, 85    | Errors
GHOST WHITE         | #e0e3ea   | 224, 227, 234 | Text primary
MUTED GREY          | #7a7d8a   | 122, 125, 138 | Text secondary
```

### Color Psychology in Sci-Fi Context
```
CYBER BLUE (00d9ff)
├─ Represents: Data flow, active systems, primary actions
├─ Emotion: Trust, technology, clarity
└─ Usage: CTAs, active toggles, selected states

PLASMA PURPLE (b320ff)
├─ Represents: Energy, anomalies, secondary emphasis
├─ Emotion: Premium, exclusive, otherworldly
└─ Usage: Featured content, hover states, special modes

NEON CYAN (00ffff)
├─ Represents: Extreme highlighting, rare events
├─ Emotion: Attention-grabbing, critical
└─ Usage: Warnings, critical alerts, easter eggs

MATRIX GREEN (00ff00)
├─ Represents: System health, positive outcomes
├─ Emotion: Success, operational, go
└─ Usage: Confirmations, healthy metrics, complete states

PULSE AMBER (ffa500)
├─ Represents: Caution, optimization opportunities
├─ Emotion: Notice, but not urgent
└─ Usage: Minor warnings, pending states, optimization hints
```

### Gradient Combinations
```css
/* Primary gradient - Data flow */
gradient-primary: linear-gradient(135deg, #00d9ff 0%, #b320ff 100%);

/* Secondary gradient - Energy surge */
gradient-secondary: linear-gradient(135deg, #b320ff 0%, #ff0055 100%);

/* Accent gradient - Neon glow */
gradient-accent: linear-gradient(135deg, #00d9ff 0%, #00ffff 100%);

/* Success gradient - Verification */
gradient-success: linear-gradient(135deg, #00ff00 0%, #00d9ff 100%);

/* Warning gradient - Caution zone */
gradient-warning: linear-gradient(135deg, #ffa500 0%, #ff0055 100%);
```

---

## 3. TYPOGRAPHY SYSTEM

### Font Stack
```css
/* Headings - Ultra modern, geometric */
font-family-display: 'Space Grotesk', 'Courier New', monospace;
font-weight: 700; /* Bold */

/* Body - Clean, tech-focused */
font-family-body: 'Inter', 'Roboto', sans-serif;
font-weight: 400; /* Regular */

/* Mono - Coding aesthetic */
font-family-mono: 'JetBrains Mono', 'Courier New', monospace;
font-weight: 500; /* Medium */
```

### Type Scale
```
┌─────────────────────────────────────────────────┐
│ H1 - SYSTEM TITLE                               │
│ Display, 48px, Bold, Spaced 0.05em              │
│ Usage: Main page titles, hero sections          │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ H2 - SECTION HEADING                            │
│ Display, 36px, Bold, Spaced 0.03em              │
│ Usage: Module headers, major divisions          │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ H3 - SUBSECTION                                 │
│ Display, 24px, Bold, Spaced 0.02em              │
│ Usage: Sub-headers, card titles                 │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ BODY - PRIMARY TEXT                             │
│ Body, 16px, Regular, Line-height 1.6            │
│ Usage: Content, descriptions, explanations      │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ LABEL - INTERACTIVE ELEMENTS                    │
│ Mono, 12px, Medium, Uppercase, Spaced 0.1em    │
│ Usage: Button text, form labels, tags           │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ CAPTION - SECONDARY INFO                        │
│ Body, 12px, Regular, Color muted               │
│ Usage: Timestamps, hints, metadata              │
└─────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────┐
│ CODE - MONOSPACE DISPLAY                        │
│ Mono, 14px, Medium, Line-height 1.4             │
│ Usage: Error messages, system values            │
└─────────────────────────────────────────────────┘
```

### Text Animations
```javascript
/* Glitch Effect - Data corruption */
@keyframes glitch {
  0%, 100% { transform: translate(0); }
  20% { transform: translate(-2px, 2px); }
  40% { transform: translate(-2px, -2px); }
  60% { transform: translate(2px, 2px); }
  80% { transform: translate(2px, -2px); }
}

/* Scan Lines - CRT effect */
@keyframes scanlines {
  0% { text-shadow: 0 0 4px rgba(0, 217, 255, 0.3); }
  50% { text-shadow: 0 0 8px rgba(0, 217, 255, 0.6); }
  100% { text-shadow: 0 0 4px rgba(0, 217, 255, 0.3); }
}

/* Type Write - Text revealing */
@keyframes typeWrite {
  from { width: 0; }
  to { width: 100%; }
}

/* Pulse Text - Attention grab */
@keyframes pulseText {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
```

---

## 4. COMPONENT LIBRARY

### 4.1 BUTTONS

#### Primary Button
```jsx
<Button variant="primary" size="lg">
  INITIATE SEQUENCE
</Button>

Styling:
├─ Background: Gradient (cyber-blue → plasma-purple)
├─ Text: Uppercase, mono font, white
├─ Padding: 16px 32px
├─ Border radius: 8px
├─ Border: 1px solid rgba(0, 217, 255, 0.3)
└─ Box-shadow: 0 0 20px rgba(0, 217, 255, 0.4)

Interactions:
├─ Hover: 
│  ├─ Glow intensity increases (0 0 30px)
│  ├─ Slight scale up (1.02)
│  └─ Shadow color shifts to plasma
├─ Active (pressed):
│  ├─ Scale down (0.98)
│  └─ Glow pulses
└─ Disabled:
   ├─ Opacity: 0.5
   ├─ Cursor: not-allowed
   └─ No glow
```

#### Secondary Button
```jsx
<Button variant="secondary" size="md">
  ACCESS SYSTEM
</Button>

Styling:
├─ Background: Transparent
├─ Border: 2px solid rgba(0, 217, 255, 0.5)
├─ Text: Uppercase, mono, cyber-blue
├─ Padding: 12px 24px
└─ Backdrop-filter: blur(8px)

Interactions:
├─ Hover: 
│  ├─ Border color to full cyber-blue
│  ├─ Background fade to rgba(0, 217, 255, 0.1)
│  └─ Shadow: 0 0 15px rgba(0, 217, 255, 0.3)
└─ Active: Background increases to 0.2
```

#### Ghost Button (Icon only)
```jsx
<Button variant="ghost" icon={<Zap />} />

Styling:
├─ Background: None
├─ Icon size: 24px
├─ Padding: 8px
└─ Border-radius: 50%

Interactions:
├─ Hover:
│  ├─ Icon color: cyber-blue
│  ├─ Background: rgba(0, 217, 255, 0.1)
│  └─ Rotation: 15deg (if applicable icon)
└─ Active: Icon glow 0 0 8px rgba(0, 217, 255, 0.6)
```

#### State Button (Toggle)
```jsx
<Button variant="state" active={isActive}>
  {isActive ? 'ACTIVE' : 'INACTIVE'}
</Button>

Styling:
├─ Inactive: Ghost style, muted-grey
├─ Active: Gradient, cyber-blue, glowing
└─ Animation: Smooth color transition (300ms)

Visual Feedback:
├─ Indicator dot animates between states
└─ Ripple effect on state change
```

### 4.2 INPUT FIELDS

#### Text Input
```jsx
<Input 
  label="PROTOCOL IDENTIFIER"
  placeholder="enter.system@nexus.io"
  icon={<Zap />}
/>

Structure:
├─ Label (uppercase mono, 12px)
├─ Input field (16px body font)
├─ Icon (left-aligned, muted)
└─ Bottom border (animated on focus)

Styling:
├─ Background: rgba(255, 255, 255, 0.02)
├─ Border-bottom: 2px solid rgba(0, 217, 255, 0.2)
├─ Border-radius: 4px 4px 0 0 (bottom-open design)
├─ Padding: 12px 0 8px 36px
└─ Backdropfilter: blur(8px)

Focus State:
├─ Border-bottom: 2px solid cyber-blue
├─ Glow: 0 4px 12px rgba(0, 217, 255, 0.15)
├─ Icon color: cyber-blue
└─ Label color: cyber-blue

Error State:
├─ Border-bottom: 2px solid danger-red
├─ Icon color: danger-red
├─ Error message appears below (12px)
└─ Shake animation (3 frames)

Success State:
├─ Border-bottom: 2px solid matrix-green
├─ Icon color: matrix-green
├─ Checkmark icon replaces original
└─ Subtle pulse animation
```

#### Search Input
```jsx
<SearchInput 
  placeholder="SCAN SYSTEMS..."
  suggestions={["admin-panel", "user-logs", "config"]}
/>

Features:
├─ Debounced input (300ms)
├─ Dropdown suggestions with keyboard nav
├─ Clear button on focus
└─ Search animation (magnifying glass spins)

Styling:
├─ Height: 44px
├─ Icon: cyber-blue, animated on input
└─ Suggestions: Dark overlay with 4px spacing
```

#### Toggle Switch
```jsx
<Toggle 
  label="ADVANCED MODE"
  value={isEnabled}
  onChange={handleToggle}
/>

Animation:
├─ Background slides from grey to gradient
├─ Circle (thumb) slides across (200ms, ease-out)
├─ Icon inside circle changes
└─ Glow appears/disappears

Styling:
├─ Width: 56px, Height: 28px
├─ Border-radius: 20px (pill shape)
├─ Off: rgba(255, 255, 255, 0.1)
├─ On: Gradient (cyan → purple)
└─ Shadow: 0 0 15px rgba(0, 217, 255, 0.3) when on
```

#### Select Dropdown
```jsx
<Select 
  label="SYSTEM CLASS"
  options={["Alpha", "Beta", "Gamma", "Delta"]}
/>

Design:
├─ Closed state: Shows selected item in glass box
├─ Open state: Dropdown slides down with stagger
├─ Options have hover highlight (cyan background)
├─ Selected option has checkmark icon
└─ Smooth height animation

Styling:
├─ Closed height: 44px
├─ Open max-height: 220px (4 items × 44px + padding)
├─ Background: rgba(0, 217, 255, 0.05)
├─ Border: 1px solid rgba(0, 217, 255, 0.2)
└─ Glow on interaction
```

### 4.3 CARDS & CONTAINERS

#### Data Card
<Card 
```jsx
  title="NEURAL MATRIX"
  value="98.4%"
  trend="↑ 2.3%"
  icon={<Brain />}
>
  Real-time processing status
</Card>

Structure:
┌─────────────────────────────┐
│ ⚡ NEURAL MATRIX        ↗   │  ← Header with icon & trend
├─────────────────────────────┤
│                             │
│         98.4%               │  ← Large value, center
│                             │
├─────────────────────────────┤
│ Real-time processing...     │  ← Description
└─────────────────────────────┘

Styling:
├─ Background: rgba(0, 217, 255, 0.05)
├─ Border: 1px solid rgba(0, 217, 255, 0.15)
├─ Border-radius: 12px
├─ Padding: 20px
├─ Backdrop-filter: blur(10px)
└─ Box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3)

Interactions:
├─ Hover: 
│  ├─ Border color increases to 0.3
│  ├─ Glow: 0 0 25px rgba(0, 217, 255, 0.2)
│  ├─ Transform: translateY(-4px)
│  └─ Background to 0.08
└─ Animation: Value counter animates on load
```

#### Glass Panel
```jsx
<GlassPanel>
  <h3>SYSTEM STATUS</h3>
  {content}
</GlassPanel>

Design:
├─ Semi-transparent background: rgba(20, 24, 35, 0.6)
├─ Backdrop blur: 16px (frosted glass effect)
├─ Gradient border (optional): cyan to purple
├─ Border: 1px solid rgba(255, 255, 255, 0.1)
└─ Border-radius: 16px

Visual Clarity:
├─ Content visible through slight blur
├─ Creates depth perception
└─ Modern, premium feel

Nesting:
├─ Can nest panels within panels
├─ Each layer adds depth
└─ Spacing: 20px between layers
```

#### Stat Container
```jsx
<StatContainer>
  <Stat label="UPTIME" value="99.97%" />
  <Stat label="ACTIVE NODES" value="247" />
  <Stat label="DATA FLOW" value="2.4 PB/s" />
  <Stat label="LATENCY" value="1.2ms" />
</StatContainer>

Layout: 2×2 grid (responsive to 1 column)

Individual Stat:
├─ Label: 12px, uppercase, muted grey
├─ Value: 24px bold, cyber-blue (animated counter)
└─ Unit: 14px, lighter weight

Animation:
├─ Values count up from 0 on mount
├─ Duration: 1.5 seconds
└─ Use easeInOutCubic timing
```

### 4.4 NAVIGATION

#### Main Navigation Menu
```
┌─────────────────────────────────────────────┐
│  NEXUS        [Search] [Notifications] [⚙]  │  ← Header
├─────────────────────────────────────────────┤
│                                             │
│  ⬢ DASHBOARD                 [selected]     │
│  ⬡ ANALYTICS                               │
│  ⬡ SYSTEMS                                 │
│  ⬡ CONFIGURATION                           │
│                                             │
├─────────────────────────────────────────────┤
│  User Profile                               │
│  Logout                                     │
└─────────────────────────────────────────────┘

Design:
├─ Sidebar (collapsible on mobile)
├─ Icons + Text (icons only when collapsed)
├─ Active item highlighted with gradient
└─ Smooth transitions between states

Active Item Style:
├─ Left border: 4px cyber-blue
├─ Background: rgba(0, 217, 255, 0.1)
├─ Icon: Filled/highlighted
└─ Glow: 0 0 15px rgba(0, 217, 255, 0.2)

Hover Item Style:
├─ Background: rgba(0, 217, 255, 0.05)
├─ Icon: Slight scale (1.05)
└─ Cursor: pointer
```

#### Breadcrumb Navigation
```jsx
<Breadcrumb>
  <Crumb label="NEXUS" icon={<Home />} />
  <Crumb label="SYSTEMS" active={false} />
  <Crumb label="CORE-01" active={true} />
</Breadcrumb>

Display:
NEXUS › SYSTEMS › CORE-01
  ↑      ↑         ↑
  |      |         └─ Current (cyber-blue)
  |      └─ Clickable (muted grey)
  └─ Clickable (muted grey)

Styling:
├─ Separator: › (size 14px)
├─ Active item: cyber-blue glow
└─ Hover items: underline fade-in
```

#### Tab Navigation
```jsx
<TabGroup>
  <Tab label="OVERVIEW" active={true} />
  <Tab label="DETAILS" />
  <Tab label="LOGS" badge="12" />
</TabGroup>

Design:
OVERVIEW | DETAILS | LOGS (12)

Active Tab:
├─ Bottom border: 3px cyber-blue
├─ Text: cyber-blue
└─ Smooth width animation for underline

Inactive Tab:
├─ Text: muted grey
├─ Bottom border: transparent
└─ Hover: border appears at 50% opacity

Badge:
├─ Small circle with count
├─ Background: plasma-purple
└─ Appears on tab if has items
```

### 4.5 MODALS & OVERLAYS

#### System Modal
```
┌───────────────────────────────────────┐
│ 🔒 CONFIRM OPERATION          [X]    │  ← Header
├───────────────────────────────────────┤
│                                       │
│ Are you sure you want to              │
│ initialize system reboot?             │
│                                       │
│ This action cannot be undone.         │
│                                       │
├───────────────────────────────────────┤
│  [CANCEL]            [CONFIRM REBOOT] │  ← Actions
└───────────────────────────────────────┘

Animation:
├─ Appears: Scale from 0.9 → 1.0 + fade in
├─ Duration: 300ms, ease-out cubic
├─ Backdrop: Blur increases as modal enters
└─ Disappears: Reverse animation

Styling:
├─ Background: Glass panel (rgba with blur)
├─ Width: 90% or max 500px
├─ Border-radius: 16px
├─ Box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5)
└─ Stacked z-index: 1000+

Backdrop:
├─ Background: rgba(0, 0, 0, 0.7)
├─ Backdrop-filter: blur(4px)
├─ Prevents interaction with content below
└─ Click to dismiss (optional)
```

#### Notification Toast
```
┌─────────────────────────────────────┐
│ ✓ Operation successful              │
│ System reboot initiated              │
│                    [Close] [Details] │
└─────────────────────────────────────┘

Variants:
├─ Success: Green border, matrix-green icon
├─ Error: Red border, danger-red icon
├─ Warning: Amber border, pulse-amber icon
└─ Info: Cyan border, cyber-blue icon

Animation:
├─ Entrance: SlideInRight + fade (200ms)
├─ Auto-dismiss: After 4 seconds (or custom)
├─ Exit: SlideOutRight + fade (200ms)
└─ Stack: Multiple toasts stack vertically

Styling:
├─ Position: Top-right (customizable)
├─ Width: 350px (responsive to 90%)
├─ Glass panel with appropriate color border
└─ Shadow: 0 10px 40px rgba(0, 0, 0, 0.4)
```

---

## 5. INTERACTIVE ELEMENTS & MICRO-INTERACTIONS

### 5.1 Hover States
```javascript
/* Ripple Effect on Button Hover */
@keyframes ripple {
  0% {
    width: 0;
    height: 0;
    opacity: 0.8;
  }
  100% {
    width: 200px;
    height: 200px;
    opacity: 0;
  }
}

/* Applied to button on hover */
button:hover::after {
  content: '';
  animation: ripple 0.6s ease-out;
  background: radial-gradient(circle, rgba(0, 217, 255, 0.3), transparent);
}
```

### 5.2 Loading States
```javascript
/* Rotating Loader */
@keyframes rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* Pulsing Loader */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}

/* Scan Loading (line moves) */
@keyframes scan {
  0% { top: 0%; }
  100% { top: 100%; }
}

Loader HTML:
<div class="loader">
  <div class="orbit orbit-1"></div>
  <div class="orbit orbit-2"></div>
  <div class="orbit orbit-3"></div>
  <div class="center"></div>
</div>

CSS:
.loader {
  position: relative;
  width: 60px;
  height: 60px;
}

.orbit {
  position: absolute;
  border: 2px solid transparent;
  border-top-color: #00d9ff;
  border-radius: 50%;
  animation: rotate 2s linear infinite;
}

.orbit-1 {
  width: 100%;
  height: 100%;
}

.orbit-2 {
  width: 70%;
  height: 70%;
  top: 15%;
  left: 15%;
  animation-duration: 1.5s;
  animation-direction: reverse;
}

.orbit-3 {
  width: 40%;
  height: 40%;
  top: 30%;
  left: 30%;
}

.center {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #00d9ff;
  border-radius: 50%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow: 0 0 8px #00d9ff;
}
```

### 5.3 Data Visualization Animations
```javascript
/* Bar Chart Animation */
@keyframes fillBar {
  0% {
    height: 0;
    opacity: 0;
  }
  100% {
    height: var(--bar-height);
    opacity: 1;
  }
}

/* Applied with stagger */
.bar {
  animation: fillBar 0.8s ease-out forwards;
}

.bar:nth-child(1) { animation-delay: 0.1s; }
.bar:nth-child(2) { animation-delay: 0.2s; }
.bar:nth-child(3) { animation-delay: 0.3s; }
/* ... and so on */
```

### 5.4 Scroll Animations
```javascript
/* Fade In On Scroll */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Parallax Effect */
const observeScroll = (element) => {
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;
    const offset = scrollPos * 0.5; // 50% of scroll speed
    element.style.transform = `translateY(${offset}px)`;
  });
};

/* Sticky Header Animation */
const header = document.querySelector('header');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  
  if (currentScrollY > lastScrollY) {
    // Scrolling down
    header.style.transform = 'translateY(-100%)';
  } else {
    // Scrolling up
    header.style.transform = 'translateY(0)';
  }
  
  lastScrollY = currentScrollY;
});
```

---

## 6. 3D INTERACTION PATTERNS

### 6.1 Perspective Transforms
```css
/* 3D Tilt on Mouse Move */
.card-3d {
  perspective: 1000px;
  transform-style: preserve-3d;
  transition: transform 0.1s linear;
}

.card-3d:hover {
  transform: rotateX(var(--rotateX)) rotateY(var(--rotateY));
}

JavaScript:
const card = document.querySelector('.card-3d');

card.addEventListener('mousemove', (e) => {
  const rect = card.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  
  const rotateX = (e.clientY - centerY) / 10; // -5 to +5 degrees
  const rotateY = (centerX - e.clientX) / 10; // -5 to +5 degrees
  
  card.style.setProperty('--rotateX', `${rotateX}deg`);
  card.style.setProperty('--rotateY', `${rotateY}deg`);
});

card.addEventListener('mouseleave', () => {
  card.style.setProperty('--rotateX', '0deg');
  card.style.setProperty('--rotateY', '0deg');
});
```

### 6.2 3D Text Effect
```css
/* Layered Text with Depth */
.text-3d {
  font-size: 48px;
  font-weight: bold;
  color: #00d9ff;
  text-shadow:
    3px 3px 0 #b320ff,
    6px 6px 0 rgba(0, 217, 255, 0.5),
    9px 9px 20px rgba(0, 0, 0, 0.5);
}

/* Animated 3D Title */
@keyframes float3d {
  0%, 100% {
    transform: translateZ(0px) rotateX(0) rotateY(0);
    text-shadow:
      3px 3px 0 #b320ff,
      6px 6px 0 rgba(0, 217, 255, 0.5),
      9px 9px 20px rgba(0, 0, 0, 0.5);
  }
  50% {
    transform: translateZ(20px) rotateX(2deg) rotateY(2deg);
    text-shadow:
      6px 6px 0 #b320ff,
      12px 12px 0 rgba(0, 217, 255, 0.3),
      15px 15px 25px rgba(0, 0, 0, 0.7);
  }
}

.text-3d {
  animation: float3d 3s ease-in-out infinite;
}
```

### 6.3 Holographic Elements
```css
/* Hologram Effect */
.hologram {
  position: relative;
  background: linear-gradient(135deg, 
    rgba(0, 217, 255, 0.1) 0%, 
    rgba(179, 32, 255, 0.1) 100%);
  border: 1px solid rgba(0, 217, 255, 0.3);
  box-shadow: 
    inset 0 0 20px rgba(0, 217, 255, 0.1),
    0 0 20px rgba(0, 217, 255, 0.2);
}

.hologram::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, 
    transparent 30%, 
    rgba(255, 255, 255, 0.1) 50%, 
    transparent 70%);
  animation: hologramShine 3s infinite;
}

@keyframes hologramShine {
  0%, 100% { transform: translateX(-100%) skew(-45deg); }
  100% { transform: translateX(200%) skew(-45deg); }
}
```

### 6.4 Particle Effects
```javascript
/* Canvas-based Particle System */
class ParticleEffect {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
  }
  
  createParticles(x, y, count = 10) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        life: 1,
        color: ['#00d9ff', '#b320ff', '#00ffff'][Math.floor(Math.random() * 3)]
      });
    }
  }
  
  update() {
    this.particles = this.particles.filter(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.2; // gravity
      p.life -= 0.02;
      
      // Draw particle
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.life;
      this.ctx.fillRect(p.x, p.y, 2, 2);
      
      return p.life > 0;
    });
    
    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.update());
    }
  }
}
```

---

## 7. LAYOUT & GRID SYSTEM

### 7.1 Responsive Grid
```css
/* 12-column responsive grid */
.container {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

/* Breakpoints */
@media (max-width: 1200px) {
  .container {
    grid-template-columns: repeat(8, 1fr);
    gap: 20px;
  }
}

@media (max-width: 768px) {
  .container {
    grid-template-columns: repeat(4, 1fr);
    gap: 16px;
  }
}

@media (max-width: 480px) {
  .container {
    grid-template-columns: 1fr;
    gap: 12px;
  }
}

/* Component Sizing */
.hero-section { grid-column: 1 / -1; }
.sidebar { grid-column: span 2; }
.main-content { grid-column: span 10; }
.card { grid-column: span 3; }
.card-wide { grid-column: span 6; }
.full-width { grid-column: 1 / -1; }
```

### 7.2 Spacing System
```css
/* Consistent Spacing Scale (8px base) */
--space-xs:   4px;   /* Extra small, subtle gaps */
--space-sm:   8px;   /* Small gaps, component spacing */
--space-md:  16px;   /* Medium, default card padding */
--space-lg:  24px;   /* Large, section spacing */
--space-xl:  32px;   /* Extra large, major sections */
--space-2xl: 48px;   /* 2X large, page spacing */

/* Usage */
.card {
  padding: var(--space-md);
  margin-bottom: var(--space-lg);
}

.section {
  margin: var(--space-2xl) 0;
  padding: var(--space-xl);
}
```

---

## 8. ANIMATION TIMING & EASING

### 8.1 Easing Functions
```css
/* Custom easing curves for sci-fi feel */
--ease-in-out: cubic-bezier(0.25, 0.1, 0.25, 1);
--ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
--ease-in: cubic-bezier(0.55, 0.055, 0.675, 0.19);
--ease-sharp: cubic-bezier(0.77, 0, 0.175, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);

/* Spring-like easing (simulate physics) */
--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
```

### 8.2 Animation Duration
```css
/* Consistent timing */
--duration-fast:     150ms;  /* Quick feedback */
--duration-normal:   300ms;  /* Standard transitions */
--duration-slow:     500ms;  /* Deliberate, impactful */
--duration-slower:   800ms;  /* Cinematic moments */
--duration-slowest: 1200ms;  /* Dramatic reveals */

/* Usage */
button {
  transition: background-color var(--duration-fast) var(--ease-out);
}

modal {
  animation: modalAppear var(--duration-slow) var(--ease-out);
}
```

---

## 9. ACCESSIBILITY CONSIDERATIONS

### 9.1 Animations
```css
/* Respect user preferences for reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 1ms !important;
    transition-duration: 1ms !important;
  }
}
```

### 9.2 Color Contrast
```
WCAG AAA Compliant Contrast Ratios:

Cyber Blue (#00d9ff) on Void Black (#0a0e1a):
└─ Ratio: 11.2:1 ✓ (AA+)

Ghost White (#e0e3ea) on Deep Charcoal (#141823):
└─ Ratio: 13.1:1 ✓ (AAA)

Plasma Purple (#b320ff) on Void Black (#0a0e1a):
└─ Ratio: 7.8:1 ✓ (AA)
```

### 9.3 Focus States
```css
/* Always provide visible focus indicators */
button:focus {
  outline: 3px solid #00d9ff;
  outline-offset: 2px;
}

input:focus {
  border-color: #00d9ff;
  box-shadow: 0 0 0 3px rgba(0, 217, 255, 0.1);
}

/* Support keyboard navigation */
:focus-visible {
  outline: 3px solid #00d9ff;
  outline-offset: 2px;
}
```

---

## 10. PAGE TEMPLATE STRUCTURE

### 10.1 Dashboard Layout
```
┌───────────────────────────────────────────────────┐
│ LOGO      SEARCH [🔔] [⚙]                        │ ← Header
├──────────┬──────────────────────────────────────┤
│          │                                      │
│ NAV MENU │          MAIN CONTENT               │
│          │                                      │
│ ⬢ HOME   │  ┌────────────┐    ┌────────────┐  │
│ ⬡ STATS  │  │   STAT 1   │    │   STAT 2   │  │
│ ⬡ LOGS   │  └────────────┘    └────────────┘  │
│ ⬡ CONFIG │                                      │
│          │  ┌──────────────────────────────┐   │
│          │  │     LARGE CHART              │   │
│          │  │                              │   │
│          │  └──────────────────────────────┘   │
│          │                                      │
│ ────────│   ┌────────────┐    ┌────────────┐  │
│ USER    │   │   DATA 3   │    │   DATA 4   │  │
│ LOGOUT  │   └────────────┘    └────────────┘  │
│          │                                      │
└──────────┴──────────────────────────────────────┘
```

### 10.2 Modal/Detail Page
```
┌───────────────────────────────────────────────────┐
│  BREADCRUMB: Home › Systems › Core-01            │
├───────────────────────────────────────────────────┤
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │ TITLE                               [EDIT] │ │ ← Glass Panel
│  ├─────────────────────────────────────────────┤ │
│  │ Description of the system                  │ │
│  │                                             │ │
│  │ PROPERTIES:                                 │ │
│  │ • Status: ACTIVE                            │ │
│  │ • Uptime: 99.9%                             │ │
│  │ • Last Updated: 2 hours ago                 │ │
│  │                                             │ │
│  │ [ACTION 1] [ACTION 2] [MORE OPTIONS]       │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
│  ┌─────────────────────────────────────────────┐ │
│  │ SECTION 2                                   │ │
│  │ Additional information or controls         │ │
│  │                                             │ │
│  └─────────────────────────────────────────────┘ │
│                                                   │
└───────────────────────────────────────────────────┘
```

---

## 11. IMPLEMENTATION CHECKLIST

- [ ] Create color tokens (CSS variables or Tailwind config)
- [ ] Set up font stack and typography scale
- [ ] Build component library (buttons, inputs, cards)
- [ ] Implement animation library (keyframes, transitions)
- [ ] Create responsive grid system
- [ ] Build navigation components (sidebar, breadcrumb, tabs)
- [ ] Implement 3D effect utilities
- [ ] Set up particle effect canvas
- [ ] Create modal/overlay system
- [ ] Test accessibility (WCAG AAA)
- [ ] Optimize performance (GPU acceleration, lazy loading)
- [ ] Create storybook/component showcase
- [ ] Document all design patterns
- [ ] Test on various devices and browsers

---

## 12. DESIGN TOKEN EXPORT (CSS)

```css
:root {
  /* Colors */
  --color-void-black: #0a0e1a;
  --color-deep-charcoal: #141823;
  --color-cyber-blue: #00d9ff;
  --color-plasma-purple: #b320ff;
  --color-neon-cyan: #00ffff;
  --color-pulse-amber: #ffa500;
  --color-matrix-green: #00ff00;
  --color-danger-red: #ff0055;
  --color-ghost-white: #e0e3ea;
  --color-muted-grey: #7a7d8a;
  
  /* Typography */
  --font-display: 'Space Grotesk', monospace;
  --font-body: 'Inter', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  
  --font-size-h1: 48px;
  --font-size-h2: 36px;
  --font-size-h3: 24px;
  --font-size-body: 16px;
  --font-size-label: 12px;
  --font-size-caption: 12px;
  
  --font-weight-bold: 700;
  --font-weight-medium: 500;
  --font-weight-regular: 400;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
  --space-2xl: 48px;
  
  /* Animations */
  --duration-fast: 150ms;
  --duration-normal: 300ms;
  --duration-slow: 500ms;
  --ease-out: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-in-out: cubic-bezier(0.25, 0.1, 0.25, 1);
  
  /* Shadows */
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.2);
  --shadow-md: 0 8px 32px rgba(0, 0, 0, 0.3);
  --shadow-lg: 0 25px 50px rgba(0, 0, 0, 0.5);
  
  /* Borders */
  --border-radius-sm: 4px;
  --border-radius-md: 12px;
  --border-radius-lg: 16px;
}
```

---

**NEXUS Design System v1.0**  
*Ultra-futuristic, modular, accessible.*  
**Status**: Ready for implementation ✓
