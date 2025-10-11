# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Sokoni BEP** (Black Entrepreneurship Program) is a static website deployed to Firebase Hosting. This is a proof-of-concept web platform designed to support and promote black entrepreneurs through funding, mentorship, and marketplace opportunities.

**Technology Stack:**
- Vanilla HTML, CSS, and JavaScript (no build process)
- Firebase Hosting for deployment
- Firebase Firestore for newsletter form submissions
- Firebase App Check with ReCaptcha v3 for security
- External libraries: Fancybox UI, on-screen animations

**Deployment Information:**
- Firebase Project: `sokoni-bep`
- Production URL: https://sokoni-bep.web.app
- Custom Domain: https://sokoni-bep.com

## Firebase Commands

**Login and Deploy:**
```bash
firebase login
firebase deploy
firebase logout
```

**Preview Channel Deployment:**
```bash
firebase hosting:channel:deploy sokoni-bep-beta
```

## Architecture

### Directory Structure

```
public/
├── index.html              # Homepage (masthead, features, testimonials)
├── about.html              # About page
├── bep.html                # Services/registration page
├── marketplace.html        # E-commerce marketplace
├── business-listing.html   # Business directory
├── news-and-events.html    # News and events listing
├── 404.html                # Error page
├── css/
│   ├── main-sections/      # Homepage section styles (BEP cards, testimonials, etc.)
│   ├── pages/              # Page-specific styles + mkt-place subdirectory
│   ├── footer-section/     # Footer, social icons, contact form
│   └── fancybox/           # Local Fancybox CSS files
├── js/
│   ├── firebase.js         # Firebase SDK initialization & form handling
│   ├── overlay-menu.js     # Fullscreen navigation menu
│   ├── stripe-carousel.js  # Testimonials carousel
│   ├── main.js             # On-screen animations & 3D carousel
│   ├── fancybox-*.js       # Fancybox implementations
│   ├── on-screen.umd.min.js  # Scroll animation library
│   └── slickscroll.min.js  # Smooth scrolling
├── images/
│   ├── bg-images/          # Background images and patterns
│   ├── photos-1/           # Business owner photos
│   ├── social-icons/       # Social media icon SVGs
│   └── [page-specific]/    # Organized by feature
└── fonts/
```

### Page Architecture

All pages follow a similar structure:
1. **Masthead section** - Header with logo, social buttons, and hero content
2. **Main navigation** - Fullscreen overlay menu (hamburger icon)
3. **Page-specific content sections**
4. **Footer** - Sponsors, quick links, newsletter form, social icons

### CSS Organization

CSS is modular and organized by concern:
- **Base styles**: `normalize.css`, `base-styles.css`, `typography.css`
- **Animations**: `animation-keyframes.css`, `oncreen-animations.css`
- **Components**: `overlay-menu.css`, `slide-show.css`, `scroll-down-arrow.css`
- **Sections**: Files in `css/main-sections/` for homepage features
- **Pages**: Files in `css/pages/` for individual page layouts

### Firebase Integration

**Firebase Configuration** (public/js/firebase.js:25-32):
- Project: `sokoni-bep`
- Uses Firestore for storing newsletter submissions
- App Check enabled with ReCaptcha v3 for security

**Form Validation:**
- Newsletter form in footer submits to Firestore collection `contact-form`
- Client-side validation for names (3-25 chars, alphabetic only) and email
- Server timestamp automatically added to submissions

### Routing

Firebase hosting configured with SPA-style fallback, but the site actually uses traditional multi-page navigation:
- Navigation is handled via direct HTML anchor links (`<a href="page.html">`)
- Each page is a complete HTML document with its own CSS/JS imports
- No client-side routing library
- The rewrite rule in `firebase.json` provides fallback to `index.html` for unmatched routes

### Registration and Forms

**BEP Registration:** External Google Form (see public/bep.html:131-132)
- Main registration form hosted on Google Forms
- Link opens in new tab/window

**Newsletter Subscription:** Firebase Firestore (see public/js/firebase.js)
- Footer newsletter form on every page
- Submits to Firestore collection: `contact-form`
- Fields: firstname, lastname, email, timestamp
- Client-side validation with regex patterns
- Success/error messages displayed inline

## Common Patterns

### Navigation Menu
The fullscreen overlay menu appears on all pages. JavaScript in `overlay-menu.js` handles:
- Hamburger icon animation (3-line menu icon)
- Toggles `nav-active` class on `<body>` element
- Closes menu when menu item clicked
- Pure vanilla JavaScript - no jQuery dependency

### Page Transitions
Animated "swoosh" transitions between pages using `.page-overlay` div (see `css/pages/page-transition.css`).

### On-Screen Animations
Elements with `.in-view` class trigger animations when scrolled into viewport:
- Uses OnScreen.js library (public/js/on-screen.umd.min.js)
- Adds/removes `ready-to-animate` class on enter/leave
- Configure tolerance (50px) and debounce (100ms) in `main.js`
- Applied to feature cards, titles, and content sections

### Carousels
- **3D Carousel** (homepage): CSS-only 3D rotating carousel for marketplace categories
  - Pauses on hover via JavaScript in `main.js`
  - CSS transforms handle rotation animation
- **Testimonials Carousel**: Custom stripe carousel with synchronized image/text slides
  - JavaScript in `stripe-carousel.js`
  - Click navigation tabs to switch slides
  - Image/text panels sync via `data-for` attributes

### Vanilla JavaScript Patterns
All JavaScript is vanilla ES6+ (no frameworks):
- Event delegation with `addEventListener`
- DOM manipulation with `querySelector` / `querySelectorAll`
- ES6 modules for Firebase SDK imports (from CDN)
- IIFE (Immediately Invoked Function Expressions) for encapsulation
- Arrow functions and const/let (modern syntax)

## External Dependencies

Loaded from CDNs:
- **Fancybox UI 4.0** - Image lightboxes and galleries
- **Panzoom** - Image zoom functionality
- **Firebase JS SDK 9.7.0** - Modular imports for app, firestore, and app-check
- **Twitter widgets** - Social sharing buttons

## Development Workflow

### Local Development
- **No build process**: Edit HTML/CSS/JS files directly in the `public/` directory
- **Testing locally**:
  - `firebase serve` - Serves the public directory on localhost:5000
  - `firebase emulators:start` - Runs local Firebase emulators
  - Or use any static file server (Python's `http.server`, VS Code Live Server, etc.)
- **Live reload**: Not built-in; use browser extensions or a dev server with hot reload

### Making Changes
- **HTML**: Edit files directly in `public/*.html`
- **CSS**: Modify files in `public/css/` subdirectories
- **JavaScript**: Edit files in `public/js/`
- **No transpilation**: Code runs directly in browser (ES6+ required)
- **No bundling**: All files loaded via `<script>` and `<link>` tags

### Testing
- **Manual testing**: Open pages in browser and test interactions
- **Firebase SDK**: Requires Firebase project connection for form submissions to work
- **Cross-browser**: Test in modern browsers (Chrome, Firefox, Safari, Edge)
- **Responsive**: Test at multiple viewport sizes (mobile, tablet, desktop)

### Key Constraints
- **Firebase SDK**: Uses ES6 module imports from CDN (not npm packages)
- **Form handling**: Newsletter form requires Firestore connection; BEP registration redirects to Google Forms
- **No package.json**: No npm dependencies or scripts
- **Static only**: No server-side rendering or backend logic
- **Image paths**: Most images referenced in CSS (not `<img>` tags)

## Firebase Project Configuration

**.firebaserc:**
```json
{
  "projects": {
    "default": "sokoni-bep"
  }
}
```

**firebase.json:**
- Public directory: `public/`
- Ignores: `firebase.json`, hidden files, `node_modules/`
- Rewrites all routes to `/index.html` (fallback for SPA-style routing)
