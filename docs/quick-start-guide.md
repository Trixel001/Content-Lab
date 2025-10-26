# AI Content Creation Suite - Quick Start Guide for Developers

## Overview
This guide helps developers quickly implement the AI Content Creation Suite design system. All design specifications are in the companion documents.

---

## 📁 File Structure

```
/workspace/docs/
├── ai-content-suite-design-system.md  (Main design specs - 1,482 lines)
├── design-tokens.json                  (Machine-readable tokens - 142 lines)
├── wireframes-and-flows.md            (Visual wireframes & flows - 925 lines)
└── quick-start-guide.md               (This file)
```

---

## 🚀 Quick Start Steps

### 1. Import Design Tokens

**Tailwind CSS** (Recommended):
```javascript
// tailwind.config.js
const tokens = require('./docs/design-tokens.json');

module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: tokens.color.primary['50'].value,
          400: tokens.color.primary['400'].value,
          500: tokens.color.primary['500'].value,
          600: tokens.color.primary['600'].value,
        },
        secondary: {
          500: tokens.color.secondary['500'].value,
        },
        // ... add other colors
      },
      fontFamily: {
        heading: [tokens.typography.fontFamily.heading.value],
        body: [tokens.typography.fontFamily.body.value],
      },
      borderRadius: {
        md: tokens.borderRadius.md.value,
        lg: tokens.borderRadius.lg.value,
      },
    },
  },
};
```

**CSS Variables**:
```css
:root {
  --color-primary-500: #4A6CF7;
  --color-secondary-500: #F9A826;
  --font-heading: 'Montserrat', sans-serif;
  --font-body: 'Inter', sans-serif;
  --spacing-2: 1rem;
  --radius-md: 12px;
}
```

### 2. Install Required Packages

```bash
# Icon library
npm install lucide-react
# or
npm install react-native-vector-icons

# Fonts
npm install @fontsource/montserrat @fontsource/inter

# Animation (optional)
npm install framer-motion
# or for React Native
npm install react-native-reanimated react-native-gesture-handler
```

### 3. Set Up Font Loading

**Web (React)**:
```javascript
// App.js or _app.js
import '@fontsource/montserrat/700.css'; // Bold
import '@fontsource/inter/400.css';      // Regular
import '@fontsource/inter/600.css';      // Semibold
```

**React Native**:
```javascript
// App.js
import { useFonts } from 'expo-font';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Montserrat-Bold': require('./assets/fonts/Montserrat-Bold.ttf'),
    'Inter-Regular': require('./assets/fonts/Inter-Regular.ttf'),
    'Inter-Semibold': require('./assets/fonts/Inter-Semibold.ttf'),
  });
  
  if (!fontsLoaded) return <LoadingScreen />;
  return <MainApp />;
}
```

### 4. Create Component Library

Start with these core components in order:

1. **Button Component** (Primary, Secondary, Tertiary variants)
   - See: `ai-content-suite-design-system.md` Section 3.1
   
2. **Input Components** (Text, Textarea, Dropdown)
   - See: `ai-content-suite-design-system.md` Section 3.2
   
3. **Card Components** (Dashboard Tile, Content Preview)
   - See: `ai-content-suite-design-system.md` Section 3.3
   
4. **Navigation Components** (Bottom Nav, Top Bar, Sidebar)
   - See: `ai-content-suite-design-system.md` Section 3.4

### 5. Implement Screens

Follow this implementation order:

1. **Dashboard** → Entry point, uses all card components
2. **Image Generator** → Complex form with preview
3. **Settings** → Simple list-based screen
4. **Scheduler** → Form with date/time pickers
5. **Video Creator** → Multi-step flow
6. **Editing Lab** → Advanced grid and batch operations

Each screen has detailed specifications in:
- Layout: `ai-content-suite-design-system.md` Section 4
- Wireframes: `wireframes-and-flows.md` Section 1
- Flows: `wireframes-and-flows.md` Section 2

---

## 🎨 Design System Reference

### Color Usage Quick Guide

| Context | Color Token | Hex Value |
|---------|-------------|-----------|
| Primary action | `primary.500` | #4A6CF7 |
| Primary hover | `primary.400` | #6B85F9 |
| Primary pressed | `primary.600` | #3A54D8 |
| Secondary action | `secondary.500` | #F9A826 |
| Page background (light) | `neutral.50` | #F5F7FA |
| Card background (light) | White or `neutral.100` | #E8ECF1 |
| Primary text | `neutral.800` | #1E293B |
| Secondary text | `neutral.600` | #475569 |
| Success | `semantic.success` | #10B981 |
| Error | `semantic.error` | #EF4444 |
| Dark mode page | `dark.bg` | #121212 |
| Dark mode surface | `dark.surface` | #1E1E1E |

### Typography Scale Quick Reference

| Use Case | Size | Weight | Token |
|----------|------|--------|-------|
| Mobile body (minimum) | 14px | 400 | `font.size.sm` |
| Desktop body | 16px | 400 | `font.size.base` |
| Button text | 16px | 600 | `font.size.base` + `font.weight.semibold` |
| H6 heading | 20px | 700 | `font.size.xl` + `font.weight.bold` |
| H5 heading | 24px | 700 | `font.size.2xl` + `font.weight.bold` |
| H4 heading | 30px | 700 | `font.size.3xl` + `font.weight.bold` |
| H3 heading | 36px | 700 | `font.size.4xl` + `font.weight.bold` |
| Hero text | 48-60px | 700 | `font.size.5xl-6xl` + `font.weight.bold` |

### Spacing Scale (8-Point Grid)

| Token | Value | Common Use |
|-------|-------|------------|
| `spacing.1` | 8px | Icon padding, tight gaps |
| `spacing.2` | 16px | Button padding, element spacing |
| `spacing.3` | 24px | Card padding, section gaps |
| `spacing.4` | 32px | Large gaps, component spacing |
| `spacing.6` | 48px | Section margins |
| `spacing.8` | 64px | Hero section padding |

---

## 📱 Responsive Breakpoints

```css
/* Mobile: 320-767px (default, no media query needed) */

@media (min-width: 768px) {
  /* Tablet: 768-1023px */
}

@media (min-width: 1024px) {
  /* Desktop: 1024px+ */
}
```

**Layout Strategy**:
- **Mobile**: Single column, bottom navigation, full-width cards
- **Tablet**: Two-column (60/40 split), adaptive navigation, grid cards
- **Desktop**: Three-panel (nav 240px, content flex, tools 320px), multi-column grids

---

## ♿ Accessibility Checklist

Before shipping any component:

- [ ] Touch targets ≥ 48×48px
- [ ] Color contrast ≥ 4.5:1 (use WebAIM checker)
- [ ] Focus indicators visible (2px outline, primary color)
- [ ] Keyboard navigation works (tab order logical)
- [ ] Screen reader labels present (`aria-label`, `alt` text)
- [ ] Motion respects `prefers-reduced-motion`
- [ ] Semantic HTML structure (headings, landmarks)
- [ ] Form inputs have associated labels

---

## 🔧 Component Code Examples

### Primary Button (React + Tailwind)

```jsx
import { motion } from 'framer-motion';

export const PrimaryButton = ({ 
  children, 
  onClick, 
  disabled, 
  loading 
}) => (
  <motion.button
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    disabled={disabled || loading}
    className="
      min-h-[48px] px-8 py-4
      bg-gradient-to-r from-primary-500 to-primary-400
      text-white font-semibold text-base font-body
      rounded-md shadow-md
      hover:shadow-primary
      disabled:opacity-40 disabled:cursor-not-allowed
      transition-all duration-150
    "
  >
    {loading ? <Spinner /> : children}
  </motion.button>
);
```

### Dashboard Tile Card (React + Tailwind)

```jsx
import { Image, ArrowRight } from 'lucide-react';

export const DashboardTile = ({ 
  title, 
  description, 
  icon: Icon, 
  onClick,
  gradient = 'from-primary-500 to-primary-400'
}) => (
  <motion.div
    whileHover={{ y: -4 }}
    onClick={onClick}
    className={`
      min-h-[160px] p-8 rounded-lg shadow-md
      bg-gradient-to-br ${gradient}
      cursor-pointer
      transition-shadow duration-250
      hover:shadow-lg
    `}
  >
    <div className="flex items-start justify-between mb-4">
      <div className="w-12 h-12 rounded-md bg-white/20 flex items-center justify-center">
        <Icon size={24} className="text-white" />
      </div>
      <ArrowRight size={20} className="text-white/60" />
    </div>
    <h3 className="text-xl font-bold text-white mb-2 font-heading">
      {title}
    </h3>
    <p className="text-sm text-white/90 font-body">
      {description}
    </p>
  </motion.div>
);

// Usage
<DashboardTile
  title="Image Generator"
  description="Create AI-powered images"
  icon={Image}
  onClick={() => navigate('/image-generator')}
  gradient="from-primary-500 to-primary-400"
/>
```

### Bottom Navigation (React Native)

```jsx
import { View, TouchableOpacity, Text } from 'react-native';
import { Home, PlusSquare, Grid, Calendar, User } from 'lucide-react-native';

export const BottomNav = ({ activeRoute, onNavigate }) => {
  const items = [
    { icon: Home, label: 'Dashboard', route: 'dashboard' },
    { icon: PlusSquare, label: 'Create', route: 'create' },
    { icon: Grid, label: 'Gallery', route: 'gallery' },
    { icon: Calendar, label: 'Schedule', route: 'schedule' },
    { icon: User, label: 'Profile', route: 'profile' },
  ];

  return (
    <View className="h-16 bg-white border-t border-neutral-200 flex-row">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeRoute === item.route;
        
        return (
          <TouchableOpacity
            key={item.route}
            onPress={() => onNavigate(item.route)}
            className="flex-1 items-center justify-center"
            accessibilityLabel={item.label}
            accessibilityRole="tab"
            accessibilityState={{ selected: isActive }}
          >
            <Icon
              size={24}
              color={isActive ? '#4A6CF7' : '#94A3B8'}
            />
            <Text
              className={`text-xs mt-1 ${
                isActive ? 'text-primary-500 font-semibold' : 'text-neutral-400'
              }`}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
```

---

## 🎭 Animation Guidelines

**CRITICAL**: Only animate `transform` and `opacity` for performance.

### Hover Effects (Desktop)
```css
.button:hover {
  transform: translateY(-2px) scale(1.02);
  box-shadow: var(--shadow-primary);
  transition: transform 150ms ease-out, box-shadow 150ms ease-out;
}
```

### Active/Press Effects
```css
.button:active {
  transform: scale(0.98);
  transition: transform 150ms ease-out;
}
```

### Reduced Motion Support
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 📊 Screen Implementation Priority

1. **Phase 1** (Week 1): Core Infrastructure
   - Set up design tokens
   - Create base components (Button, Input, Card)
   - Implement navigation shell
   - Dashboard screen

2. **Phase 2** (Week 2): Main Features
   - Image Generator screen
   - Settings screen
   - Gallery view (content preview cards)

3. **Phase 3** (Week 3): Advanced Features
   - Video Creator screen (multi-step flow)
   - Scheduler screen
   - Editing Lab screen (batch operations)

4. **Phase 4** (Week 4): Polish
   - Animations and micro-interactions
   - Dark mode implementation
   - Accessibility audit and fixes
   - Performance optimization

---

## 🐛 Common Pitfalls to Avoid

❌ **DON'T**: Use arbitrary spacing values (15px, 23px, etc.)
✅ **DO**: Use 8-point grid tokens (8px, 16px, 24px, 32px)

❌ **DON'T**: Animate width, height, margin, or padding
✅ **DO**: Animate only transform and opacity

❌ **DON'T**: Hardcode colors (#4A6CF7 in components)
✅ **DO**: Use design tokens (text-primary-500)

❌ **DON'T**: Make touch targets smaller than 48×48px
✅ **DO**: Ensure minimum 48×48px interactive areas

❌ **DON'T**: Forget to test keyboard navigation
✅ **DO**: Verify tab order and focus indicators

❌ **DON'T**: Use emojis as UI icons (❌, ✅, 🎬)
✅ **DO**: Use Lucide/Feather SVG icons

---

## 📚 Where to Find Details

| Need | Document | Section |
|------|----------|---------|
| Color palette | `design-tokens.json` | `color.*` |
| Typography scale | `design-tokens.json` | `typography.*` |
| Button specs | `ai-content-suite-design-system.md` | Section 3.1 |
| Input field specs | `ai-content-suite-design-system.md` | Section 3.2 |
| Card designs | `ai-content-suite-design-system.md` | Section 3.3 |
| Navigation patterns | `ai-content-suite-design-system.md` | Section 3.4 |
| Screen layouts | `ai-content-suite-design-system.md` | Section 4 |
| User flows | `wireframes-and-flows.md` | Section 2 |
| Wireframes | `wireframes-and-flows.md` | Section 1 |
| Gestures | `wireframes-and-flows.md` | Section 3 |
| Responsive breakpoints | `ai-content-suite-design-system.md` | Section 7.5 |
| Accessibility | `ai-content-suite-design-system.md` | Section 7 |

---

## 🤝 Need Help?

1. **Design Questions**: Refer to `ai-content-suite-design-system.md` for detailed specifications
2. **Layout Questions**: Check `wireframes-and-flows.md` for visual references
3. **Token Values**: Look up exact values in `design-tokens.json`

---

## ✅ Pre-Launch Checklist

- [ ] All screens implemented per wireframes
- [ ] Design tokens used consistently (no hardcoded values)
- [ ] Responsive layouts tested (mobile, tablet, desktop)
- [ ] Touch targets ≥ 48×48px verified
- [ ] Color contrast WCAG AA+ compliance checked
- [ ] Keyboard navigation functional
- [ ] Screen reader tested (NVDA/JAWS/VoiceOver)
- [ ] Dark mode implemented
- [ ] `prefers-reduced-motion` respected
- [ ] Performance: Animations use transform/opacity only
- [ ] Cross-browser tested (Chrome, Safari, Firefox)
- [ ] Cross-device tested (iOS, Android)

---

*Quick Start Guide Version: 1.0.0*  
*Last Updated: 2025-10-26*  
*Created by: MiniMax Agent*
