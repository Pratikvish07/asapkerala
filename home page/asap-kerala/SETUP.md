# ASAP Kerala - Setup & Configuration Guide

## ✅ Project Created Successfully!

Your professional ASAP Kerala landing page has been created with React, TypeScript, and modern CSS.

## 📁 Project Location
```
c:\Users\91833\Desktop\Website\Landing Page\asap-kerala\
```

## 🚀 Quick Start

### Step 1: Open Terminal
Navigate to the project folder:
```bash
cd "c:\Users\91833\Desktop\Website\Landing Page\asap-kerala"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Run Development Server
```bash
npm run dev
```

The site will automatically open at `http://localhost:3000`

## 📂 Project Structure Overview

```
asap-kerala/
├── src/
│   ├── pages/
│   │   └── Home.tsx              # Main React component with all sections
│   ├── styles/
│   │   └── Home.css              # Professional CSS styling
│   ├── App.tsx                   # App wrapper component
│   ├── App.css                   # Global styles
│   └── main.tsx                  # React entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies & scripts
├── tsconfig.json                 # TypeScript config
├── vite.config.ts                # Vite build config
├── README.md                     # Full documentation
└── SETUP.md                      # This file
```

## 🎨 Design Features

### Header Section
✅ Tamil Nadu Logo (placeholder - customize with your logo)
✅ Search Bar for courses/skills
✅ Login & Register buttons
✅ Responsive mobile menu

### Navigation Bar
✅ 13 menu items as specified:
- About Us
- Our Networks
- Our Courses
- Employment Services
- Tenders
- Circular and Publications
- Media and Gallery
- Our Industry Partners
- Our Patrons
- ASAP Courses
- Affiliate Courses
- Upcoming Events
- Vibes Marketplaces

### Banner Section
✅ 6 User Categories with emojis as placeholders:
- Students 👨‍🎓
- Undergraduates 👩‍🎓
- Passed Out Professionals 👨‍💼
- Professionals 👩‍💼
- Retired 👴
- Housewife 👩‍🏫

### Course/Offering Cards
✅ Professional Courses (500+)
✅ Skill Certificates (1000+)
✅ Job Opportunities (5000+)
✅ Internships (2000+)

### Additional Sections
✅ Statistics section with key metrics
✅ Call-to-Action section
✅ Professional footer with multiple link sections

## 🎯 Customization Guide

### 1. Replace Logo & Images

**In Home.tsx, replace:**
```tsx
<div className="logo-placeholder">TN</div>
```
With an actual image:
```tsx
<img src="/path/to/logo.png" alt="Tamil Nadu Logo" className="logo-img" />
```

**For banner category images, update the banner card rendering to include images when ready.**

### 2. Update Colors

Edit `src/styles/Home.css` - CSS variables section:
```css
:root {
  --primary-color: #003399;    /* Change main color */
  --secondary-color: #ff6b35;  /* Change accent color */
  /* ... more variables */
}
```

### 3. Edit Navigation Items

In `src/pages/Home.tsx`, modify the `menuItems` array:
```tsx
const menuItems = [
  'Your Item 1',
  'Your Item 2',
  // ... etc
]
```

### 4. Add Course Categories

Update the `courseCards` array in `Home.tsx`:
```tsx
const courseCards = [
  {
    id: 1,
    title: 'Your Course',
    description: 'Your description',
    count: '100+',
    icon: '📚'
  },
  // ... more cards
]
```

## 📱 Responsive Design

The site is fully responsive with breakpoints at:
- **1024px**: Desktop to tablet
- **768px**: Tablet to mobile
- **480px**: Mobile optimizations

All sections adapt seamlessly to different screen sizes.

## 🔧 Available Commands

```bash
# Development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Install dependencies (run first)
npm install
```

## 📝 File Descriptions

### Home.tsx
- Main React component
- Contains all sections: header, navigation, banners, courses, stats, CTA, footer
- Responsive layout with state management for mobile menu
- 13 navigation items
- 6 banner categories
- 4 course offering cards

### Home.css
- 1000+ lines of professional CSS
- Custom color palette with CSS variables
- Responsive grid layouts using CSS Grid
- Flexbox for component alignment
- Smooth animations and transitions
- Mobile-first approach
- Accessible button states and hover effects

### App.tsx & App.css
- App wrapper component
- Global styles for the entire application

## 🎨 Color Palette

```
Primary Color: #003399 (Deep Blue)
Primary Dark: #002266 (Darker Blue)
Primary Light: #4d7fff (Light Blue)
Secondary: #ff6b35 (Orange)
Accent: #00cc88 (Green)
Text Dark: #1a1a1a
Text Light: #666666
```

## 🚀 Production Deployment

To deploy:

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service:
   - Vercel
   - Netlify
   - AWS S3
   - GitHub Pages
   - Any static hosting

## 📞 Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Run dev server: `npm run dev`
3. 🎨 Replace logo images when ready
4. 🎨 Update color scheme if needed
5. 📝 Customize course cards and categories
6. 🔗 Add actual links in footer
7. 🚀 Build and deploy

## ⚠️ Important Notes

- All emoji placeholders should be replaced with actual images when available
- The logo placeholder "TN" can be replaced with a proper image or SVG
- Search bar is a UI placeholder - connect to backend search functionality later
- Login/Register buttons are UI only - connect to authentication later
- All navigation items are links ready to be connected to actual pages

## 📚 Additional Resources

- React Documentation: https://react.dev
- TypeScript Handbook: https://www.typescriptlang.org/docs/
- Vite Guide: https://vitejs.dev/guide/
- CSS Grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout

---

**Project Created**: May 8, 2026
**Tech Stack**: React 18.2 + TypeScript 5.0 + Vite 4.3 + CSS3
**Status**: ✅ Ready for Development & Customization
