# 🎨 React Components - Complete Implementation

## 📋 Overview

This document provides a complete reference for all React components, CSS files, pages, and related files created for the EduShare/EduDoc platform.

---

## 📁 Component Structure

```
frontend/src/
├── components/
│   ├── Navbar.jsx (150 lines)
│   ├── Navbar.css (300 lines)
│   ├── Sidebar.jsx (100 lines)
│   ├── Sidebar.css (280 lines)
│   ├── Chatbot.jsx (120 lines)
│   ├── Chatbot.css (350 lines)
│   ├── DocumentCard.jsx (80 lines)
│   └── DocumentCard.css (150 lines)
├── pages/
│   ├── Home.jsx (150 lines)
│   ├── Home.css (380 lines)
│   ├── Archive.jsx (220 lines)
│   ├── Archive.css (380 lines)
│   ├── Upload.jsx (350 lines)
│   └── Upload.css (450 lines)
├── stores/
│   ├── slices/
│   │   ├── authSlice.js
│   │   ├── documentSlice.js
│   │   ├── notificationSlice.js
│   │   ├── uiSlice.js
│   │   └── chatSlice.js
│   └── index.js
├── hooks/
│   └── index.js (6 custom hooks)
└── services/
    └── api.js (40+ API functions)
```

---

## 🎯 Components

### 1. **Navbar Component**
**File:** `components/Navbar.jsx` + `Navbar.css`

**Purpose:** Top navigation bar with search, notifications, and user menu

**Key Features:**
- Search bar with dynamic placeholder per page
- Notification dropdown showing last 5 notifications
- Unread notification badge (red circle)
- User profile dropdown with menu items
- Click-outside auto-close functionality
- Redux state integration

**Props:** None (uses Redux)

**Redux Integration:**
- State: `isNotificationOpen`, `isUserMenuOpen`, `searchQuery`, `notifications`, `unreadCount`
- Dispatch: `toggleNotificationDropdown`, `toggleUserDropdown`, `setSearchQuery`

**Styling:**
- Height: 64px
- Background: White with bottom border
- Sticky positioning
- Responsive: Hides search on mobile

**CSS Classes:**
- `.navbar` - Main container
- `.search-bar` - Search input area
- `.icon-btn` - Icon buttons
- `.dropdown-menu` - Dropdown container
- `.badge` - Notification count badge

---

### 2. **Sidebar Component**
**File:** `components/Sidebar.jsx` + `Sidebar.css`

**Purpose:** Main navigation menu with smooth expand on hover

**Key Features:**
- 3 navigation items: Dashboard, Archive, Upload
- Width animation: 85px → 260px on hover
- Icon + Label display
- Active state styling with blue accent
- Redux dispatch on navigation
- Mobile responsive (converts to horizontal tabs)

**Props:** None (uses Redux)

**Redux Integration:**
- Dispatch: `setActivePage` on item click
- State: `activePage`

**Styling:**
- Default width: 85px
- Hover width: 260px
- Fixed positioning (left: 0)
- Responsive: Mobile tablet view

**CSS Classes:**
- `.sidebar` - Main container
- `.nav-item` - Navigation items
- `.nav-item.active` - Active state
- `.nav-label` - Hidden text labels
- `.sidebar:hover` - Expanded state

---

### 3. **Chatbot Component**
**File:** `components/Chatbot.jsx` + `Chatbot.css`

**Purpose:** AI chat assistant interface

**Key Features:**
- Toggle button (bottom-right fixed)
- Chat window with message history
- Sender distinction (user/bot)
- Typing animation for bot responses
- Auto-scroll to latest message
- Input field with send button
- Redux state management

**Props:** None (uses Redux)

**Redux Integration:**
- State: `isOpen`, `messages`, `isLoading`
- Dispatch: `toggleChatbot`, `addChatMessage`, `setChatLoading`

**Styling:**
- Fixed positioning: bottom: 32px, right: 32px
- Window: 380px × 500px (desktop)
- Mobile: Full screen with slide-up animation
- Chat bubble: Blue (user) / Light blue (bot)

**CSS Classes:**
- `.chatbot-container` - Fixed container
- `.chatbot-toggle` - Toggle button
- `.chatbot-window` - Chat window
- `.message` - Message container
- `.message-bubble` - Message style
- `.typing` - Typing animation

---

### 4. **DocumentCard Component**
**File:** `components/DocumentCard.jsx` + `DocumentCard.css`

**Purpose:** Reusable card for displaying documents in grids

**Key Features:**
- Dynamic file type icon/color
- Hover lift animation (translateY: -8px)
- Download button with callback
- Stats display (views, downloads)
- Responsive grid layout
- Click handler for card

**Props:**
```javascript
{
  document: {
    id: string,
    title: string,
    type: 'pdf' | 'word' | 'slide',
    thumbnail: string,
    views: number,
    downloads: number,
    author: string
  },
  onCardClick?: (doc) => void,
  onDownload?: (docId) => void
}
```

**Styling:**
- 24px radius, glass effect
- Hover: Shadow + border color change to blue
- Thumbnail: Color-coded by type
  - PDF: #ea580c (Orange)
  - Word: #2563eb (Blue)
  - Slide: #f97316 (Orange-lite)

**CSS Classes:**
- `.document-card` - Main card
- `.card-thumbnail` - Thumbnail area
- `.card-content` - Content section
- `.card-stats` - Stats display
- `.card-action` - Download button

---

## 📄 Pages

### 1. **Home Page (Dashboard)**
**File:** `pages/Home.jsx` + `Home.css`

**Purpose:** Landing page with featured documents and filters

**Key Features:**
- Filter section:
  - File type selector (PDF, Word, Slide)
  - Quick filters (Level, Subject)
  - Apply button
- Featured documents grid (6 cards)
- Document detail modal on click
- Download functionality
- Loading and empty states
- Redux integration

**Redux Integration:**
- Dispatch: `fetchDocuments`, `setFilters`
- State: `documents`, `isLoading`, `filters`, `documents`

**Components Used:**
- DocumentCard (grid)
- Detail modal (inline)

**Styling:**
- Padding: 40px
- Filter grid: 1fr 2fr (desktop) → 1fr (mobile)
- Document grid: auto-fill, minmax(300px, 1fr)
- Modal: Centered overlay with backdrop blur

**CSS Classes:**
- `.home-page` - Main container
- `.filter-section` - Filter area
- `.filter-card` - Individual filter
- `.filter-btn` - Filter button
- `.documents-grid` - Document grid
- `.modal-overlay` - Modal background
- `.document-detail` - Detail modal content

---

### 2. **Archive Page**
**File:** `pages/Archive.jsx` + `Archive.css`

**Purpose:** Manage downloaded and uploaded documents

**Key Features:**
- Tab switching:
  - "File đã tải về" (Downloaded)
  - "File đã đăng" (Uploaded)
- List view (not grid)
- Download/View buttons per file
- Delete functionality
- Stats display (downloads, views, rating for uploaded)
- Detail modal for uploaded files
- Empty states per tab

**Redux Integration:**
- Dispatch: `fetchDocuments`
- State: `documents`, `isLoading`

**Tabs:**
- Downloaded: Shows local downloads, allow re-download or delete
- Uploaded: Shows user's uploaded files with stats, allow delete

**Styling:**
- Tabs with active underline (blue)
- List items with hover effect
- File icon colored by type
- Delete button in red

**CSS Classes:**
- `.archive-page` - Main container
- `.archive-tabs` - Tab container
- `.tab-button` - Individual tab
- `.tab-button.active` - Active tab
- `.archive-list` - Document list
- `.archive-item` - List item
- `.item-actions` - Action buttons

---

### 3. **Upload Page**
**File:** `pages/Upload.jsx` + `Upload.css`

**Purpose:** Document upload interface with drag-and-drop

**Key Features:**
- Drag-and-drop file upload
- File type validation (PDF, Word, PPT, Images)
- 50MB max file size
- Metadata form:
  - Title (required)
  - Description (required)
  - Level (Lớp 10, 11, 12)
  - Subject (Toán, Lý, Hóa, etc.)
  - Category (Tài liệu, Bài tập, Đề thi, etc.)
- Upload progress indicator (%)
- Success/error status messages
- Info/tips section
- Form validation with error messages

**Features:**
- Drag-and-drop zone with visual feedback
- File selected card with delete option
- Only show metadata form after file selection
- Form validation before submit
- Progress animation (0-100%)
- Auto-reset after success

**Styling:**
- Centered container, max 700px
- Gradient background
- Drag zone: Dashed border, blue on active
- Progress bar: Gradient fill
- Status messages: Green (success) / Red (error)

**CSS Classes:**
- `.upload-page` - Main container
- `.drop-zone` - Drag-drop area
- `.drop-zone.active` - Active state
- `.file-selected` - Selected file card
- `.form-group` - Form field container
- `.form-input` - Text input
- `.form-textarea` - Text area
- `.form-select` - Select dropdown
- `.progress-bar` - Upload progress bar
- `.status-message` - Status display

---

## 🎨 CSS Design System

### Color Palette
```css
Primary:     #3b82f6 (blue-500)
Primary Hover: #2563eb (blue-600)
Background:  #f4f7fe (light blue)
Card:        #ffffff (white)
Text:        #1b254b (dark blue)
Text Light:  #9ca3af (gray)
Border:      #e2e8f0 (light gray)
Success:     #15803d (green)
Error:       #ef4444 (red)
Warning:     #f59e0b (amber)
```

### Typography
```css
Font Weight: 900 (headings), 600 (body), 400 (text)
Font Size:
  - h1: 36px
  - h2: 20px
  - Body: 14px
  - Small: 12px
  - Tiny: 10px
Letter Spacing: 0.05em (uppercase labels)
```

### Shadows
```css
Small:  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
Medium: box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
Large:  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
```

### Border Radius
```css
Small:  12px
Medium: 16px
Large:  20px
XLarge: 24px
Round:  50% (circles)
```

---

## 🔌 Redux Integration

### Slices Used
1. **authSlice** - User authentication
2. **documentSlice** - Document CRUD + filters
3. **notificationSlice** - Notifications
4. **uiSlice** - UI state (dropdowns, active page, search)
5. **chatSlice** - Chat window state

### Custom Hooks (in `hooks/index.js`)
```javascript
useAuth()           // Login, register, logout
useDocuments()      // Documents + filters
useNotifications()  // Notification mgmt
useUI()            // UI state access
useChat()          // Chat state access
```

---

## 📱 Responsive Design

### Breakpoints
```css
Desktop:  1024px+
Tablet:   768px - 1023px
Mobile:   480px - 767px
Small:    < 480px
```

### Component Adaptations
- **Navbar**: Hides search bar on mobile
- **Sidebar**: Converts to horizontal tabs on tablet/mobile
- **Chatbot**: Full screen on mobile
- **Home**: Grid columns reduce on smaller screens
- **Upload**: Single column on mobile
- **Archive**: List items stack vertically on mobile

---

## 🚀 Usage Examples

### Using DocumentCard
```jsx
import DocumentCard from '../components/DocumentCard';

<DocumentCard
  document={documentObject}
  onCardClick={(doc) => setSelectedDoc(doc)}
  onDownload={(docId) => downloadFile(docId)}
/>
```

### Using Navbar
```jsx
import Navbar from '../components/Navbar';

// Simply render - uses Redux internally
<Navbar />
```

### Using Custom Hooks
```jsx
import { useDocuments, useNotifications } from '../hooks';

const MyComponent = () => {
  const { documents, fetchDocuments, setFilters } = useDocuments();
  const { notifications, unreadCount } = useNotifications();
  
  // Use state and methods
};
```

---

## ⚙️ Configuration

### API Base URL
```javascript
// In services/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';
```

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:3001/api/v1
REACT_APP_JWT_TOKEN_KEY=authToken
```

---

## 📊 Component Dependencies

```
App.jsx
├── Navbar.jsx (Redux)
├── Sidebar.jsx (Redux)
├── Routes
│   ├── Home.jsx
│   │   └── DocumentCard.jsx
│   ├── Archive.jsx
│   │   └── DocumentCard.jsx
│   └── Upload.jsx
├── Chatbot.jsx (Redux, Global)
└── [Redux Store]
```

---

## ✅ Completion Status

| Component | Status | CSS | Redux | Features |
|-----------|--------|-----|-------|----------|
| Navbar | ✅ Complete | ✅ | ✅ | Search, Notifications, User Menu |
| Sidebar | ✅ Complete | ✅ | ✅ | Navigation, Hover Expand |
| Chatbot | ✅ Complete | ✅ | ✅ | Messages, Typing, Auto-scroll |
| DocumentCard | ✅ Complete | ✅ | - | Icons, Hover, Download |
| Home | ✅ Complete | ✅ | ✅ | Filters, Grid, Modal |
| Archive | ✅ Complete | ✅ | ✅ | Tabs, List, Delete |
| Upload | ✅ Complete | ✅ | ✅ | Drag-drop, Form, Progress |

---

## 🔄 Next Steps

1. **Backend Implementation**
   - Set up Node.js/Express server
   - Create MongoDB models
   - Implement all 30+ API endpoints
   - Add file upload handling

2. **Integration Testing**
   - Frontend ↔ Backend API calls
   - Error handling and edge cases
   - Authentication flow
   - File upload/download

3. **Additional Features**
   - Dark mode toggle
   - Advanced search with facets
   - Web Socket real-time notifications
   - User follow/unfollow
   - Comment system
   - Rating system

4. **Optimization**
   - Code splitting and lazy loading
   - Image optimization
   - Performance monitoring
   - SEO optimization

5. **Deployment**
   - Docker containerization
   - CI/CD pipeline (GitHub Actions)
   - Environment configuration
   - Database migrations

---

## 📞 Support

For component-specific issues or questions, refer to:
- Component JSDoc comments
- CSS class naming conventions (BEM-style)
- Redux slice documentation
- API service documentation

---

**Last Updated:** 2024
**Version:** 1.0.0 (Initial Release)
