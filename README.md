# ITVerse Academy

> **Learn IT From Zero** — A premium, dark-mode educational website for aspiring IT professionals.

ITVerse Academy is a modern, fully responsive educational platform built with pure HTML, CSS, and JavaScript. It features a cyber-tech aesthetic with neon blue accents, glassmorphism cards, and smooth animations — designed to inspire and educate the next generation of networking, Linux, cybersecurity, and programming professionals.

---

## Features

- **6 Pages**: Home, Courses, Roadmaps, Blog, Resources, Contact
- **Dark Cyber-Tech Theme**: Black (#0B0B0B) background, neon blue (#00BFFF) accents
- **Glassmorphism Cards**: Frosted glass UI with backdrop blur and neon glow
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Animations**: Typing effect, floating particles, scroll reveals, hover glows
- **Sticky Navbar**: Smart scroll-based styling + mobile hamburger menu
- **Animated Hero**: Glowing background, floating chips, live stats counters
- **FAQ Accordion**: Smooth expand/collapse interactions
- **Contact Form**: Client-side validation with real-time error feedback
- **Back to Top**: Floating button with smooth scroll
- **Newsletter Subscribe**: Inline forms in footer and blog
- **Professional Typography**: Orbitron (headings) + Inter (body) from Google Fonts
- **Custom SVG Icons & Illustrations**: Course icons, social media, blog images

---

## Pages Overview

### 1. Home (`index.html`)
- Hero with animated glow background and typing subtitle
- About section with live code window mockup
- Popular courses preview (4 cards)
- Learning roadmap mini-timeline
- Latest articles (3 cards)
- Student testimonials with star ratings
- FAQ accordion
- CTA banner
- Footer with newsletter

### 2. Courses (`courses.html`)
- 4 detailed course cards: Networking, Linux, Cybersecurity, Programming
- Each card includes icon, description, topics, difficulty, duration, and price

### 3. Roadmaps (`roadmaps.html`)
- Vertical glowing timeline with 5 steps
- Each step: Computer Basics → Networking → Linux → Programming → Cybersecurity
- Detailed bullet points per step

### 4. Blog (`blog.html`)
- 6 article cards with SVG illustrations
- Category tags, read time, and "Read More" links
- Newsletter subscribe section

### 5. Resources (`resources.html`)
- PDF guides (4 cards)
- Cheat sheets (4 cards)
- Tools, labs, websites, and CTF challenges (4 cards)
- Download/access buttons per resource

### 6. Contact (`contact.html`)
- Contact info cards: email, location, phone
- Social media icon links (GitHub, Twitter, LinkedIn, YouTube, Discord)
- Glassmorphism contact form with full validation
- Success message on submission

---

## Design System

| Element | Value |
|---------|-------|
| Background | `#0B0B0B` |
| Neon Accent | `#00BFFF` |
| Text | `#FFFFFF` |
| Card BG | `rgba(255,255,255,0.03)` |
| Glass Border | `rgba(0,191,255,0.18)` |
| Font (Headings) | Orbitron |
| Font (Body) | Inter |
| Border Radius | 12px – 18px |
| Transitions | `0.3s cubic-bezier` |
| Glow Effect | `0 0 30px rgba(0,191,255,0.35)` |

---

## Project Structure

```
itverse-academy/
├── index.html              # Home page
├── courses.html            # Courses page
├── roadmaps.html           # Roadmap timeline page
├── blog.html               # Blog articles page
├── resources.html          # Downloadable resources page
├── contact.html            # Contact form page
├── style.css               # Global stylesheet
├── script.js               # JavaScript interactions
├── README.md               # Project documentation
├── assets/
│   ├── icons/              # SVG icons (15 files)
│   │   ├── networking.svg
│   │   ├── linux.svg
│   │   ├── cybersecurity.svg
│   │   ├── programming.svg
│   │   ├── github.svg
│   │   ├── twitter.svg
│   │   ├── linkedin.svg
│   │   ├── youtube.svg
│   │   ├── discord.svg
│   │   ├── terminal.svg
│   │   ├── roadmap.svg
│   │   ├── blog.svg
│   │   ├── resources.svg
│   │   └── contact.svg
│   └── images/             # SVG illustrations (7 files)
│       ├── hero-illustration.svg
│       ├── blog-1.svg
│       ├── blog-2.svg
│       ├── blog-3.svg
│       ├── blog-4.svg
│       ├── blog-5.svg
│       └── blog-6.svg
└── TODO.md                 # Build tracking
```

---

## How to Run

Simply open `index.html` in any modern web browser:

```bash
open index.html         # macOS
start index.html        # Windows
xdg-open index.html     # Linux
```

No build tools, frameworks, or server required. Pure front-end.

---

## Browser Support

- Google Chrome (latest)
- Mozilla Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

---

## Credits

- **Design & Development**: ITVerse Academy Team
- **Fonts**: Google Fonts (Orbitron, Inter)
- **Icons**: Custom SVGs
- **Inspiration**: Cisco, Microsoft Learn, TryHackMe — reimagined with a unique cyber identity.

---

## License

© 2026 ITVerse Academy. All rights reserved.

