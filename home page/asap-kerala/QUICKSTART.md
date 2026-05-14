# 🚀 Quick Start Guide - ASAP Kerala

## Installation & Running the Project (3 Simple Steps)

### Step 1️⃣: Open Command Prompt/PowerShell
Navigate to the project folder:
```bash
cd "c:\Users\91833\Desktop\Website\Landing Page\asap-kerala"
```

### Step 2️⃣: Install Dependencies
```bash
npm install
```
*This will download all required packages (takes 2-3 minutes on first run)*

### Step 3️⃣: Start Development Server
```bash
npm run dev
```
*The website will automatically open in your default browser at `http://localhost:3000`*

---

## 🎨 Project Features

✅ **Header Section**
- Logo placeholder (TN) - ready for your logo
- Search bar for courses/skills
- Login & Register buttons
- Mobile-responsive menu

✅ **Navigation Bar**
- 13 professional menu items
- Smooth hover effects
- Mobile dropdown support

✅ **Banner Categories**
- 6 user type banners (Students, Professionals, Retired, etc.)
- Interactive cards with hover effects
- Icons ready for image replacement

✅ **Course Offerings**
- 4 professional cards (Courses, Certificates, Jobs, Internships)
- Count display for each offering
- Responsive grid layout

✅ **Statistics & CTA**
- Key metrics display
- Call-to-action buttons
- Professional styling

✅ **Footer**
- Multiple sections with links
- Company badges area
- Copyright information

✅ **Responsive Design**
- Works on desktop, tablet, and mobile
- Mobile menu toggle
- Optimized for all screen sizes

---

## 📂 Project Structure

```
asap-kerala/
├── src/
│   ├── pages/
│   │   └── Home.tsx          ← Main component
│   ├── styles/
│   │   └── Home.css          ← All styling (1000+ lines)
│   ├── App.tsx               ← App wrapper
│   └── main.tsx              ← React entry
├── index.html                ← HTML template
├── package.json              ← Dependencies
├── vite.config.ts            ← Build config
├── README.md                 ← Full docs
├── SETUP.md                  ← Setup guide
├── FEATURES.md               ← Feature list
└── QUICKSTART.md             ← This file
```

---

## 🛠️ Available Commands

```bash
npm run dev          # Start development server (hot reload)
npm run build        # Build for production
npm run preview      # Preview production build
npm install          # Install dependencies
```

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `src/styles/Home.css` - Look for the `:root` section at the top:
```css
:root {
  --primary-color: #003399;    /* Change to your color */
  --secondary-color: #ff6b35;  /* Change accent color */
}
```

### Update Menu Items
Edit `src/pages/Home.tsx` - Find `menuItems` array and update items

### Update Course Cards
Edit `src/pages/Home.tsx` - Find `courseCards` array and update data

### Replace Logo
Replace the "TN" placeholder with your actual logo image in `Home.tsx`

---

## 📱 Responsive Breakpoints

- **Desktop**: Full experience
- **Tablet** (≤1024px): Menu items wrap, smaller fonts
- **Mobile** (≤768px): Hamburger menu, vertical layout
- **Small Mobile** (≤480px): Optimized for small screens

---

## ✨ Key Technologies

- **React 18.2** - UI Framework
- **TypeScript 5.0** - Type Safety
- **Vite 4.3** - Build Tool (Fast!)
- **CSS3** - Modern Styling

---

## 🔗 Browser Support

- ✅ Chrome (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Edge (Latest)
- ✅ Mobile browsers

---

## 📝 Next Steps

1. ✅ Install: `npm install`
2. ✅ Run: `npm run dev`
3. 🎨 Replace logo when ready
4. 🎨 Add banner images
5. 📝 Update text content
6. 🔗 Add actual links
7. 🚀 Deploy to hosting

---

## 🚀 Deployment

Ready to go live?

1. Build: `npm run build`
2. Upload the `dist/` folder to:
   - Vercel
   - Netlify
   - AWS S3
   - GitHub Pages
   - Any hosting service

---

## ❓ Troubleshooting

**Port 3000 already in use?**
```bash
npm run dev -- --port 3001
```

**Module not found?**
```bash
npm install
npm run dev
```

**CSS not loading?**
Clear browser cache (Ctrl+Shift+Delete) and refresh

---

## 📞 File References

| File | Purpose |
|------|---------|
| `Home.tsx` | Main React component |
| `Home.css` | All styling |
| `App.tsx` | App wrapper |
| `vite.config.ts` | Build configuration |
| `package.json` | Dependencies & scripts |

---

## 🎯 What You Have

✨ **A complete, professional, modern landing page that includes:**

- Professional header with search and auth buttons
- 13-item navigation bar
- 6 user category banners with hover effects
- 4 offering cards with counts
- Statistics section
- Call-to-action section
- Multi-section footer
- Fully responsive design
- Smooth animations
- Professional color scheme
- Mobile menu support
- Production-ready code
- Full documentation

---

## 🎉 You're All Set!

Run `npm install` and `npm run dev` to see your site live!

Questions? Check:
- README.md (full documentation)
- SETUP.md (detailed setup guide)
- FEATURES.md (complete feature list)

**Happy coding! 🚀**

---

Created: May 8, 2026
Status: ✅ Ready to Use
