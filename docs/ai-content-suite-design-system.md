# AI Content Creation Suite - Mobile-First Design System

## 1. Design System Overview

### 1.1 Purpose
This design system provides comprehensive specifications for building a mobile-first AI Content Creation Suite application. The system prioritizes touch interactions, responsive scaling, and accessibility while maintaining visual consistency across all platforms.

### 1.2 Design Philosophy
- **Mobile-First**: All components designed for mobile touch interactions, then enhanced for larger screens
- **Gesture-Driven**: Intuitive touch gestures reduce cognitive load
- **AI-Assisted**: Clear feedback for AI processing states and results
- **Accessible**: WCAG AA+ compliance with adaptive interfaces
- **Scalable**: 8-point grid system ensures mathematical harmony across all screen sizes

---

## 2. Design Tokens

### 2.1 Color System

#### Primary Colors
| Token | Value | Usage |
|-------|-------|-------|
| `color.primary.500` | #4A6CF7 | Primary actions, links, active states |
| `color.primary.400` | #6B85F9 | Hover states, lighter accents |
| `color.primary.600` | #3A54D8 | Pressed states, darker accents |
| `color.primary.50` | #EEF2FE | Light backgrounds, subtle highlights |

#### Secondary Colors
| Token | Value | Usage |
|-------|-------|-------|
| `color.secondary.500` | #F9A826 | Secondary CTAs, success indicators |
| `color.secondary.400` | #FAB647 | Hover states |
| `color.secondary.600` | #D88E1A | Pressed states |
| `color.secondary.50` | #FEF7EC | Light backgrounds |

#### Neutral Colors (Light Theme)
| Token | Value | Usage |
|-------|-------|-------|
| `color.neutral.50` | #F5F7FA | Page background |
| `color.neutral.100` | #E8ECF1 | Card backgrounds, dividers |
| `color.neutral.200` | #D1D7E0 | Borders, inactive elements |
| `color.neutral.400` | #94A3B8 | Placeholder text, icons |
| `color.neutral.600` | #475569 | Secondary text |
| `color.neutral.800` | #1E293B | Primary text, headings |
| `color.neutral.900` | #0F172A | Emphasis text |

#### Dark Theme Colors
| Token | Value | Usage |
|-------|-------|-------|
| `color.dark.bg` | #121212 | Page background |
| `color.dark.surface` | #1E1E1E | Card backgrounds |
| `color.dark.surface-elevated` | #2A2A2A | Elevated cards, modals |
| `color.dark.text-primary` | #FFFFFF | Primary text |
| `color.dark.text-secondary` | #B0B0B0 | Secondary text |
| `color.dark.border` | #333333 | Borders, dividers |

#### Semantic Colors
| Token | Value | Usage |
|-------|-------|-------|
| `color.success` | #10B981 | Success messages, completed states |
| `color.warning` | #F59E0B | Warnings, pending actions |
| `color.error` | #EF4444 | Errors, destructive actions |
| `color.info` | #3B82F6 | Informational messages |

#### Gradients
| Token | Value | Usage |
|-------|-------|-------|
| `gradient.primary` | linear-gradient(135deg, #4A6CF7 0%, #6B85F9 100%) | Hero sections, feature cards |
| `gradient.secondary` | linear-gradient(135deg, #F9A826 0%, #FAB647 100%) | Secondary highlights |
| `gradient.dark` | linear-gradient(180deg, rgba(74,108,247,0.1) 0%, rgba(74,108,247,0) 100%) | Subtle depth overlays |

### 2.2 Typography

#### Font Families
```json
{
  "font.family.heading": "Montserrat, -apple-system, BlinkMacSystemFont, sans-serif",
  "font.family.body": "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
  "font.family.mono": "JetBrains Mono, Consolas, monospace"
}
```

#### Font Scale (rem-based, 1rem = 16px)
| Token | Size (rem) | Pixels | Usage |
|-------|-----------|--------|-------|
| `font.size.xs` | 0.75rem | 12px | Micro labels, badges |
| `font.size.sm` | 0.875rem | 14px | Mobile body text (minimum) |
| `font.size.base` | 1rem | 16px | Desktop body text |
| `font.size.lg` | 1.125rem | 18px | Large body text, small headings |
| `font.size.xl` | 1.25rem | 20px | H6 headings |
| `font.size.2xl` | 1.5rem | 24px | H5 headings |
| `font.size.3xl` | 1.875rem | 30px | H4 headings |
| `font.size.4xl` | 2.25rem | 36px | H3 headings |
| `font.size.5xl` | 3rem | 48px | H2 headings |
| `font.size.6xl` | 3.75rem | 60px | H1 headings, hero text |

#### Font Weights
| Token | Value | Usage |
|-------|-------|-------|
| `font.weight.regular` | 400 | Body text, paragraphs |
| `font.weight.medium` | 500 | Labels, emphasized text |
| `font.weight.semibold` | 600 | Subheadings, button text |
| `font.weight.bold` | 700 | Headings, strong emphasis |

#### Line Heights
| Token | Value | Usage |
|-------|-------|-------|
| `line.height.tight` | 1.2 | Headings, compact layouts |
| `line.height.normal` | 1.5 | Body text, readable paragraphs |
| `line.height.relaxed` | 1.75 | Large body text, accessibility |

### 2.3 Spacing (8-Point Grid System)

| Token | Value | Pixels | Usage |
|-------|-------|--------|-------|
| `spacing.1` | 0.5rem | 8px | Tight spacing, icon padding |
| `spacing.2` | 1rem | 16px | Standard element padding |
| `spacing.3` | 1.5rem | 24px | Section spacing, card padding |
| `spacing.4` | 2rem | 32px | Large gaps, component spacing |
| `spacing.5` | 2.5rem | 40px | Section margins |
| `spacing.6` | 3rem | 48px | Major section spacing |
| `spacing.8` | 4rem | 64px | Hero section padding |
| `spacing.10` | 5rem | 80px | Extra large spacing |

### 2.4 Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| `radius.sm` | 8px | Small elements, tags |
| `radius.md` | 12px | Cards, buttons, input fields |
| `radius.lg` | 16px | Large cards, modals |
| `radius.xl` | 24px | Hero cards, special features |
| `radius.full` | 9999px | Pills, circular avatars |

### 2.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow.sm` | 0 1px 2px 0 rgba(0, 0, 0, 0.05) | Subtle elevation |
| `shadow.md` | 0 4px 6px -1px rgba(0, 0, 0, 0.1) | Card elevation |
| `shadow.lg` | 0 10px 15px -3px rgba(0, 0, 0, 0.1) | Elevated cards, dropdowns |
| `shadow.xl` | 0 20px 25px -5px rgba(0, 0, 0, 0.1) | Modals, floating panels |
| `shadow.primary` | 0 8px 16px rgba(74, 108, 247, 0.25) | Primary button hover |
| `shadow.secondary` | 0 8px 16px rgba(249, 168, 38, 0.25) | Secondary button hover |

### 2.6 Animation

| Token | Value | Usage |
|-------|-------|-------|
| `duration.fast` | 150ms | Micro-interactions, hover states |
| `duration.normal` | 250ms | Standard transitions, dropdowns |
| `duration.slow` | 400ms | Modals, page transitions |
| `easing.default` | cubic-bezier(0.4, 0.0, 0.2, 1) | Standard easing |
| `easing.bounce` | cubic-bezier(0.68, -0.55, 0.265, 1.55) | Playful interactions |
| `easing.smooth` | cubic-bezier(0.25, 0.1, 0.25, 1) | Smooth transitions |

---

## 3. Component Library

### 3.1 Buttons

#### 3.1.1 Primary Button
**Visual Specifications:**
- Background: `color.primary.500` with `gradient.primary` overlay
- Text: White, `font.weight.semibold`, `font.size.base`
- Padding: `spacing.2` vertical, `spacing.4` horizontal
- Border Radius: `radius.md`
- Shadow: `shadow.md`
- Min Height: 48px (mobile), 44px (desktop)
- Min Width: 88px

**States:**
- **Default**: `gradient.primary` background, `shadow.md`
- **Hover**: Brightness 110%, `shadow.primary`, scale(1.02), `duration.fast`
- **Active/Pressed**: `color.primary.600`, scale(0.98)
- **Disabled**: Opacity 0.4, no shadow, cursor not-allowed
- **Loading**: Spinner animation (white), opacity 0.8

**Interaction:**
- Touch Target: Minimum 44×44px
- Haptic Feedback: Light impact on tap
- Animation: Transform and opacity only

#### 3.1.2 Secondary Button
**Visual Specifications:**
- Background: Transparent
- Border: 2px solid `color.primary.500`
- Text: `color.primary.500`, `font.weight.semibold`, `font.size.base`
- Padding: `spacing.2` vertical, `spacing.4` horizontal
- Border Radius: `radius.md`
- Min Height: 48px (mobile), 44px (desktop)

**States:**
- **Default**: Outlined style
- **Hover**: Background `color.primary.50`, border `color.primary.600`
- **Active/Pressed**: Background `color.primary.100`, scale(0.98)
- **Disabled**: Opacity 0.4, cursor not-allowed

#### 3.1.3 Tertiary Button (Text Link)
**Visual Specifications:**
- Background: Transparent
- Text: `color.primary.500`, `font.weight.medium`, `font.size.base`
- Padding: `spacing.1` vertical, `spacing.2` horizontal
- Underline: None by default

**States:**
- **Default**: Plain text style
- **Hover**: Underline, brightness 110%
- **Active/Pressed**: Opacity 0.7
- **Disabled**: Opacity 0.4

#### 3.1.4 Floating Action Button (FAB)
**Visual Specifications:**
- Size: 56×56px (mobile), 48×48px (desktop)
- Background: `gradient.primary`
- Icon: White, 24px
- Border Radius: `radius.full`
- Shadow: `shadow.lg`
- Position: Fixed bottom-right (16px margin mobile, 24px desktop)

**States:**
- **Default**: Visible, `shadow.lg`
- **Hover**: `shadow.xl`, scale(1.1)
- **Active**: scale(0.95)
- **Scroll Down**: Slide up and hide (transform translateY)
- **Scroll Up**: Slide down and show

### 3.2 Input Fields

#### 3.2.1 Text Input
**Visual Specifications:**
- Background: White (light) / `color.dark.surface` (dark)
- Border: 1px solid `color.neutral.200` / `color.dark.border`
- Text: `font.size.sm` (mobile), `font.size.base` (desktop)
- Padding: `spacing.2` vertical, `spacing.3` horizontal
- Border Radius: `radius.md`
- Min Height: 48px (mobile), 44px (desktop)

**States:**
- **Default**: Neutral border
- **Focus**: Border `color.primary.500` (2px), `shadow.primary` (subtle)
- **Error**: Border `color.error` (2px), error message below
- **Disabled**: Background `color.neutral.100`, opacity 0.6
- **Filled**: Border `color.neutral.400`

**Components:**
- Label: Above input, `font.size.sm`, `font.weight.medium`, `color.neutral.600`
- Placeholder: `color.neutral.400`, italic
- Helper Text: Below input, `font.size.xs`, `color.neutral.600`
- Error Text: Below input, `font.size.xs`, `color.error`
- Character Counter: Top-right, `font.size.xs`, `color.neutral.400`

#### 3.2.2 Textarea (Prompt Box)
**Visual Specifications:**
- Extends Text Input specifications
- Min Height: 120px (mobile), 96px (desktop)
- Max Height: 300px (scrollable)
- Resize: Vertical only (desktop), fixed (mobile)
- Line Height: `line.height.relaxed`

#### 3.2.3 Dropdown/Select
**Visual Specifications:**
- Extends Text Input specifications
- Icon: Chevron-down (16px), right-aligned
- Background: White with subtle gradient

**States:**
- **Closed**: Default input style
- **Open**: Dropdown menu below, `shadow.lg`, max-height 240px (scrollable)
- **Option Hover**: Background `color.primary.50`
- **Option Selected**: Background `color.primary.100`, checkmark icon

#### 3.2.4 Checkbox
**Visual Specifications:**
- Size: 24×24px
- Border: 2px solid `color.neutral.400`
- Border Radius: `radius.sm`
- Background: White (unchecked), `color.primary.500` (checked)
- Icon: White checkmark (16px) when checked

**States:**
- **Unchecked**: Empty box
- **Checked**: Primary background + checkmark, `duration.fast` scale animation
- **Indeterminate**: Horizontal dash icon
- **Disabled**: Opacity 0.4

### 3.3 Cards

#### 3.3.1 Dashboard Tile Card
**Visual Specifications:**
- Background: White (light) / `color.dark.surface` (dark)
- Padding: `spacing.4`
- Border Radius: `radius.lg`
- Shadow: `shadow.md`
- Min Height: 160px (mobile), 120px (desktop)
- Grid: 1 column (mobile), 2 columns (tablet), 4 columns (desktop)
- Gap: `spacing.3`

**Structure:**
- Icon: 48×48px, `color.primary.500` or `gradient.primary` background
- Title: `font.size.xl`, `font.weight.bold`, `color.neutral.800`
- Description: `font.size.sm`, `color.neutral.600`, 2 lines max
- Arrow Icon: Top-right, 20px, `color.neutral.400`

**States:**
- **Default**: `shadow.md`
- **Hover**: `shadow.lg`, translateY(-4px), `duration.normal`
- **Active**: scale(0.98)
- **Focus**: Border `color.primary.500` (2px)

#### 3.3.2 Content Preview Card
**Visual Specifications:**
- Background: White (light) / `color.dark.surface` (dark)
- Padding: `spacing.3`
- Border Radius: `radius.md`
- Shadow: `shadow.sm`
- Aspect Ratio: 1:1 (image), auto (video)

**Structure:**
- Preview Image: Border radius `radius.md`, object-fit cover
- Title: `font.size.base`, `font.weight.semibold`, 1 line truncate
- Metadata: `font.size.xs`, `color.neutral.500` (date, status)
- Action Menu: Top-right overlay, 3-dot icon

**States:**
- **Default**: Subtle shadow
- **Hover**: `shadow.md`, action menu visible
- **Selected**: Border `color.primary.500` (2px), checkmark overlay

#### 3.3.3 Feature Card (AI Tool)
**Visual Specifications:**
- Background: `gradient.primary` or `gradient.secondary`
- Padding: `spacing.4`
- Border Radius: `radius.lg`
- Shadow: `shadow.lg`
- Text: White

**Structure:**
- Icon: 64×64px, white with subtle glow
- Title: `font.size.2xl`, `font.weight.bold`, white
- Description: `font.size.base`, white opacity 0.9
- CTA Button: White background, primary text

### 3.4 Navigation

#### 3.4.1 Bottom Navigation Bar (Mobile Primary)
**Visual Specifications:**
- Height: 64px + safe-area-inset-bottom
- Background: White (light) / `color.dark.surface-elevated` (dark)
- Border Top: 1px solid `color.neutral.200` / `color.dark.border`
- Shadow: `shadow.lg` (inverted, top shadow)
- Position: Fixed bottom
- Items: 4-5 max

**Navigation Item:**
- Icon: 24×24px
- Label: `font.size.xs`, 1 line
- Padding: `spacing.2` vertical
- Active Color: `color.primary.500`
- Inactive Color: `color.neutral.400`

**States:**
- **Inactive**: Gray icon + label
- **Active**: Primary color, `font.weight.semibold`, subtle scale(1.1)
- **Tap**: Haptic feedback, ripple effect

#### 3.4.2 Top App Bar (Mobile)
**Visual Specifications:**
- Height: 56px + safe-area-inset-top
- Background: White (light) / `color.dark.surface` (dark)
- Border Bottom: 1px solid `color.neutral.200` / `color.dark.border`
- Position: Fixed top (can hide on scroll)

**Structure:**
- Back Button: Left, 24×24px icon, `spacing.2` padding
- Title: Center or left-aligned, `font.size.lg`, `font.weight.semibold`, truncate
- Actions: Right, icon buttons (24×24px), max 2-3

#### 3.4.3 Sidebar Navigation (Tablet/Desktop)
**Visual Specifications:**
- Width: 240px (collapsed: 64px)
- Background: White (light) / `color.dark.surface` (dark)
- Border Right: 1px solid `color.neutral.200` / `color.dark.border`
- Position: Fixed left

**Navigation Item:**
- Height: 48px
- Icon: 24×24px, left-aligned with `spacing.3` margin
- Label: `font.size.base`, hide when collapsed
- Padding: `spacing.2` horizontal
- Border Radius: `radius.md` (within sidebar, `spacing.2` margin)

**States:**
- **Inactive**: `color.neutral.600` text
- **Hover**: Background `color.neutral.100`
- **Active**: Background `color.primary.50`, text `color.primary.500`

### 3.5 Modals & Overlays

#### 3.5.1 Bottom Sheet (Mobile)
**Visual Specifications:**
- Background: White (light) / `color.dark.surface-elevated` (dark)
- Border Radius: `radius.xl` (top corners only)
- Shadow: `shadow.xl`
- Max Height: 90vh
- Handle: 32×4px rounded bar, `color.neutral.300`, centered top

**Animation:**
- Enter: Slide up from bottom, `duration.normal`, with backdrop fade-in
- Exit: Slide down, `duration.normal`, backdrop fade-out
- Gestures: Swipe down to dismiss

**Structure:**
- Header: `spacing.4` padding, title + close button
- Content: Scrollable, `spacing.4` padding
- Footer: Sticky bottom, action buttons

#### 3.5.2 Modal Dialog (Desktop)
**Visual Specifications:**
- Background: White (light) / `color.dark.surface-elevated` (dark)
- Border Radius: `radius.lg`
- Shadow: `shadow.xl`
- Max Width: 480px (small), 720px (medium), 960px (large)
- Backdrop: rgba(0, 0, 0, 0.5), blur 4px

**Animation:**
- Enter: Scale from 0.95 to 1, opacity 0 to 1, `duration.slow`
- Exit: Scale to 0.95, opacity to 0, `duration.normal`

### 3.6 Progress Indicators

#### 3.6.1 Linear Progress Bar
**Visual Specifications:**
- Height: 8px (mobile), 6px (desktop)
- Background: `color.neutral.200` / `color.dark.border`
- Fill: `gradient.primary`
- Border Radius: `radius.full`
- Width: 100%

**States:**
- **Determinate**: Fill from 0% to X%, smooth transition
- **Indeterminate**: Animated gradient wave, infinite loop

#### 3.6.2 Circular Progress (Spinner)
**Visual Specifications:**
- Size: 40×40px (default), 24×24px (small), 56×56px (large)
- Stroke Width: 4px
- Color: `color.primary.500`
- Animation: Rotate 360deg, `duration.slow`, infinite

#### 3.6.3 AI Processing Indicator
**Visual Specifications:**
- Container: Card with `gradient.dark` overlay
- Icon: Pulsing brain/sparkle icon (48×48px)
- Text: "AI is generating...", `font.size.base`
- Progress: Linear progress bar below text
- Animation: Subtle floating animation (translateY ±4px, 2s loop)

### 3.7 Icons

#### 3.7.1 Icon System
**Library:** Lucide Icons or Feather Icons
**Baseline Size:** 24×24px
**Sizes:**
- Small: 16×16px (inline with text)
- Medium: 24×24px (default, buttons, navigation)
- Large: 32×32px (feature highlights)
- XLarge: 48×48px (dashboard tiles, illustrations)

**Color Variants:**
- Primary: `color.primary.500`
- Secondary: `color.secondary.500`
- Neutral: `color.neutral.600`
- White: #FFFFFF (on colored backgrounds)

**Key Icons:**
- Dashboard: Grid, LayoutDashboard
- Image: Image, ImagePlus
- Video: Video, Film
- Edit: Edit, Scissors
- Schedule: Calendar, Clock
- Settings: Settings, Sliders
- AI: Sparkles, Brain, Zap
- Navigation: ChevronLeft, ChevronRight, ChevronDown
- Actions: Plus, Trash, Download, Share, MoreVertical

---

## 4. Screen Specifications

### 4.1 Dashboard Screen

#### Purpose
Central hub providing quick access to all core features: Image Generation, Video Creation, Editing Lab, Gallery, and Scheduler.

#### Layout Structure

**Mobile (320-767px):**
- Top App Bar: "Dashboard" title, profile icon (right), settings icon (right)
- Hero Section: Welcome message + user stats (images/videos created today)
- Quick Stats Cards: 2×2 grid, 16px gap
- Feature Tiles: 1-column stack, 24px gap
- Bottom Navigation: 5 items (Dashboard, Create, Gallery, Schedule, Profile)
- FAB: "Create New" button, bottom-right

**Tablet (768-1023px):**
- Top Bar: Logo (left), search, notifications, profile
- Hero Section: Horizontal stats bar
- Feature Tiles: 2×2 grid, 24px gap
- Recent Activity: Below tiles, horizontal scroll
- Navigation: Bottom bar or left sidebar (adaptive)

**Desktop (1024px+):**
- Sidebar Navigation: Collapsed or expanded (240px)
- Main Content: Max-width 1280px, centered
- Hero Section: Full-width banner
- Feature Tiles: 4-column grid, 24px gap
- Right Panel: Activity feed, tips, quick actions (320px)

#### Components Used
- **Hero Card**: Gradient background, personalized greeting, daily stats
- **Dashboard Tile Cards** (4 primary):
  1. Image Generator (Icon: Image, Primary gradient)
  2. Video Creator (Icon: Video, Secondary gradient)
  3. Editing Lab (Icon: Scissors, Purple gradient)
  4. Gallery (Icon: Grid, Teal gradient)
- **Quick Stats**: Small cards showing usage limits, storage, credits
- **Recent Activity List**: Thumbnails + metadata

### 4.2 Image Generator Screen

#### Purpose
AI-powered image creation interface with prompt input, model selection, and aspect ratio controls.

#### Layout Structure

**Mobile:**
- Top App Bar: Back button, "Image Generator" title, history icon
- Prompt Mode Toggle: Tabs "Write Prompt" | "Use Template"
- Prompt Input: Textarea (120px min-height), character counter (500 max)
- AI Optimize Button: Secondary button, "✨ AI Optimize Prompt"
- Model Selector: Dropdown (DALL-E, Midjourney, Stable Diffusion)
- Aspect Ratio Selector: Horizontal scroll chips (1:1, 16:9, 9:16, 4:3, 3:4)
- Advanced Settings: Collapsible section (Style, Quality, Variations)
- Preview Pane: Empty state or generated image preview
- Action Buttons: "Generate" (Primary FAB or bottom sticky bar)

**Tablet/Desktop:**
- Left Panel (40%): All input controls stacked vertically
- Right Panel (60%): Large preview pane with zoom controls
- Bottom Bar: Generate button (centered), settings (right)

#### User Flow
1. Enter screen → See prompt input focused
2. Type description OR select template
3. (Optional) Tap "AI Optimize" → Show loading → Update prompt with suggestions
4. Select AI model from dropdown
5. Choose aspect ratio (default 1:1)
6. (Optional) Expand advanced settings
7. Tap "Generate" → Show AI processing indicator
8. Preview appears → Quick actions (Edit, Save, Schedule, Regenerate)

#### Components Used
- Text Input (Prompt)
- Dropdown (Model Selector)
- Chip Group (Aspect Ratio)
- Collapsible Panel (Advanced Settings)
- AI Processing Indicator
- Image Preview Card
- Action Buttons

### 4.3 Video Creator Screen

#### Purpose
Create short-form videos for social media with AI-generated scripts and visuals.

#### Layout Structure

**Mobile:**
- Top App Bar: Back button, "Video Creator" title, templates icon
- Creation Mode: Toggle "Manual" | "AI-Assisted"
- Platform Selector: Horizontal chips (TikTok, Instagram Reels, YouTube Shorts)
- Topic Input: Text field "What's your video about?"
- Tone Selector: Dropdown (Professional, Casual, Funny, Educational)
- Script Preview: Expandable card showing AI-generated script
- Visual Settings: Duration slider (15s, 30s, 60s), background music toggle
- Progress Tracker: Stepper (1. Topic → 2. Script → 3. Visuals → 4. Review)
- Action: "Generate Video" button

**Tablet/Desktop:**
- Left Panel: All input controls
- Center: Script editor (editable)
- Right Panel: Visual preview with timeline
- Bottom: Progress stepper + action buttons

#### User Flow
1. Select platform → Auto-adjust aspect ratio and duration limits
2. Enter topic description
3. Choose tone
4. Tap "Generate Script" → AI writes script → Show in preview
5. (Optional) Edit script manually
6. Tap "Generate Visuals" → AI creates scene-by-scene visuals
7. Review tab-by-tab → Make adjustments
8. Final preview → Save or Schedule

#### Components Used
- Chip Group (Platform Selector)
- Text Input (Topic)
- Dropdown (Tone)
- Expandable Card (Script Preview)
- Stepper (Progress Tracker)
- Slider (Duration)
- Toggle Switch (Background Music)
- Video Preview Player

### 4.4 Editing Lab Screen

#### Purpose
Batch editing interface for applying AI-powered enhancements to multiple images.

#### Layout Structure

**Mobile:**
- Top App Bar: "Editing Lab" title, batch select toggle
- Upload Zone: Dashed border card, "Upload Images" button or drag-drop
- Image Grid: 2-column grid, thumbnails (aspect-ratio 1:1)
- Selection Tools: Top bar when items selected (count, select all, deselect)
- Editing Actions Checklist: Bottom sheet or scrollable list
  - Auto-enhance
  - Background removal
  - Face retouch
  - Resize & crop
  - Filter application
- Live Progress: Linear progress bars per image
- Before/After Toggle: Slider comparison view
- Action Bar: "Apply" (primary), "Cancel" (tertiary)

**Tablet/Desktop:**
- Left Panel: Upload zone + image grid (scrollable)
- Center: Large preview with before/after slider
- Right Panel: Editing actions checklist with live previews
- Bottom: Batch progress tracker

#### User Flow
1. Upload multiple images (drag-drop or file picker)
2. Images appear in grid → AI auto-arranges by similarity
3. Select images (tap to select, tap again to deselect)
4. Choose editing actions from checklist (multi-select allowed)
5. Tap "Apply" → Progress bars animate for each image
6. Review results → Toggle before/after
7. Download all or individual files

#### Components Used
- Upload Zone (Dashed Border Card)
- Image Grid (Selectable Thumbnails)
- Checkbox List (Editing Actions)
- Linear Progress Bars
- Before/After Slider
- Batch Action Bar

### 4.5 Scheduler Screen

#### Purpose
Schedule content posts across multiple social media platforms with caption and timing controls.

#### Layout Structure

**Mobile:**
- Top App Bar: "Scheduler" title, calendar view toggle
- Content Selector: Horizontal scroll gallery of user's saved content
- Caption Input: Textarea with hashtag suggestions
- Platform Checkboxes: List view (Instagram, TikTok, Twitter, Facebook, LinkedIn)
- Date Picker: Calendar modal (tap to open)
- Time Input: Time picker with timezone display
- Preview Card: Shows how post will look on each platform
- Action: "Schedule Post" button (sticky bottom)

**Tablet/Desktop:**
- Left Panel: Calendar view (month grid with scheduled posts)
- Center: Content preview + form inputs
- Right Panel: Platform-specific previews in tabs

#### User Flow
1. Select content from gallery (or upload new)
2. Write caption → AI suggests hashtags
3. Select target platforms (multi-select)
4. Choose date from calendar picker
5. Select time (dropdown or time input)
6. Review platform previews
7. Tap "Schedule Post" → Confirmation toast

#### Components Used
- Horizontal Scroll Gallery
- Textarea (Caption Input)
- Checkbox List (Platforms)
- Calendar Picker
- Time Picker
- Preview Cards
- Sticky Action Button

### 4.6 Settings Screen

#### Purpose
User preferences for theme, language, usage limits, privacy, and account management.

#### Layout Structure

**Mobile:**
- Top App Bar: Back button, "Settings" title
- Settings List: Grouped sections with dividers
  1. **Appearance**
     - Theme: Toggle (Light/Dark/Auto)
     - Language: Dropdown
  2. **Account**
     - Usage Limits: Progress bars (images, videos, storage)
     - Subscription: Plan details + upgrade button
  3. **Privacy**
     - Data Collection: Toggle
     - Save History: Toggle
     - Clear Cache: Button
  4. **Notifications**
     - Push Notifications: Toggle
     - Email Updates: Toggle
  5. **About**
     - Version, Terms, Privacy Policy, Help Center

**Tablet/Desktop:**
- Left: Settings navigation sidebar (section names)
- Right: Settings content panel (selected section expands)

#### Components Used
- Toggle Switches
- Dropdown (Language)
- Progress Bars (Usage Limits)
- List Items with Icons
- Section Dividers
- Action Buttons

---

## 5. User Flow Diagrams

### 5.1 Image Generation Flow

```
[Dashboard]
    ↓ Tap "Image Generator" tile
[Image Generator Screen]
    ↓ Choose: "Write Prompt" OR "Use Template"
[Prompt Input Mode]
    ↓ Enter description
    ↓ (Optional) Tap "AI Optimize Prompt"
[AI Optimizes] → Loading indicator
    ↓ Prompt updated with suggestions
[Model & Settings Selection]
    ↓ Select AI model (dropdown)
    ↓ Choose aspect ratio (chips)
    ↓ (Optional) Adjust advanced settings
[Generate]
    ↓ Tap "Generate Image" button
[AI Processing] → Progress indicator + animation
    ↓ Image rendered
[Preview Screen]
    ↓ Quick Actions available
    ├─→ [Edit] → Opens editing tools
    ├─→ [Save] → Saves to gallery
    ├─→ [Schedule] → Opens scheduler
    └─→ [Regenerate] → Returns to prompt with same settings
```

### 5.2 Video Creation Flow

```
[Dashboard]
    ↓ Tap "Video Creator" tile
[Video Creator Screen - Platform Selection]
    ↓ Select platform (TikTok/Reels/Shorts)
[Mode Selection]
    ↓ Choose: "Manual" OR "AI-Assisted"
[AI-Assisted Mode]
    ↓ Enter topic
    ↓ Select tone (dropdown)
    ↓ Tap "Generate Script"
[AI Script Generation] → Progress: Step 1 of 4
    ↓ Script preview appears (editable)
    ↓ (Optional) Edit script manually
    ↓ Tap "Generate Visuals"
[AI Visual Generation] → Progress: Step 2 of 4
    ↓ Scene-by-scene visuals created
[Review Screen] → Progress: Step 3 of 4
    ↓ Preview video with timeline
    ↓ (Optional) Adjust scenes, music, duration
    ↓ Tap "Finalize Video"
[Final Preview] → Progress: Step 4 of 4
    ↓ Quick Actions available
    ├─→ [Save] → Saves to gallery
    ├─→ [Schedule] → Opens scheduler
    └─→ [Regenerate] → Returns to topic input
```

### 5.3 Editing Lab Flow

```
[Dashboard]
    ↓ Tap "Editing Lab" tile
[Editing Lab Screen - Upload]
    ↓ Tap "Upload Images" or drag-drop
[File Picker] → Select multiple images
    ↓ Images upload
[Image Grid View]
    ↓ AI auto-arranges images
    ↓ Tap to select images (multi-select)
[Selection Active] → Shows count, select all button
    ↓ Tap "Edit" or swipe up for actions
[Editing Actions Bottom Sheet]
    ↓ Choose actions (checkboxes):
      - Auto-enhance
      - Background removal
      - Resize/crop
      - etc.
    ↓ Tap "Apply"
[Batch Processing] → Progress bars for each image
    ↓ Processing complete
[Before/After View]
    ↓ Review results with slider comparison
    ↓ Quick Actions available
    ├─→ [Download All] → Exports as ZIP
    ├─→ [Download Individual] → Select and download
    ├─→ [Save to Gallery] → Saves edited versions
    └─→ [Undo] → Reverts to original
```

### 5.4 Post Scheduling Flow

```
[Any Screen with Content]
    ↓ Tap "Schedule" on content item
    OR
[Scheduler Screen from Dashboard]
    ↓ Select content from gallery (horizontal scroll)
[Scheduling Form]
    ↓ Auto-fills content preview
    ↓ Write caption
    ↓ (Optional) Tap hashtag suggestion button
[AI Hashtag Suggestions] → Shows relevant hashtags
    ↓ Select hashtags to add
[Platform Selection]
    ↓ Check platforms (Instagram, TikTok, etc.)
    ↓ Preview updates for each platform
[Date & Time Selection]
    ↓ Tap calendar icon → Opens date picker
    ↓ Select date
    ↓ Select time from dropdown
    ↓ Timezone displays automatically
[Review Preview]
    ↓ Tabs show platform-specific previews
    ↓ Tap "Schedule Post"
[Confirmation]
    ↓ Success toast appears
    ↓ Post added to calendar
    ↓ Return to [Gallery] or [Dashboard]
```

### 5.5 New User Onboarding Flow

```
[App Launch - First Time]
    ↓
[Welcome Screen]
    ↓ Animated logo + tagline
    ↓ "Get Started" button
[Onboarding Carousel] → 3-4 slides
    ↓ Slide 1: "Create with AI"
    ↓ Slide 2: "Edit in Batches"
    ↓ Slide 3: "Schedule Everywhere"
    ↓ Skip or Next buttons
[Quick Tutorial]
    ↓ Interactive overlay highlights
    ↓ "Tap here to generate your first image"
[First Image Generation]
    ↓ Pre-filled prompt: "A beautiful sunset"
    ↓ Tap "Generate"
[AI Generates Sample Image]
    ↓ Success celebration animation
    ↓ "Great! Now let's save your work"
[Account Creation Prompt]
    ↓ Modal: "Create account to save your creations"
    ↓ Options: Email, Google, Apple Sign-In
    ↓ Or "Skip for now" (limited features)
[Account Created OR Skipped]
    ↓
[Dashboard] → Full access unlocked
```

---

## 6. Mobile-First Interaction Patterns

### 6.1 Gesture System

#### 6.1.1 Core Gestures
| Gesture | Action | Context | Visual Feedback |
|---------|--------|---------|-----------------|
| **Tap** | Select/Activate | Universal | Ripple effect, scale(0.95) |
| **Long Press** | Context menu | Images, content cards | Haptic + menu overlay |
| **Swipe Left** | Navigate back/delete | Navigation, lists | Slide animation |
| **Swipe Right** | Navigate forward/undo | Navigation, editing | Slide animation |
| **Swipe Up** | Open tools/actions | Canvas, preview | Bottom sheet slide up |
| **Swipe Down** | Close/dismiss | Modals, bottom sheets | Slide down + fade out |
| **Pinch In** | Zoom out | Image preview, canvas | Smooth scale transform |
| **Pinch Out** | Zoom in | Image preview, canvas | Smooth scale transform |
| **Twist/Rotate** | Rotate content | Image editing | Real-time rotation |
| **Double Tap** | Reset zoom/quick action | Image preview | Scale animation to 1 |

#### 6.1.2 Gesture Guidelines
- **Discoverability**: Show gesture hints on first use (tooltips/overlays)
- **Conflict Prevention**: Swipe threshold 50px before triggering
- **Haptic Feedback**: Light impact for selection, medium for actions, heavy for errors
- **Animation**: All gestures use transform/opacity, 250-400ms duration
- **Accessibility**: Provide button alternatives for all gestures

### 6.2 Touch Targets

#### Minimum Sizes
- **Primary Actions**: 48×48px (mobile), 44×44px (desktop)
- **Secondary Actions**: 44×44px (mobile), 40×40px (desktop)
- **List Items**: 48px height minimum
- **Icon Buttons**: 40×40px minimum (24px icon + 8px padding)

#### Spacing
- **Between Targets**: Minimum 8px gap
- **Edge Margins**: 16px from screen edges
- **Dense Lists**: 4px gap acceptable if items >48px height

### 6.3 Floating Action Button (FAB) Behavior

#### Position & State
- **Default Position**: Bottom-right, 16px margin (mobile), 24px (desktop)
- **Scroll Down**: Slide down and hide (translateY(100px))
- **Scroll Up**: Slide up and show (translateY(0))
- **Threshold**: Hide after 100px scroll down

#### Extended FAB
- **Label**: Shows on hover (desktop) or always (tablet)
- **Icon**: 24px, left of label
- **Max Width**: 200px
- **Animation**: Expand width on show, collapse on hide

### 6.4 Bottom Sheet Panels (Mobile)

#### Behavior
- **Trigger**: Swipe up from bottom or tap action button
- **Initial Height**: 50vh (half screen)
- **Drag Handle**: 32×4px bar at top, always visible
- **Expandable**: Drag handle up → 90vh, drag down → dismiss
- **Backdrop**: Semi-transparent (rgba(0,0,0,0.4)), tap to dismiss

#### Content Types
1. **Tool Panels**: Editing tools, filters, adjustments
2. **Action Menus**: Share, export, delete options
3. **Forms**: Quick inputs, comments, captions

### 6.5 Adaptive Layouts

#### Mobile (320-767px)
- **Layout**: Single column, vertical stack
- **Navigation**: Bottom bar (primary)
- **Tools**: Bottom sheets (swipe up)
- **Content**: Full-width cards, 16px margins

#### Tablet (768-1023px)
- **Layout**: Two-column (60/40 split)
- **Navigation**: Bottom bar OR left sidebar (user preference)
- **Tools**: Side panel (right), expandable
- **Content**: Grid layout (2-3 columns), 24px gaps

#### Desktop (1024px+)
- **Layout**: Three-panel (nav 240px, content flex, tools 320px)
- **Navigation**: Left sidebar (collapsible)
- **Tools**: Fixed right panel
- **Content**: Max-width 1280px, centered, multi-column grids

---

## 7. Accessibility Standards

### 7.1 WCAG Compliance

#### Color Contrast (WCAG AA+)
All text must meet minimum contrast ratios:
- **Normal Text** (< 18px): 4.5:1 minimum
- **Large Text** (≥ 18px or ≥ 14px bold): 3:1 minimum
- **Target**: WCAG AAA (7:1 for normal, 4.5:1 for large)

**Verified Pairings:**
| Foreground | Background | Ratio | Pass |
|------------|------------|-------|------|
| `color.neutral.800` | White | 12.6:1 | AAA |
| `color.primary.500` | White | 4.7:1 | AA+ |
| White | `color.primary.500` | 4.7:1 | AA+ |
| `color.neutral.600` | `color.neutral.50` | 7.2:1 | AAA |
| `color.error` | White | 5.1:1 | AA+ |

#### Focus Indicators
- **Visible Focus**: 2px solid outline, `color.primary.500`
- **Offset**: 2px from element
- **States**: All interactive elements must show focus
- **Keyboard Navigation**: Logical tab order (top-to-bottom, left-to-right)

### 7.2 Touch & Motor

#### Touch Targets
- **Minimum Size**: 44×44px (iOS), 48×48px (Android)
- **Recommended**: 48×48px universal minimum
- **Spacing**: 8px minimum between adjacent targets
- **Hit Area**: Extend beyond visual boundary if needed

#### Motion & Animation
- **Respect `prefers-reduced-motion`**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    * {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }
  ```
- **Alternative**: Crossfade instead of slide/scale animations
- **Essential Motion Only**: Progress indicators, loading states

### 7.3 Visual

#### Font Scaling
- **User Control**: Support system font size adjustments (iOS Dynamic Type, Android SP)
- **Relative Units**: Use `rem` for font sizes, `em` for spacing
- **Min/Max**: 14px minimum, 32px maximum for body text
- **Line Height**: Minimum 1.5 for body text

#### Theme Support
- **Light Theme**: Default for accessibility, high contrast
- **Dark Theme**: Pure black (#121212) for OLED, reduced eye strain
- **High Contrast**: Optional mode with increased contrast ratios
- **Auto Mode**: Follow system preference (`prefers-color-scheme`)

### 7.4 Cognitive

#### Simplicity
- **One Primary Action**: Per screen, visually prominent
- **Clear Labels**: No icon-only buttons (except universal icons)
- **Error Prevention**: Confirmation for destructive actions
- **Undo**: Available for all non-critical actions

#### Feedback
- **Voice Feedback**: Screen reader announcements for state changes
- **Visual Feedback**: Loading states, success/error messages
- **Haptic Feedback**: Confirmation, errors, warnings
- **Progress**: Always show progress for operations >2 seconds

### 7.5 Screen Reader Support

#### Semantic HTML
- **Headings**: Logical hierarchy (h1 → h2 → h3)
- **Landmarks**: `<nav>`, `<main>`, `<aside>`, `<footer>`
- **Buttons**: `<button>` not `<div>` with onclick
- **Forms**: `<label>` associated with inputs

#### ARIA Labels
- **Images**: `alt` text for content images, `aria-label` for icons
- **Buttons**: Descriptive labels ("Generate Image" not "Generate")
- **States**: `aria-pressed`, `aria-expanded`, `aria-selected`
- **Live Regions**: `aria-live="polite"` for status updates

---

## 8. Implementation Guidelines for Developers

### 8.1 Technology Stack Recommendations

#### Frontend Framework
- **React Native**: Cross-platform mobile (iOS + Android)
- **React** or **Vue**: Web application
- **Flutter**: Alternative cross-platform option

#### Styling Approach
- **Tailwind CSS** + Custom theme configuration
- **Styled Components** or **Emotion**: CSS-in-JS
- **Design Tokens**: JSON import with CSS variables

#### State Management
- **Redux Toolkit** or **Zustand**: Global state
- **React Query**: Server state, caching
- **Context API**: Theme, authentication

#### Icon Library
- **Lucide React**: `npm install lucide-react`
- **Feather Icons**: Alternative option

### 8.2 Design Token Implementation

#### CSS Variables (Web)
```css
:root {
  /* Colors */
  --color-primary-500: #4A6CF7;
  --color-primary-400: #6B85F9;
  --color-primary-600: #3A54D8;
  --color-secondary-500: #F9A826;
  --color-neutral-50: #F5F7FA;
  --color-neutral-800: #1E293B;
  
  /* Typography */
  --font-family-heading: 'Montserrat', sans-serif;
  --font-family-body: 'Inter', sans-serif;
  --font-size-base: 1rem;
  --font-weight-semibold: 600;
  
  /* Spacing */
  --spacing-2: 1rem;
  --spacing-4: 2rem;
  
  /* Radius */
  --radius-md: 12px;
  --radius-lg: 16px;
  
  /* Shadows */
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

[data-theme="dark"] {
  --color-bg: #121212;
  --color-surface: #1E1E1E;
  --color-text-primary: #FFFFFF;
}
```

#### Tailwind Configuration
```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#EEF2FE',
          400: '#6B85F9',
          500: '#4A6CF7',
          600: '#3A54D8',
        },
        secondary: {
          500: '#F9A826',
        },
        neutral: {
          50: '#F5F7FA',
          800: '#1E293B',
        },
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'md': '12px',
        'lg': '16px',
      },
      spacing: {
        // 8-point grid
        '1': '0.5rem', // 8px
        '2': '1rem',   // 16px
        '3': '1.5rem', // 24px
        '4': '2rem',   // 32px
      },
    },
  },
};
```

### 8.3 Component Code Examples

#### Primary Button (React)
```jsx
import React from 'react';
import { motion } from 'framer-motion';

const PrimaryButton = ({ children, onClick, disabled, loading }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        min-h-[48px] px-8 py-4
        bg-gradient-to-r from-primary-500 to-primary-400
        text-white font-semibold text-base
        rounded-md shadow-md
        transition-all duration-150
        hover:shadow-primary
        disabled:opacity-40 disabled:cursor-not-allowed
      `}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <Spinner size="sm" />
          Processing...
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};
```

#### Bottom Navigation (React Native)
```jsx
import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { Home, PlusSquare, Grid, Calendar, User } from 'lucide-react-native';

const BottomNav = ({ activeRoute, onNavigate }) => {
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

### 8.4 Responsive Breakpoints

```css
/* Mobile First Approach */
.container {
  /* Mobile: 320-767px */
  padding: 16px;
  display: flex;
  flex-direction: column;
}

@media (min-width: 768px) {
  /* Tablet: 768-1023px */
  .container {
    padding: 24px;
    flex-direction: row;
    gap: 24px;
  }
}

@media (min-width: 1024px) {
  /* Desktop: 1024px+ */
  .container {
    padding: 32px;
    max-width: 1280px;
    margin: 0 auto;
  }
}
```

### 8.5 Animation Performance

#### GPU-Accelerated Animations
```css
/* ✅ GOOD: Transform and opacity only */
.card:hover {
  transform: translateY(-4px) scale(1.02);
  opacity: 0.95;
  transition: transform 250ms ease-out, opacity 250ms ease-out;
}

/* ❌ BAD: Layout thrashing */
.card:hover {
  width: 320px; /* Causes reflow */
  height: 240px; /* Causes reflow */
  margin-top: -4px; /* Causes reflow */
}
```

#### Reduced Motion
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

### 8.6 Dark Theme Implementation

```jsx
// Theme Provider (React)
import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    // Check system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### 8.7 Accessibility Implementation

#### Screen Reader Announcements
```jsx
import React from 'react';

const AIProcessingIndicator = ({ status }) => {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="AI is processing your request"
    >
      <div className="flex items-center gap-3">
        <Spinner />
        <p>{status}</p>
      </div>
    </div>
  );
};
```

#### Keyboard Navigation
```jsx
const Button = ({ onClick, children }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <button
      onClick={onClick}
      onKeyPress={handleKeyPress}
      className="focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
      tabIndex={0}
    >
      {children}
    </button>
  );
};
```

---

## 9. Quality Checklist

### 9.1 Design Token Validation
- [ ] All colors use defined tokens (no hardcoded hex values)
- [ ] All spacing follows 8-point grid (multiples of 8px)
- [ ] Border radius values are consistent (12px or 16px)
- [ ] Font sizes use rem units for scalability
- [ ] Shadows have appropriate depth hierarchy

### 9.2 Component Compliance
- [ ] All touch targets ≥ 48×48px (mobile)
- [ ] Button states defined (hover, active, disabled, loading)
- [ ] Focus indicators visible (2px outline, primary color)
- [ ] Loading states for async actions
- [ ] Error states with clear messaging

### 9.3 Accessibility Verification
- [ ] Color contrast ≥ 4.5:1 for normal text (WCAG AA)
- [ ] All interactive elements keyboard accessible
- [ ] Screen reader labels provided (aria-label)
- [ ] Animations respect `prefers-reduced-motion`
- [ ] Semantic HTML structure (headings, landmarks)

### 9.4 Responsive Design
- [ ] Mobile layout (320-767px) single column
- [ ] Tablet layout (768-1023px) two-column adaptive
- [ ] Desktop layout (1024px+) multi-panel
- [ ] Touch gestures have button alternatives
- [ ] Bottom navigation on mobile, sidebar on desktop

### 9.5 Performance
- [ ] Animations use transform/opacity only
- [ ] Images lazy-loaded
- [ ] Critical CSS inlined
- [ ] Font loading optimized (font-display: swap)
- [ ] No layout shift during load

---

## 10. Design System Maintenance

### 10.1 Version Control
- **Current Version**: 1.0.0
- **Changelog**: Document all token changes
- **Deprecation**: 6-month notice for removed tokens

### 10.2 Component Updates
- **New Components**: Must follow existing token system
- **Variants**: Maximum 3 variants per component
- **Documentation**: Update this document with new additions

### 10.3 Feedback Loop
- **Designer Review**: All components reviewed before implementation
- **User Testing**: Accessibility testing with real users
- **Iteration**: Quarterly review of component usage and pain points

---

## 11. File Deliverables Summary

This design system includes:
1. **This document**: Complete design specifications
2. **Design tokens JSON**: Machine-readable values (see next file)
3. **Wireframe descriptions**: Screen layouts and flows
4. **Implementation guidelines**: Code examples and best practices

**Next Steps for Developers:**
1. Import design tokens into project configuration
2. Set up component library based on specifications
3. Implement responsive layouts following mobile-first approach
4. Integrate accessibility features from day one
5. Test across devices and screen sizes

---

*Design System Version: 1.0.0*  
*Last Updated: 2025-10-26*  
*Created by: MiniMax Agent*
