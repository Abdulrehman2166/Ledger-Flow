# 🖱️ CustomCursor Animation System - Deep Dive

## Overview
The custom cursor is a sophisticated pointer system with trail effects, spring physics, and contextual animations. Located at `frontend/src/components/ui/CustomCursor.jsx`.

---

## Core Architecture

### 1. State Management
```javascript
const [visible, setVisible] = useState(false);           // Show/hide cursor
const [hovering, setHovering] = useState(false);        // Button/link detection
const [clicking, setClicking] = useState(false);        // Click state

// Position tracking
const posRef = useRef({ x: -300, y: -300 });           // Raw mouse position
const trailRefs = useRef([]);                           // Trail dot elements
const histRef = useRef(Array(TRAIL).fill({...}));      // Position history (5 frames)
```

### 2. Spring Physics
```javascript
const mx = useMotionValue(0);     // Raw X (updated instantly)
const my = useMotionValue(0);     // Raw Y (updated instantly)

// Spring-smoothed values (lag effect)
const sx = useSpring(mx, { 
  stiffness: 150,    // How quickly it follows (higher = faster)
  damping: 22,       // Resistance/bouncing (higher = less bounce)
  mass: 0.7          // Inertia weight
});
const sy = useSpring(my, {...});
```

**Spring Formula Impact**:
- **Stiffness 150**: Responsive but not instant
- **Damping 22**: Natural deceleration without oscillation
- **Mass 0.7**: Lightweight feel for quick tracking

---

## Animation Components

### Component 1: Trail System
```javascript
// 5 amber dots following the cursor
Array.from({ length: TRAIL }).map((_, i) => (
  <div
    key={i}
    ref={(el) => { trailRefs.current[i] = el; }}
    style={{
      background: 'rgba(245, 158, 11, 0.3)',  // Amber with transparency
      willChange: 'transform',                 // GPU acceleration
      zIndex: 9995
    }}
  />
))

// RAF Loop updates positions:
const tick = () => {
  const { x, y } = posRef.current;  // Latest mouse position
  
  // Shift history: newest first, oldest last
  histRef.current = [{ x, y }, ...histRef.current.slice(0, TRAIL - 1)];
  
  // Update each trail dot
  histRef.current.forEach((pt, i) => {
    const progress = 1 - i / TRAIL;  // 1.0 → 0.2 (newest to oldest)
    const size = Math.max(1, 3 * progress);
    
    el.style.transform = `translate(${pt.x - size/2}px, ${pt.y - size/2}px)`;
    el.style.width = `${size}px`;
    el.style.height = `${size}px`;
    el.style.opacity = String(0.25 * progress);  // Fade out
  });
  
  rafRef.current = requestAnimationFrame(tick);
};
```

**Visual Effect**:
```
Position History:        Trail Appearance:
[pos0] newest            ⚫ (largest, most opaque)
[pos1]                   • (medium)
[pos2]                   • (small)
[pos3]                   · (tiny)
[pos4] oldest            · (barely visible)
```

---

### Component 2: Fountain Pen Cursor
```javascript
<motion.div style={{ x: sx, y: sy }}>
  <div style={{
    transform: hovering ? 'rotate(30deg) scale(1.1)' : 'rotate(45deg)',
    transformOrigin: '0% 100%',  // Pivot at tip
    transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
    filter: 'drop-shadow(0 0 1px rgba(255,255,255,0.8)) drop-shadow(0 0 8px rgba(245,158,11,0.4))'
  }}>
```

#### Pen Body Structure:

```
        ┌─────────┐
        │ Shaft   │  (6px × 35px, dark gradient)
        └─────────┘
        ┌─────────┐
        │ Ring    │  (6px × 2px, teal accent)
        └─────────┘
        ╱ Nib    ╲  (12px × 20px, gold gradient)
       ╱           ╲
      ╱             ╲
     └───────────────┘
       │ Slit │ Hole  (Details)
```

#### Nib Gradient
```css
background: linear-gradient(135deg, 
  #fbbf24 0%,      /* Bright gold */
  #f59e0b 50%,     /* Amber */
  #b45309 100%     /* Deep bronze */
)
```

#### Transformations
```javascript
Normal State:
- rotate: 45deg (corner pen)
- scale: 1.0
- Shadow: subtle glow

Hover State (on clickable elements):
- rotate: 30deg (more vertical)
- scale: 1.1 (10% larger)
- Shadow: enhanced glow

Click State:
- scale: 0.85 (85% shrink)
- Smooth 0.1s transition
```

---

### Component 3: Precision Crosshair
```javascript
{hovering && (
  <motion.div 
    className="border border-teal-400/40"
    style={{
      width: '20px',
      height: '20px',
      left: '-10px',      // Centered on cursor
      top: '-10px'
    }}
    initial={{ scale: 0.5, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.2 }}
  />
)}
```

**Only shows** when hovering over:
- `<button>` tags
- `<a>` (links)
- Elements with `.cursor-pointer` class
- Nested elements within above

---

### Component 4: Click Ripple
```javascript
{clicking && (
  <motion.div
    className="border border-amber-500"
    style={{
      x: posRef.current.x - 15,     // Expand from click point
      y: posRef.current.y - 15,
      width: 30,
      height: 30
    }}
    initial={{ scale: 0.5, opacity: 1 }}
    animate={{ scale: 2.5, opacity: 0 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  />
)}
```

**Animation Sequence**:
```
Click Start:
- Scale: 0.5, Opacity: 1.0

Animation:
- Expands to 2.5× size
- Fades to 0 opacity
- Takes 300ms
- easeOut timing (starts fast, ends slow)

Result: Expanding circle that fades
```

---

## Event Handlers

### Mouse Move (60fps RAF)
```javascript
const onMove = (e) => {
  const { clientX: x, clientY: y } = e;
  posRef.current = { x, y };
  mx.set(x);  // Updates spring values
  my.set(y);
  if (!visible) setVisible(true);
};

window.addEventListener('mousemove', onMove, { passive: true });
```

**Performance**:
- `{ passive: true }`: Doesn't prevent default (scroll optimization)
- RAF loop runs at 60fps separately
- Direct ref updates for trail positioning

### Hover Detection
```javascript
const onOver = (e) => {
  const el = e.target;
  const hit =
    el.tagName === 'BUTTON' || 
    el.tagName === 'A' ||
    el.closest('button') || 
    el.closest('a') ||
    el.classList.contains('cursor-pointer');
  setHovering(!!hit);
};

window.addEventListener('mouseover', onOver, { passive: true });
```

**Checks**:
1. Direct button/link tag
2. Nested within button/link
3. Has `.cursor-pointer` class

### Click/Release
```javascript
const onDown = () => setClicking(true);
const onUp = () => setClicking(false);

window.addEventListener('mousedown', onDown);
window.addEventListener('mouseup', onUp);
```

### Edge Cases
```javascript
const onLeave = () => setVisible(false);  // Hide at page edge
document.body.addEventListener('mouseleave', onLeave);

// Hide default cursor
document.body.classList.add('hide-default-cursor');
```

---

## CSS Integration

### Hide System Cursor
```css
/* In global styles or tailwind config */
.hide-default-cursor {
  cursor: none;
}

/* Global style for all interactive elements */
button, a, .cursor-pointer {
  cursor: none;  /* Ensure custom cursor shows */
}
```

---

## Performance Optimizations

### 1. GPU Acceleration
```javascript
style={{ willChange: 'transform' }}  // Trail elements
style={{ transformStyle: 'preserve-3d' }}  // Main cursor
```
Tells browser to prepare GPU rendering.

### 2. RAF Loop
```javascript
const tick = () => {
  // ... update positions
  rafRef.current = requestAnimationFrame(tick);
};
```
Synchronizes with browser refresh rate (60fps on most screens).

### 3. Motion Values
```javascript
const sx = useSpring(mx, {...});  // GPU-accelerated animations
```
Framer Motion uses Web Workers when possible.

### 4. Pointer Events None
```html
<div className="pointer-events-none">
  {/* Doesn't block clicks */}
</div>
```
Cursor doesn't interfere with page interaction.

---

## Customization Guide

### Change Trail Color
```javascript
// Line 96: CustomCursor.jsx
background: 'rgba(245, 158, 11, 0.3)',  // Change these values
// Try: rgba(59, 130, 246, 0.3) for blue
```

### Adjust Trail Length
```javascript
// Line 4: CustomCursor.jsx
const TRAIL = 5;  // Change from 5 to 8 or 3
// Higher = longer tail, more visual effect
```

### Modify Spring Physics
```javascript
// Line 21-22: CustomCursor.jsx
const sx = useSpring(mx, { 
  stiffness: 150,    // ↑ Higher = faster/snappier
  damping: 22,       // ↑ Higher = less bouncy
  mass: 0.7          // ↑ Higher = heavier feel
});
```

### Change Pen Color
```javascript
// Line 154: CustomCursor.jsx
background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 50%, #b45309 100%)'
// Try: linear-gradient(135deg, #60a5fa 0%, #3b82f6 50%, #1e40af 100%)
```

### Adjust Crosshair Style
```javascript
// Line 204: CustomCursor.jsx
className="border border-teal-400/40"  // Change color/opacity
// Try: border-blue-400/60 or border-cyan-400/50
```

### Modify Click Ripple Size
```javascript
// Line 226: CustomCursor.jsx
width: 30, height: 30,  // Starting size
// Animation scales to 2.5× so 30 → 75px
```

---

## Browser Compatibility

✅ **Supports**:
- Chrome/Edge (best performance)
- Firefox (good performance)
- Safari (GPU acceleration)
- Mobile browsers (hidden by default)

⚠️ **Limitations**:
- requestAnimationFrame depends on browser refresh rate
- Touch events don't trigger cursor (mobile)
- Some CSS filters not fully supported on older browsers

---

## Animation Timing Reference

| Component | Animation | Duration | Easing |
|-----------|-----------|----------|--------|
| Trail | Position update | RAF (60fps) | linear |
| Pen rotation | Hover effect | 250ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Pen scale | Click | 100ms | linear |
| Crosshair | Fade in | 200ms | ease-out |
| Ripple | Expand & fade | 300ms | ease-out |
| Spring | Continuous | Dynamic | Spring physics |

---

## Debug Tips

### Check if cursor is visible
```javascript
// In browser console
document.querySelector('[style*="x:"]');  // Should return the main cursor div
```

### Monitor RAF performance
```javascript
// Add to tick() function
let lastTime = performance.now();
const tick = () => {
  const now = performance.now();
  const delta = now - lastTime;
  console.log('Frame time:', delta.toFixed(2) + 'ms');
  lastTime = now;
  // ... rest of tick
};
```

### Test hover detection
```javascript
// Add to onOver() function
console.log('Hovering:', hit);
```

---

## Integration in App.jsx

```javascript
import CustomCursor from './components/ui/CustomCursor';

const App = () => (
  <AuthProvider>
    <Router>
      <CustomCursor />  {/* Must be at root level */}
      {/* Rest of app */}
    </Router>
  </AuthProvider>
);
```

**Important**: Place at top of Router to catch all cursor events.

---

## Animation Flow Diagram

```
User moves mouse
    ↓
mousemove event fired (passive)
    ↓
posRef.current updated
mx.set(x), my.set(y)
    ↓
Spring physics calculate smooth values
    ↓
RAF loop triggers (60fps)
    ↓
Trail history updated
Trail dots repositioned & resized
    ↓
Pen positioned via sx/sy (spring values)
    ↓
Visual update rendered
    ↓
Next frame (16.67ms later for 60fps)
```

---

**Created**: 2026-05-20  
**File**: `frontend/src/components/ui/CustomCursor.jsx`  
**Framework**: React + Framer Motion + Native APIs
