# AI Content Creation Suite - Wireframes & User Flows

## Visual Wireframe Descriptions

### 1. Dashboard Screen Wireframe

#### Mobile Layout (375px width)
```
┌─────────────────────────────────────┐
│ ☰  Dashboard            🔔  👤      │ ← Top App Bar (56px)
├─────────────────────────────────────┤
│                                     │
│  ╔═══════════════════════════════╗  │
│  ║  Welcome back, Sarah! 🌟     ║  │ ← Hero Card
│  ║  Today: 12 images, 3 videos  ║  │   (Gradient bg, 120px)
│  ╚═══════════════════════════════╝  │
│                                     │
│  ┌─────────────┐  ┌─────────────┐  │
│  │   [Icon]    │  │   [Icon]    │  │ ← Quick Stats
│  │  Storage    │  │   Credits   │  │   (2 columns, 80px)
│  │   65%       │  │    420      │  │
│  └─────────────┘  └─────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │        [Image Icon] 📷        │  │
│  │     Image Generator           │  │ ← Dashboard Tile 1
│  │  Create AI-powered images     │  │   (Primary gradient)
│  │                            →  │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │        [Video Icon] 🎬        │  │
│  │      Video Creator            │  │ ← Dashboard Tile 2
│  │  Generate social videos       │  │   (Secondary gradient)
│  │                            →  │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │       [Scissors Icon] ✂️      │  │
│  │       Editing Lab             │  │ ← Dashboard Tile 3
│  │  Batch edit your images       │  │   (Purple gradient)
│  │                            →  │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │        [Grid Icon] ▦          │  │
│  │         Gallery               │  │ ← Dashboard Tile 4
│  │   Browse your creations       │  │   (Teal gradient)
│  │                            →  │  │
│  └───────────────────────────────┘  │
│                                     │
│                                 [+] │ ← FAB (56×56px)
├─────────────────────────────────────┤
│ [Home] [Create] [Gallery] [•••]    │ ← Bottom Nav (64px)
└─────────────────────────────────────┘
```

#### Tablet Layout (768px width)
```
┌─────────────────────────────────────────────────────────┐
│ [Logo]  Dashboard        🔍 Search     🔔  👤          │ ← Top Bar
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ╔═════════════════════════════════════════════════╗   │
│  ║  Welcome! 🌟  12 images  3 videos  65% storage ║   │ ← Hero Bar
│  ╚═════════════════════════════════════════════════╝   │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │   [Icon] 📷  │  │   [Icon] 🎬  │                    │
│  │    Image     │  │    Video     │  ← Tiles (2×2)     │
│  │  Generator   │  │   Creator    │                    │
│  │          →   │  │          →   │                    │
│  └──────────────┘  └──────────────┘                    │
│                                                         │
│  ┌──────────────┐  ┌──────────────┐                    │
│  │   [Icon] ✂️  │  │   [Icon] ▦   │                    │
│  │   Editing    │  │    Gallery   │                    │
│  │     Lab      │  │              │                    │
│  │          →   │  │          →   │                    │
│  └──────────────┘  └──────────────┘                    │
│                                                         │
│  Recent Activity ────────────────────────────→          │
│  [img] [img] [img] [img] [img] ───→                    │
│                                                         │
├─────────────────────────────────────────────────────────┤
│ [Home] [Create] [Gallery] [Schedule] [Profile]         │ ← Bottom Nav
└─────────────────────────────────────────────────────────┘
```

---

### 2. Image Generator Screen Wireframe

#### Mobile Layout
```
┌─────────────────────────────────────┐
│ ←  Image Generator          [...]   │ ← Top App Bar
├─────────────────────────────────────┤
│                                     │
│  ╔═══════════════════════════════╗  │
│  ║ [Write Prompt] [Use Template]║  │ ← Toggle Tabs
│  ╚═══════════════════════════════╝  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ Describe your image...        │  │
│  │                               │  │ ← Prompt Textarea
│  │                               │  │   (120px min-height)
│  │                          0/500│  │   Character counter
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │    ✨ AI Optimize Prompt      │  │ ← Secondary Button
│  └───────────────────────────────┘  │
│                                     │
│  AI Model ▼                         │
│  ┌───────────────────────────────┐  │
│  │ DALL-E 3              ✓       │  │ ← Dropdown
│  └───────────────────────────────┘  │
│                                     │
│  Aspect Ratio                       │
│  [1:1] [16:9] [9:16] [4:3] [3:4] → │ ← Horizontal Chips
│                                     │
│  Advanced Settings              ▼   │ ← Collapsible
│                                     │
│  ┌───────────────────────────────┐  │
│  │                               │  │
│  │      [Empty State]            │  │ ← Preview Pane
│  │   "Generated image            │  │   (1:1 aspect)
│  │    will appear here"          │  │
│  │                               │  │
│  └───────────────────────────────┘  │
│                                     │
│                                     │
│  ┌───────────────────────────────┐  │
│  │     ⚡ Generate Image          │  │ ← Primary Button
│  └───────────────────────────────┘  │   (Sticky bottom)
│                                     │
└─────────────────────────────────────┘
```

#### Desktop Layout (Split View)
```
┌───────────────────────────────────────────────────────────────┐
│ [Sidebar Nav]  Image Generator                    [Help] [X] │
├─────────────┬─────────────────────────────────────────────────┤
│             │                                                 │
│  [Prompt]   │  ┌─────────────────────────────────────────┐   │
│  ┌────────┐ │  │                                         │   │
│  │        │ │  │                                         │   │
│  │        │ │  │         [Generated Image Preview]      │   │
│  │        │ │  │                                         │   │
│  │        │ │  │              or                         │   │
│  └────────┘ │  │         [Empty State Illustration]     │   │
│             │  │                                         │   │
│  [Model]    │  │                                         │   │
│  [DALL-E ▼] │  └─────────────────────────────────────────┘   │
│             │                                                 │
│  [Ratio]    │  Zoom: [−] 100% [+]   [↻ Rotate] [⤢ Fullscreen]
│  [1:1][16:9]│                                                 │
│             │                                                 │
│  [Settings] │                                                 │
│  Style ▼    │                                                 │
│  Quality ▼  │                                                 │
│             │                                                 │
│  [Generate] │  [Edit] [Save] [Schedule] [Regenerate]         │
│             │                                                 │
├─────────────┴─────────────────────────────────────────────────┤
└───────────────────────────────────────────────────────────────┘
```

---

### 3. Video Creator Screen Wireframe

#### Mobile Layout
```
┌─────────────────────────────────────┐
│ ←  Video Creator            [...]   │
├─────────────────────────────────────┤
│                                     │
│  ╔═══════════════════════════════╗  │
│  ║ [Manual Mode] [AI-Assisted]  ║  │ ← Mode Toggle
│  ╚═══════════════════════════════╝  │
│                                     │
│  Platform for:                      │
│  [TikTok] [Reels] [Shorts] ───→     │ ← Horizontal Chips
│                                     │
│  ┌───────────────────────────────┐  │
│  │ What's your video about?      │  │ ← Topic Input
│  └───────────────────────────────┘  │
│                                     │
│  Tone ▼                             │
│  ┌───────────────────────────────┐  │
│  │ Professional          ✓       │  │ ← Dropdown
│  └───────────────────────────────┘  │
│                                     │
│  ╭───────────────────────────────╮  │
│  │ AI-Generated Script           │  │
│  │ ───────────────────────       │  │ ← Script Preview
│  │ "Welcome to our channel...    │  │   (Expandable Card)
│  │  [Tap to expand and edit]     │  │
│  ╰───────────────────────────────╯  │
│                                     │
│  Duration: [15s] [30s] [60s]        │ ← Segmented Control
│                                     │
│  Background Music    [Toggle ON]    │ ← Switch
│                                     │
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│  Progress: Step 2 of 4 ●○○○        │ ← Stepper
│  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━    │
│                                     │
│  ┌───────────────────────────────┐  │
│  │    Generate Visuals            │  │ ← Primary Action
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

---

### 4. Editing Lab Screen Wireframe

#### Mobile Layout
```
┌─────────────────────────────────────┐
│ ←  Editing Lab         [Select All] │
├─────────────────────────────────────┤
│                                     │
│  ┌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┐  │
│  ╎  📤 Upload Images or          ╎  │ ← Upload Zone
│  ╎     Drag & Drop Here          ╎  │   (Dashed border)
│  └╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌╌┘  │
│                                     │
│  ┌────────┐  ┌────────┐            │
│  │ [img1] │  │ [img2] │  ← 2-col   │
│  │    ✓   │  │        │    grid    │
│  └────────┘  └────────┘            │
│                                     │
│  ┌────────┐  ┌────────┐            │
│  │ [img3] │  │ [img4] │            │
│  │        │  │    ✓   │            │
│  └────────┘  └────────┘            │
│                                     │
│  2 selected                         │ ← Selection Count
│                                     │
│  [Edit Selected] [Delete]           │ ← Quick Actions
│                                     │
│                                     │
│    (Swipe up for editing actions)   │ ← Hint
│                                     │
└─────────────────────────────────────┘

[Swipe Up Bottom Sheet]
┌─────────────────────────────────────┐
│          ───                        │ ← Drag Handle
│  Editing Actions                    │
│                                     │
│  ☐ Auto-enhance                     │
│  ☐ Remove background                │
│  ☐ Face retouch                     │ ← Checkbox List
│  ☐ Resize & crop                    │
│  ☐ Apply filter                     │
│                                     │
│  ┌───────────────────────────────┐  │
│  │        Apply Changes           │  │ ← Action Button
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

#### Desktop Layout
```
┌───────────────────────────────────────────────────────────────┐
│ [Nav] Editing Lab                              [Help] [Close] │
├────────────┬──────────────────────┬───────────────────────────┤
│            │                      │                           │
│ ┌────────┐ │  ┌────────────────┐ │  Editing Actions          │
│ │╌╌╌╌╌╌╌│ │  │                │ │  ─────────────────        │
│ │Upload ╎ │  │                │ │  ☐ Auto-enhance           │
│ │╌╌╌╌╌╌╌│ │  │    Preview     │ │  ☐ Background removal     │
│ └────────┘ │  │    (Large)     │ │  ☐ Face retouch           │
│            │  │                │ │  ☐ Resize & crop          │
│ ┌────────┐ │  │                │ │  ☐ Filter application     │
│ │ [img1] │ │  └────────────────┘ │                           │
│ │   ✓    │ │                      │  Preview Mode:            │
│ └────────┘ │  Before/After Slider │  • Before                 │
│ ┌────────┐ │  ←────●─────────→    │  ○ After                  │
│ │ [img2] │ │                      │  ○ Split                  │
│ └────────┘ │                      │                           │
│ ┌────────┐ │                      │  ┌──────────────────────┐ │
│ │ [img3] │ │                      │  │   Apply to Selected  │ │
│ │   ✓    │ │                      │  └──────────────────────┘ │
│ └────────┘ │                      │                           │
│            │                      │  [Download] [Save]        │
│  2 images  │                      │                           │
├────────────┴──────────────────────┴───────────────────────────┤
│ Processing: ████████░░░░░░░░░░ 40% (2/5 complete)            │
└───────────────────────────────────────────────────────────────┘
```

---

### 5. Scheduler Screen Wireframe

#### Mobile Layout
```
┌─────────────────────────────────────┐
│ ←  Schedule Post            [Save]  │
├─────────────────────────────────────┤
│                                     │
│  Select Content                     │
│  [img] [img] [img] [img] ───→       │ ← Horizontal Scroll
│                                     │
│  ┌───────────────────────────────┐  │
│  │ Write your caption...         │  │
│  │                               │  │ ← Caption Textarea
│  │                               │  │
│  └───────────────────────────────┘  │
│  # Add hashtags ✨ AI Suggest       │ ← Hashtag Helper
│                                     │
│  Select Platforms                   │
│  ☑ Instagram                        │
│  ☐ TikTok                           │ ← Checkbox List
│  ☑ Twitter                          │
│  ☐ Facebook                         │
│  ☐ LinkedIn                         │
│                                     │
│  Schedule for                       │
│  ┌───────────────────────────────┐  │
│  │ 📅 Oct 28, 2025            ▼  │  │ ← Date Picker
│  └───────────────────────────────┘  │
│  ┌───────────────────────────────┐  │
│  │ 🕐 2:30 PM                 ▼  │  │ ← Time Picker
│  └───────────────────────────────┘  │
│  Timezone: PST (UTC-8)              │
│                                     │
│  Preview on Instagram            ▼  │ ← Preview Tabs
│  ╔═══════════════════════════════╗  │
│  ║  ┌─────────────────────────┐ ║  │
│  ║  │     [Image Preview]     │ ║  │
│  ║  └─────────────────────────┘ ║  │
│  ║  Caption text appears here  ║  │ ← Platform Preview
│  ║  #hashtag1 #hashtag2        ║  │
│  ╚═══════════════════════════════╝  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │      Schedule Post             │  │ ← Primary Button
│  └───────────────────────────────┘  │   (Sticky bottom)
│                                     │
└─────────────────────────────────────┘
```

---

## Detailed User Flow Diagrams

### Flow 1: Image Generation (Detailed)

```
┌──────────────────┐
│   Dashboard      │
│                  │
│  [Image         │
│   Generator] ─┐  │
└───────────────┼──┘
                ▼
        ┌───────────────┐
        │ Tap "Image    │
        │  Generator"   │
        └───────┬───────┘
                ▼
┌───────────────────────────┐
│  Image Generator Screen   │
│  • Prompt input focused   │
│  • Empty preview pane     │
│  • Default settings shown │
└───────────┬───────────────┘
            ▼
    ┌───────────────┐
    │ Choose Input  │
    │     Mode      │
    └───┬───────┬───┘
        │       │
  ┌─────▼────┐  └─────▼──────┐
  │  Write   │      │  Use     │
  │  Prompt  │      │ Template │
  └────┬─────┘      └────┬─────┘
       │                 │
       │                 ▼
       │         ┌──────────────┐
       │         │ Select from  │
       │         │  Template    │
       │         │   Library    │
       │         └──────┬───────┘
       │                │
       │         ┌──────▼────────┐
       │         │ Template fills│
       │         │ prompt field  │
       │         └───────┬───────┘
       │                 │
       └─────────┬───────┘
                 ▼
         ┌──────────────┐
         │ Type/Edit    │
         │ Description  │
         └──────┬───────┘
                ▼
         ┌──────────────┐       ┌──────────────┐
         │   Optional:  │       │   Skip AI    │
         │ Tap "AI      │◀──────│  Optimize    │
         │  Optimize"   │       └──────────────┘
         └──────┬───────┘
                ▼
         ┌──────────────┐
         │ AI Analyzes  │
         │   Prompt     │
         │ (2-3 seconds)│
         └──────┬───────┘
                ▼
         ┌──────────────┐
         │ Optimized    │
         │ Suggestions  │
         │   Appear     │
         └──────┬───────┘
                ▼
         ┌──────────────┐       ┌──────────────┐
         │   Accept or  │──────▶│   Reject &   │
         │     Edit     │       │ Keep Original│
         └──────┬───────┘       └──────────────┘
                ▼
         ┌──────────────┐
         │ Select AI    │
         │    Model     │
         │  (Dropdown)  │
         └──────┬───────┘
                ▼
         ┌──────────────┐
         │ Choose Aspect│
         │    Ratio     │
         │   (Chips)    │
         └──────┬───────┘
                ▼
    ┌────────────────────────┐
    │  Optional: Expand      │──────┐
    │ Advanced Settings      │      │
    └──────┬─────────────────┘      │
           │                        │
           ▼                        │
    ┌──────────────┐                │
    │ Adjust:      │                │
    │ • Style      │                │
    │ • Quality    │                │
    │ • Variations │                │
    └──────┬───────┘                │
           │                        │
           └────────┬───────────────┘
                    ▼
            ┌──────────────┐
            │ Tap "Generate│
            │    Image"    │
            └──────┬───────┘
                   ▼
            ┌──────────────┐
            │  Validation  │
            │   Check      │
            └──┬───────┬───┘
               │       │
         ┌─────▼────┐  └────▼──────┐
         │  Valid   │    │  Error   │
         └────┬─────┘    │  Message │
              │          │  Shows   │
              │          └──────────┘
              ▼
       ┌──────────────┐
       │ AI Processing│
       │   Indicator  │
       │  • Animation │
       │  • Progress  │
       │  (10-30 sec) │
       └──────┬───────┘
              ▼
       ┌──────────────┐
       │   Success!   │
       │ Image Renders│
       │  in Preview  │
       └──────┬───────┘
              ▼
       ┌──────────────┐
       │ Quick Actions│
       │    Appear    │
       └──┬───┬───┬───┘
          │   │   │
  ┌───────▼┐ │   │ ┌────────▼───┐
  │  Edit  │ │   │ │  Schedule  │
  └────────┘ │   │ └────────────┘
             │   │
      ┌──────▼┐  │ ┌────────▼───┐
      │  Save │  │ │ Regenerate │
      │   to  │  │ └─────┬──────┘
      │Gallery│  │       │
      └───────┘  │       │
                 │       └──────────┐
          ┌──────▼─────┐            │
          │  Schedule  │            │
          │   Screen   │            │
          └────────────┘            │
                                    │
                    ┌───────────────▼──────┐
                    │ Returns to Generator │
                    │ with Same Settings   │
                    └──────────────────────┘
```

### Flow 2: Batch Editing (Detailed)

```
┌──────────────────┐
│   Dashboard      │
│  [Editing Lab]───┼──┐
└──────────────────┘  │
                      ▼
              ┌───────────────┐
              │ Editing Lab   │
              │    Screen     │
              └───────┬───────┘
                      ▼
              ┌───────────────┐
              │ Empty State   │
              │ "Upload       │
              │  Images"      │
              └───────┬───────┘
                      ▼
          ┌───────────────────────┐
          │  Choose Upload Method │
          └───┬───────────────┬───┘
              │               │
     ┌────────▼────────┐  ┌──▼──────────┐
     │ Tap "Upload"    │  │ Drag & Drop │
     │   Button        │  │   Images    │
     └────────┬────────┘  └──┬──────────┘
              │              │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ File Picker  │
              │    Opens     │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ Select       │
              │  Multiple    │
              │   Images     │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │  Uploading   │
              │  Progress    │
              │ (per image)  │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ Images Appear│
              │   in Grid    │
              │ (2-col mobile│
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ AI Auto-     │
              │  Arranges    │
              │  by Theme    │
              └──────┬───────┘
                     ▼
          ┌────────────────────┐
          │  Selection Mode    │
          └───┬────────────┬───┘
              │            │
   ┌──────────▼─────┐  ┌──▼──────────┐
   │ Tap Individual │  │ Select All  │
   │    Images      │  │   Button    │
   └──────┬─────────┘  └──┬──────────┘
          │               │
          └───────┬───────┘
                  ▼
          ┌──────────────┐
          │ X Selected   │
          │   (Count)    │
          └──────┬───────┘
                 ▼
          ┌──────────────┐       ┌──────────────┐
          │ Tap "Edit"   │       │  Or Delete   │
          │  Selected    │       └──────────────┘
          └──────┬───────┘
                 ▼
          ┌──────────────┐
          │ Bottom Sheet │
          │  Slides Up   │
          └──────┬───────┘
                 ▼
          ┌──────────────┐
          │ Editing      │
          │  Actions     │
          │  Checklist   │
          └──────┬───────┘
                 ▼
    ┌────────────────────────┐
    │ Select Actions         │
    │ (Multi-select allowed) │
    └──┬──┬──┬──┬───────┬────┘
       │  │  │  │       │
 ┌─────▼┐ │  │  │       │
 │Auto- │ │  │  │       │
 │enhance│ │  │  │      │
 └──────┘ │  │  │       │
    ┌─────▼──┐ │  │      │
    │Remove  │ │  │      │
    │  BG    │ │  │      │
    └────────┘ │  │      │
        ┌──────▼┐ │      │
        │ Face  │ │      │
        │Retouch│ │      │
        └───────┘ │      │
          ┌───────▼────┐ │
          │Resize/Crop │ │
          └────────────┘ │
                  ┌──────▼─────┐
                  │   Filter   │
                  └────────────┘
                         │
          ┌──────────────▼──────┐
          │ Tap "Apply Changes" │
          └──────────┬──────────┘
                     ▼
              ┌──────────────┐
              │  Batch       │
              │ Processing   │
              │   Starts     │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ Progress Bars│
              │  Per Image   │
              │              │
              │ img1 ████░░  │
              │ img2 ██░░░░  │
              │ img3 ██████  │
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │  Complete!   │
              │ (Success msg)│
              └──────┬───────┘
                     ▼
              ┌──────────────┐
              │ Before/After │
              │    View      │
              │ (Slider)     │
              └──────┬───────┘
                     ▼
        ┌────────────────────────┐
        │   Quick Actions        │
        └──┬──────┬──────┬───┬───┘
           │      │      │   │
    ┌──────▼───┐  │      │   │
    │Download  │  │      │   │
    │   All    │  │      │   │
    └──────────┘  │      │   │
         ┌────────▼────┐ │   │
         │  Download   │ │   │
         │ Individual  │ │   │
         └─────────────┘ │   │
              ┌──────────▼─┐ │
              │ Save to    │ │
              │  Gallery   │ │
              └────────────┘ │
                    ┌────────▼──┐
                    │   Undo    │
                    │  Changes  │
                    └───────────┘
```

---

## Interaction Patterns Documentation

### Pattern 1: Swipe-Up Tool Panel

**Context**: Mobile screens where tools/actions need to be accessed without cluttering the main view.

**Trigger**: 
- Tap floating button/icon
- Swipe up gesture from bottom edge

**Behavior**:
1. Backdrop fades in (rgba(0,0,0,0.4), 200ms)
2. Panel slides up from bottom (translate3d, 300ms ease-out)
3. Initial height: 50vh
4. Drag handle visible at top (32×4px)
5. Can drag up to 90vh or down to dismiss
6. Tap backdrop to dismiss
7. Content scrollable if exceeds panel height

**Visual Feedback**:
- Handle changes color on drag
- Haptic feedback on snap points
- Smooth spring animation on release

**Use Cases**: 
- Editing tools in Image Generator
- Actions list in Editing Lab
- Share options
- Filter/sort panels

---

### Pattern 2: Horizontal Scroll Chips

**Context**: Category selection, platform selection, aspect ratio selection.

**Behavior**:
1. Scrollable horizontal list
2. Snap to items (scroll-snap-type: x mandatory)
3. Fade indicators at edges
4. Single or multi-select variants

**Visual Specs**:
- Chip height: 40px
- Padding: 12px horizontal, 8px vertical
- Gap: 8px between chips
- Border radius: 20px (pill shape)
- Inactive: Border 1px neutral.200, bg white
- Active: bg primary.500, text white, no border

**Interaction**:
- Tap to select/deselect
- Scale animation (0.95) on press
- Check icon appears on multi-select

**Use Cases**:
- Platform selector (Video Creator, Scheduler)
- Aspect ratio selector (Image Generator)
- Filter tags
- Timeline navigation

---

### Pattern 3: Expandable Preview Card

**Context**: Showing AI-generated content (scripts, descriptions) that may be long.

**Collapsed State**:
- Height: 120px
- Content: First 3 lines with ellipsis
- Button: "Tap to expand" or chevron-down icon
- Border: 1px neutral.200
- Background: white

**Expanded State**:
- Height: Auto (max 80vh on mobile)
- Content: Full text, scrollable
- Button: "Collapse" or chevron-up icon
- May include edit button

**Animation**:
- Height transition: 300ms ease-out
- Content fade-in: Stagger 100ms delay

**Use Cases**:
- Script preview (Video Creator)
- Optimized prompt (Image Generator)
- Caption preview (Scheduler)
- Help text

---

### Pattern 4: Progress Stepper

**Context**: Multi-step processes where user needs to see current position.

**Visual Structure**:
```
Step 1    Step 2    Step 3    Step 4
  ●━━━━━━━●━━━━━━━○━━━━━━━○
Active   Complete  Current  Upcoming
```

**States**:
- **Completed**: Filled circle (primary.500), solid line
- **Current**: Outlined circle (primary.500), pulsing
- **Upcoming**: Empty circle (neutral.300), dashed line

**Behavior**:
- Auto-advances on action completion
- Can tap to go back to previous step
- Cannot skip forward
- Mobile: Show step number only, hide labels
- Desktop: Show labels below circles

**Use Cases**:
- Video creation workflow
- Onboarding flow
- Multi-page forms

---

## Gesture Guide for Developers

### Implementation: Pinch to Zoom

```javascript
// React Native example
import { PinchGestureHandler } from 'react-native-gesture-handler';

const ImagePreview = () => {
  const scale = useSharedValue(1);
  
  const pinchHandler = useAnimatedGestureHandler({
    onActive: (event) => {
      scale.value = event.scale;
    },
    onEnd: () => {
      // Snap back to 1 if < 1.2, clamp max at 3
      scale.value = withSpring(
        scale.value < 1.2 ? 1 : Math.min(scale.value, 3)
      );
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <PinchGestureHandler onGestureEvent={pinchHandler}>
      <Animated.Image
        source={imageSource}
        style={[styles.image, animatedStyle]}
      />
    </PinchGestureHandler>
  );
};
```

### Implementation: Swipe to Dismiss Bottom Sheet

```javascript
// Framer Motion example (Web)
import { motion } from 'framer-motion';

const BottomSheet = ({ onDismiss, children }) => {
  return (
    <>
      <motion.div
        className="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onDismiss}
      />
      <motion.div
        className="bottom-sheet"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDragEnd={(e, { offset, velocity }) => {
          if (offset.y > 100 || velocity.y > 500) {
            onDismiss();
          }
        }}
      >
        <div className="drag-handle" />
        {children}
      </motion.div>
    </>
  );
};
```

---

## Responsive Layout Examples

### Grid System: Content Cards

**Mobile (375px)**:
```css
.card-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  padding: 16px;
}
```

**Tablet (768px)**:
```css
@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    padding: 24px;
  }
}
```

**Desktop (1024px+)**:
```css
@media (min-width: 1024px) {
  .card-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    padding: 32px;
    max-width: 1280px;
    margin: 0 auto;
  }
}
```

---

*Wireframes & Flows Version: 1.0.0*  
*Last Updated: 2025-10-26*  
*Created by: MiniMax Agent*
