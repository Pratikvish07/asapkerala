# ASAP Kerala Website Redesign Plan

## Objective
Redesign the frontend to match the official ASAP Kerala website theme (https://asapkerala.gov.in/) with institutional government styling, green/gold color palette, and real content sections.

---

## Information Gathered

### Current State
- **Framework**: React 19 + Vite + Tailwind CSS v3 + React Router v7
- **Current Colors**: Blue (`#00B4D8`) + Orange (`#FF6900`) — SaaS-style
- **Pages**: Home, Login, Register, PublicInfo, PortalSelect, TBB Dashboard, Student Dashboard
- **Nav**: Already mirrors ASAP Kerala's dropdown structure from `siteData.ts`
- **Logos**: Kerala Government + ASAP logos already linked

### ASAP Kerala Website Theme Analysis
- **Primary**: Deep institutional green (`#165C3F` / `#1B5E3B`) — Kerala Government identity
- **Secondary/Gold**: Amber/gold (`#C8A456` / `#D4A017`) for prestige accents
- **Accent CTAs**: Warm orange (`#E65100`) for action buttons
- **Background**: White with subtle light gray (`#F8F9FA`) sections
- **Header**: Top green announcement bar + dual-logo header + mega dropdown nav
- **Sections**: Hero banner, stats counters, featured courses, news ticker, events, gallery, partners, testimonials, multi-column footer
- **Typography**: Clean, institutional, accessible

---

## Plan: File-Level Changes

### 1. Theme Foundation (Colors & Styles)
**Files**: `tailwind.config.ts`, `variables.css`, `index.css`
- Replace blue primary with ASAP Kerala green (`#165C3F`)
- Add gold secondary (`#C8A456`)
- Update accent to warm orange (`#E65100`)
- Update surface, borders, shadows to match institutional aesthetic
- Update `.btn-primary`, `.card-premium`, `.input-field` classes

### 2. Home Page — Complete Redesign
**File**: `pages/Home.tsx`
- **Top Bar**: Green announcement ticker with scrolling updates
- **Header**: Refined sticky header with Kerala Govt + ASAP logos, improved mega-dropdown nav
- **Hero Section**: Institutional banner with gradient overlay, mission statement, dual CTAs
- **Stats Counter**: 4 animated stat cards (Students trained, Courses, Skill Parks, Sectors)
- **About Strip**: Brief institutional statement with "Learn more" link
- **Featured Courses**: Grid of course cards with green badges, gold accents
- **News & Updates**: Horizontal news ticker + featured news cards
- **Upcoming Events**: Event cards with dates and registration status
- **Testimonials**: Student/employer testimonial cards
- **Partners/Associations**: Logo strip of training bodies and government partners
- **Footer**: Comprehensive multi-column footer (About, Quick Links, Courses, Contact, Social)

### 3. Auth Pages Theme Update
**Files**: `pages/Login.tsx`, `pages/Register.tsx`
- Update gradient backgrounds to green-tinted
- Replace blue accents with green
- Update demo credential cards styling
- Maintain existing form logic

### 4. Portal & Info Pages
**Files**: `pages/PortalSelect.tsx`, `pages/PublicInfoPage.tsx`
- Update color references from blue to green
- Update card borders and accent colors

### 5. Dashboard Theme Update
**File**: `components/DashboardShell.tsx`
- Update sidebar active state from blue to green
- Update header accent colors
- Maintain existing layout structure

### 6. Components Update
**Files**: `components/ui.tsx`, `components/Charts.tsx`
- Update stat cards, section headers to green theme
- Update chart colors from blue/orange to green/gold/orange

### 7. Data Expansion
**File**: `data/enhancedMockData.ts` (or new data file)
- Add news items array
- Add testimonials array
- Add events array
- Add partner logos array

---

## Dependent Files
- `App.tsx` — No structural changes needed (routes remain same)
- All student/tbb pages inherit theme via Tailwind classes — will update automatically once config changes

## Follow-up Steps
1. Run `npm run dev` to verify visual output
2. Test navigation dropdowns and responsive behavior
3. Verify all auth flows (login, register, portal select)
4. Check dashboard pages render correctly with new green theme

---

**Approve this plan to proceed with implementation.**

