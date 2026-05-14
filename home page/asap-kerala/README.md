# ASAP Kerala - Landing Page

A professional, modern landing page for ASAP Kerala skill development and employment platform built with React, TypeScript, and CSS.

## 🚀 Features

- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile devices
- **Professional Header**: Includes Tamil Nadu logo, search bar, and authentication buttons
- **Navigation Bar**: 13-item navigation menu with smooth hover effects
- **Banner Sections**: Six different user category banners (Students, Undergraduates, Professionals, etc.)
- **Course Cards**: Showcase offerings including professional courses, certificates, job opportunities, and internships
- **Statistics Section**: Display key metrics and achievements
- **Call-to-Action Section**: Encourage user engagement
- **Footer**: Comprehensive footer with multiple sections and links
- **Modern Styling**: Professional color scheme with smooth animations and transitions

## 📋 Project Structure

```
asap-kerala/
├── src/
│   ├── pages/
│   │   └── Home.tsx          # Main home page component
│   ├── styles/
│   │   └── Home.css          # Comprehensive styling
│   ├── App.tsx               # Main app component
│   ├── App.css               # Global styles
│   └── main.tsx              # React entry point
├── index.html                # HTML entry point
├── package.json              # Project dependencies
├── tsconfig.json             # TypeScript configuration
├── tsconfig.node.json        # TypeScript Node configuration
├── vite.config.ts            # Vite configuration
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```bash
   cd asap-kerala
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

## 🚀 Running the Project

### Development Mode
Start the development server with hot reload:
```bash
npm run dev
```
The application will open at `http://localhost:3000`

### Production Build
Build the project for production:
```bash
npm run build
```

### Preview Production Build
Preview the production build:
```bash
npm run preview
```

## 🎨 Customization

### Colors
Edit the CSS variables in [src/styles/Home.css](src/styles/Home.css) under the `:root` section:
```css
:root {
  --primary-color: #003399;
  --primary-dark: #002266;
  --secondary-color: #ff6b35;
  /* ... more colors */
}
```

### Content
Update the following in [src/pages/Home.tsx](src/pages/Home.tsx):
- Menu items in `menuItems` array
- Banner categories in `bannerCategories` array
- Course cards in `courseCards` array
- Footer links in `footerLinks` object

### Images
Replace placeholder images:
- Update Tamil Nadu logo in header
- Add banner images for each category
- Update footer badges/logos

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## ✨ Key Sections

### 1. Header
- Tamil Nadu logo placeholder
- Search bar for courses/skills
- Login and Register buttons
- Mobile-responsive menu toggle

### 2. Navigation Bar
- 13 navigation items
- Horizontal scrollable on mobile
- Hover effects with accent color

### 3. Banner Categories
- 6 user categories with icons
- Responsive grid layout
- Hover animations

### 4. Courses Section
- 4 offering cards
- Icon-based design
- Count display

### 5. Statistics Section
- Key metrics showcase
- Gradient background
- Responsive grid

### 6. Call-to-Action
- Primary and secondary buttons
- Responsive button layout

### 7. Footer
- 4 main sections
- Multiple links per section
- Company badges

## 🔧 Technologies Used

- **React 18.2**: UI library
- **TypeScript 5.0**: Type-safe JavaScript
- **Vite 4.3**: Build tool and dev server
- **CSS3**: Modern styling with flexbox and grid
- **ES6+**: Modern JavaScript features

## 📝 License

© 2026 ASAP Kerala. All rights reserved.

## 👨‍💻 Development Notes

### Adding New Content
1. Update data arrays in [Home.tsx](src/pages/Home.tsx)
2. Modify CSS in [Home.css](src/styles/Home.css) as needed
3. Test responsiveness on different screen sizes

### Best Practices
- Use semantic HTML
- Follow BEM naming for CSS classes
- Maintain mobile-first responsive design
- Use CSS variables for consistent theming
- Add proper hover and focus states for accessibility

### Future Enhancements
- Add image carousel for banners
- Implement search functionality
- Add course filtering and sorting
- Integrate with backend API
- Add authentication flow
- Implement dark mode toggle
