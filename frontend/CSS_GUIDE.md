# 🎨 CSS Styling Guide - Complete Reference

## 📋 Overview

Comprehensive guide to all CSS files, color system, responsive design, and styling patterns used across the EduShare/EduDoc platform.

---

## 📁 CSS Files Structure

```
frontend/src/
├── components/
│   ├── Navbar.css (300 lines)
│   ├── Sidebar.css (280 lines)
│   ├── Chatbot.css (350 lines)
│   └── DocumentCard.css (150 lines)
├── pages/
│   ├── Home.css (380 lines)
│   ├── Archive.css (380 lines)
│   └── Upload.css (450 lines)
├── App.css (deprecated, styles in components)
├── index.css (global styles)
└── style.css (global styles backup)
```

**Total CSS:** ~2,400 lines across 7 main files

---

## 🎨 Color System

### Primary Colors
```css
Blue Primary:       #3b82f6 (rgb(59, 130, 246))
Blue Hover:         #2563eb (rgb(37, 99, 235))
Blue Light:         #eff6ff (rgb(239, 245, 255))
Blue BG:            #f4f7fe (rgb(244, 247, 254))
```

### Neutrals
```css
Dark Text:          #1b254b (rgb(27, 37, 75))
Gray Text:          #9ca3af (rgb(156, 163, 175))
Light Gray:         #e2e8f0 (rgb(226, 232, 240))
White:              #ffffff
Light BG:           #fafbfc (rgb(250, 251, 252))
```

### Status Colors
```css
Success:            #15803d (rgb(21, 128, 61))
Success Light:      #dcfce7 (rgb(220, 252, 231))
Error:              #ef4444 (rgb(239, 68, 68))
Error Light:        #fee2e2 (rgb(254, 226, 226))
Warning:            #f59e0b (rgb(245, 158, 11))
Warning Light:      #fef3c7 (rgb(254, 243, 199))
```

### File Type Colors
```css
PDF:                #ea580c (Orange)
Word:               #2563eb (Blue)
Slide:              #f97316 (Orange-Light)
Image:              #06b6d4 (Cyan)
Video:              #8b5cf6 (Purple)
```

---

## 📐 Typography

### Font Families
```css
Body:               System fonts (inherit)
Monospace:          Not used (code examples use system default)
```

### Font Weights
```css
Regular:            400
Semi-bold:          600
Bold:               900 (primary for headings)
```

### Font Sizes & Line Heights
```css
h1 / .upload-title:     36px / 1.2
h2 / .section-title:    20px / 1.4
h3 / .detail-title:     28px / 1.3
Body:                   14px / 1.6
Small:                  13px / 1.5
Label:                  12px / 1.4
Tiny:                   10px / 1.4
```

### Text Transforms
```css
Uppercase Labels:       text-transform: uppercase;
Letter Spacing:         letter-spacing: 0.05em;
```

---

## 🎲 Spacing System

### Padding & Margin
```css
xs:   4px
sm:   8px
md:   12px
lg:   16px
xl:   20px
2xl:  24px
3xl:  32px
4xl:  40px
```

### Common Gaps
```css
Between items:          12px (components)
Between sections:       24px (medium sections)
Large spacing:          32px (page sections)
Huge spacing:           40px - 60px (landing pages)
```

---

## 🔲 Border Radius

```css
Small:                  12px (buttons, inputs)
Medium:                 16px (cards, selects)
Large:                 20px (filter cards, list items)
XLarge:                24px (modals, large cards)
Round:                 50% (circles, avatar)
Slightly Rounded:      8px (minor elements)
```

---

## 🌑 Shadows

### Shadow Styles
```css
None:       box-shadow: none;

Small:      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
Medium:     box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
Large:      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
XLarge:     box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);

Inset:      box-shadow: inset 0 0 0 1px #e2e8f0;
Focus:      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
```

### Component Shadows
```css
Cards:                  Small to Medium
Hover Cards:            Medium to Large
Dropdowns:              Medium
Modals:                 XLarge
Buttons:                None (except special buttons)
```

---

## ✨ Transitions & Animations

### Timing
```css
Fast:                   0.2s
Normal:                 0.3s
Slow:                   0.5s
```

### Easing
```css
Default:                ease
Smooth In-Out:          cubic-bezier(0.4, 0, 0.2, 1)
Bounce:                 cubic-bezier(0.68, -0.55, 0.265, 1.55)
```

### Common Animations
```css
/* Hover effects */
transition: all 0.2s ease;

/* Scale on hover */
transform: scale(1.05);
transform: scale(1.1);

/* Move on hover */
transform: translateY(-2px);
transform: translateY(-8px);

/* Slide animations */
@keyframes slideUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Fade animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Rotate animation */
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Typing indicator */
@keyframes typingAnimation {
  0%, 60%, 100% { opacity: 0.5; transform: translateY(0); }
  30% { opacity: 1; transform: translateY(-10px); }
}
```

---

## 📦 Component-Specific Styles

### Navbar.css (300 lines)

**Layout:**
- Height: 64px
- Position: sticky, top: 0, z-index: 50
- Display: flex, align-items: center, justify-content: space-between

**Key Classes:**
```css
.navbar                /* Main container */
.search-bar           /* Search input area with icon */
.icon-btn             /* Notification/user buttons */
.badge                /* Unread count circle */
.dropdown-menu        /* Dropdown container */
.dropdown-item        /* Menu items */
```

**Responsive:**
- Mobile: Hides search bar
- Tablet: Adjusts spacing and button sizes
- Desktop: Full layout

**Highlight Features:**
- Search bar focus ring (blue glow)
- Dropdown shadow and border
- Smooth open/close transitions
- Icon button hover states

---

### Sidebar.css (280 lines)

**Layout:**
- Width: 85px (default) → 260px (hover)
- Position: fixed, left: 0, z-index: 40
- Height: full viewport
- Flex: vertical column

**Key Classes:**
```css
.sidebar              /* Main container */
.nav-item             /* Navigation buttons */
.nav-item.active      /* Active state with blue accent */
.nav-label            /* Hidden labels (show on hover) */
.sidebar:hover        /* Expanded state */
```

**Responsive:**
- Desktop: Vertical sidebar with hover expand
- Tablet/Mobile: Converts to horizontal tab bar
- Mobile: Full-width tabs

**Highlight Features:**
- Smooth width animation on hover
- Active state with left blue border
- Labels hidden by default, shown on hover
- Custom scrollbar styling

---

### Chatbot.css (350 lines)

**Layout:**
- Position: fixed bottom-right
- Width: 380px, Height: 500px (desktop)
- Mobile: Full screen with slide-up animation
- Display: flex column (header, messages, input)

**Key Classes:**
```css
.chatbot-container      /* Fixed container */
.chatbot-toggle         /* Circular button */
.chatbot-window         /* Chat window */
.chatbot-header         /* Blue header bar */
.chatbot-messages       /* Messages scroll area */
.message                /* Single message container */
.message-bubble         /* Message styling */
.typing                 /* Typing animation */
.chatbot-input-area     /* Input section */
```

**Responsive:**
- Desktop: 380×500px fixed bottom-right
- Mobile: Full screen with smooth slide-up

**Highlight Features:**
- Gradient header (blue gradient)
- Message bubbles with different colors (user blue, bot light)
- Typing animation with 3 dots
- Custom scrollbar in messages area
- Smooth animations

---

### DocumentCard.css (150 lines)

**Layout:**
- Responsive card for grid display
- Border radius: 24px
- Background: white with subtle border
- Display: flex with image + content

**Key Classes:**
```css
.document-card        /* Main card */
.card-thumbnail       /* Thumbnail area */
.card-content         /* Content section */
.card-stats           /* Stats row */
.card-action          /* Download button */
```

**Responsive:**
- Grid: auto-fill, minmax(300px, 1fr)
- Reduces on smaller screens
- Touch-friendly on mobile

**Highlight Features:**
- Color-coded thumbnails by file type
- Hover lift animation (translateY: -8px)
- Border color change to blue on hover
- Download button with hover scale

---

### Home.css (380 lines)

**Layout:**
- Padding: 40px
- Display: flex, flex-direction: column
- Gap: 40px between sections

**Key Sections:**
```css
/* Filter Section */
.filter-section       /* 2-column on desktop, 1 on mobile */
.filter-card          /* Individual filter box */
.filter-btn           /* Filter button with active state */

/* Documents Section */
.documents-grid       /* auto-fill grid */
.loading              /* Loading spinner */
.empty-state          /* Empty state message */

/* Modal */
.modal-overlay        /* Full-screen backdrop */
.modal-content        /* Modal box */
.document-detail      /* Detail view inside modal */
```

**Grid System:**
- Filter: 1fr 2fr (desktop)
- Documents: repeat(auto-fill, minmax(300px, 1fr))
- Modal: max-width: 600px

**Responsive:**
- Tablet: Filter grid becomes 1 column
- Mobile: All sections stack vertically

---

### Archive.css (380 lines)

**Layout:**
- Padding: 40px
- Display: flex, flex-direction: column

**Key Sections:**
```css
/* Tabs */
.archive-tabs         /* Tab container with bottom border */
.tab-button           /* Individual tab */
.tab-button.active    /* Active tab with blue underline */

/* List View */
.archive-list         /* Vertical list container */
.archive-item         /* List item with flex layout */
.item-actions         /* Action buttons */

/* Modal */
.modal-overlay        /* Same as Home */
.document-detail      /* Same as Home */
```

**List Item Layout:**
- Display: flex, space-between
- Icon + Details on left
- Action buttons on right
- Hover: border color to blue, shadow

**Responsive:**
- Mobile: Items stack, actions move below content

---

### Upload.css (450 lines)

**Layout:**
- Background: gradient (light blue to white)
- Min-height: 100vh
- Display: flex, align-items: center, justify-content: center

**Key Sections:**
```css
/* Header */
.upload-header        /* Title + subtitle, centered */

/* Form */
.upload-form          /* Form container, flex column */
.form-group           /* Individual form field */

/* Drop Zone */
.drop-zone            /* Dashed border drag area */
.drop-zone.active     /* Blue highlight on drag-over */
.drop-zone.error      /* Red state on validation error */

/* File Selected */
.file-selected        /* Selected file card with delete button */

/* Inputs */
.form-input           /* Text inputs */
.form-textarea        /* Text areas */
.form-select          /* Dropdowns */

/* Progress */
.progress-bar         /* Upload progress indicator */
.progress-fill        /* Animated progress fill */

/* Status */
.status-message       /* Success/error messages */

/* Info Box */
.upload-info          /* Tips section with yellow bg */
.info-list            /* Bulleted tips */
```

**Styling Details:**
- Drop zone: Dashed #e2e8f0 border
- Focus states: Blue ring (4px rgba(59, 130, 246, 0.1))
- Progress: Gradient fill (blue gradient)
- Status: Green (success), Red (error) with icons

**Responsive:**
- Mobile: Max-width adjusts
- Form grid: 2 columns → 1 column

---

## 🔄 Animation Library

### Used Animations
```css
slideUp         - Elements appear from bottom
fadeIn          - Elements fade in
spin            - Rotating spinner
typingAnimation - Typing indicator dots bounce
slideUpMobile   - Mobile full-screen slide-up
```

### Common Patterns
```css
/* Hover effect */
.element:hover {
  transform: translateY(-2px) scale(1.05);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

/* Focus effect */
.input:focus {
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

/* Active state */
.button.active {
  background: #3b82f6;
  color: white;
  box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
}
```

---

## 📱 Responsive Design System

### Breakpoints
```css
Desktop:        1024px and up
Tablet:         768px to 1023px
Mobile:         480px to 767px
Small Mobile:   Below 480px

/* Media Queries */
@media (max-width: 1024px) { /* Tablet */ }
@media (max-width: 768px)  { /* Mobile */ }
@media (max-width: 480px)  { /* Small */ }
```

### Responsive Patterns

**Component Width Changes:**
```css
Desktop:        width: 380px
Tablet:         width: 90vw
Mobile:         width: 100vw (full screen)
```

**Grid Changes:**
```css
Desktop:        grid-template-columns: 1fr 2fr
Tablet:         grid-template-columns: 1fr
Mobile:         grid-template-columns: 1fr
```

**Direction Changes:**
```css
Desktop:        flex-direction: row
Mobile:         flex-direction: column
```

---

## 🎯 BEM Naming Convention

The project follows a modified BEM (Block-Element-Modifier) pattern:

```css
/* Block */
.navbar              /* Component root */
.upload-page         /* Page root */

/* Element */
.navbar-logo         /* Child of navbar */
.nav-item            /* Navigation item */
.icon-btn            /* Icon button */

/* Modifier */
.nav-item.active     /* Active state */
.drop-zone.active    /* Active state */
.button.danger       /* Danger variant */
```

---

## 🔍 Common Class Patterns

### State Classes
```css
.active       /* Active navigation, selected item */
.open         /* Dropdown/modal open */
.error        /* Error state */
.disabled     /* Disabled state */
.loading      /* Loading state */
```

### Layout Classes
```css
.container    /* Main content container */
.flex         /* Flex display */
.grid         /* Grid display */
.absolute     /* Absolute positioning */
.fixed        /* Fixed positioning */
.sticky       /* Sticky positioning */
```

### Visibility Classes
```css
.hidden       /* display: none */
.visible      /* display: block/flex */
.opacity-50   /* opacity: 0.5 */
```

---

## 🧪 CSS Validation

### Supported Browsers
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

### CSS Features Used
- ✅ CSS Grid & Flexbox
- ✅ CSS Transitions & Animations
- ✅ CSS Variables (optional, could be added)
- ✅ Media Queries
- ✅ Gradients
- ✅ Box Shadow
- ✅ Border Radius
- ✅ Transforms
- ✅ Backdrop Filter (blur effect)

### Browser Prefixes
- Not required for modern browsers
- Can add -webkit- prefixes if supporting older browsers

---

## 📊 CSS Statistics

| File | Lines | Classes | Selectors | Avg. Specificity |
|------|-------|---------|-----------|-----------------|
| Navbar.css | 300 | 35 | 45 | 0.2.1 |
| Sidebar.css | 280 | 30 | 40 | 0.2.1 |
| Chatbot.css | 350 | 40 | 50 | 0.2.1 |
| DocumentCard.css | 150 | 18 | 25 | 0.1.1 |
| Home.css | 380 | 45 | 60 | 0.2.1 |
| Archive.css | 380 | 45 | 60 | 0.2.1 |
| Upload.css | 450 | 50 | 70 | 0.2.1 |
| **Total** | **2,290** | **263** | **350** | **0.2.0** |

---

## 🚀 Performance Optimization

### CSS Optimization Tips
1. Minimize specificity (0.2.1 or below)
2. Use class selectors over element selectors
3. Avoid deep nesting in media queries
4. Inline critical CSS for above-the-fold content
5. Use CSS Grid/Flexbox instead of floats

### Bundle Size
- Minified CSS: ~35KB
- Gzipped CSS: ~8KB

### Recommendations
1. Lazy-load component CSS if using code splitting
2. Consider CSS-in-JS if build system supports it
3. Use CSS variables for theming flexibility
4. Implement dark mode using CSS variables

---

## 🎨 Design Consistency

### Component Consistency
- All buttons use same height (40-44px)
- All inputs use same padding (10-12px)
- All cards use consistent border radius (20-24px)
- All text uses consistent font weights (900, 600, 400)

### Color Consistency
- Blue used consistently for primary actions
- Red used consistently for destructive actions
- Gray used consistently for disabled/secondary states
- Orange used for file type indicators

### Spacing Consistency
- Components separated by 12px internal spacing
- Sections separated by 24-32px spacing
- Page padding: 40px (reduced on mobile)

---

## 📋 Checklist for New Components

When adding new components:
- [ ] Create component CSS file matching component filename
- [ ] Import CSS in component: `import './ComponentName.css'`
- [ ] Use consistent color palette
- [ ] Add hover/active states
- [ ] Test responsive design at breakpoints
- [ ] Follow BEM naming convention
- [ ] Add comments for complex selectors
- [ ] Check accessibility (color contrast, focus states)
- [ ] Optimize for mobile first
- [ ] Update COMPONENTS.md and CSS_GUIDE.md

---

**Last Updated:** 2024  
**Version:** 1.0.0 (Initial Release)  
**Maintained by:** Development Team
