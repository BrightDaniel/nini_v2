# Olawale Niniola — Personal Portfolio Website

> A high-performance, fully accessible personal portfolio built for a Senior Software Engineer and Systems Reliability Lead. Designed to convert — not just impress.

---

## Overview

This project is a **production-grade, single-page portfolio website** built entirely with vanilla HTML, CSS, and JavaScript — no frameworks, no build tools, no dependencies beyond two lightweight third-party integrations. It was commissioned to position a senior engineering professional for enterprise-level roles and consulting engagements, with a design language that communicates reliability, depth, and technical credibility at first glance.

The challenge was to translate 11+ years of backend engineering experience into a visual and interactive narrative that speaks to both technical hiring managers and non-technical stakeholders — without sacrificing performance or accessibility.



---

## Live Features

### UX & Interaction
- **Terminal-style preloader** — A boot sequence animation that sets the professional tone before the page reveals, with full `prefers-reduced-motion` support
- **Custom gold cursor** — A two-layer cursor (dot + lagging ring) with hover state expansion, built with `requestAnimationFrame` for silky 60fps tracking
- **Parallax star field** — A canvas-rendered twinkling star background in the hero section, with randomised twinkle speed and opacity per star
- **Animated particle network** — A second canvas layer rendering interconnected floating nodes, creating depth behind the hero content
- **Floating ambient orbs** — CSS keyframe-animated radial gradient orbs that breathe in the background, adding atmosphere without distraction

### Sections & Components
- **Hero** — Full-viewport with layered canvas backgrounds, staggered word-by-word text entrance, and dual CTA buttons
- **Stats bar** — Five animated counters that count up on scroll intersection, each reflecting a real, verifiable metric from the client's career
- **About** — Responsive two-column layout with a photo card that uses `object-fit: cover` and `object-position: center top` to always frame the subject correctly regardless of image dimensions
- **Core Competencies** — 8-card expertise grid with gold underline hover animations
- **Career Timeline** — Chronological timeline with a scroll-driven fill line that grows as you read through the experience, and intersection-triggered slide-in animations per entry
- **Technical Mastery** — An interactive **constellation canvas** — 12 skill nodes connected by animated lines with travelling pulse dots, glowing on hover, with accessible fallback grid for reduced-motion users
- **Industries Served (Sectors)** — Grid of 6 sectors grounded in real project history, plus a CSS marquee slider with fade edges and pause-on-hover
- **Featured Projects** — 3D perspective tilt cards on hover, with gold shimmer top border on entry
- **Engineering Philosophy** — Full-bleed quote section with oversized decorative background character
- **Testimonials** — Auto-scrolling horizontal track with five client testimonials
- **Contact** — Two-column layout with real contact links (mailto, tel, LinkedIn) and a fully functional email form

### Contact Form — Full Stack in Vanilla JS
- **Client-side validation** with per-field inline error messages, red glow state, and auto-focus to first invalid field
- **Real email delivery** via [EmailJS](https://www.emailjs.com) — no backend, no server, no CORS issues
- **Sending state** — button disables and shows a sweep animation while the request is in-flight
- **Flash success overlay** — full-screen backdrop blur, SVG checkmark that draws itself via stroke-dashoffset animation, gold particle burst, personalised message using the sender's first name, Escape key and backdrop-click to close, full focus management
- **Error toast** — bottom-right slide-up notification with fallback direct email prompt if delivery fails

### Accessibility (WCAG 2.1 AA)
- Semantic HTML throughout (`<section>`, `<nav>`, `<footer>`, `<form>`, `<label>`, `<main>`)
- All form inputs have associated `<label>` elements with `for`/`id` pairing
- `aria-required`, `aria-invalid`, `aria-live`, `aria-label`, `role="alert"` applied correctly
- Flash overlay uses `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`
- Preloader has `aria-hidden="true"` so screen readers skip to page content directly
- Decorative canvases marked `aria-hidden="true"`; constellation canvas has descriptive `aria-label` with a visually-hidden accessible fallback list
- Industries marquee is `aria-hidden` with a hidden `<ul>` for screen readers
- `prefers-reduced-motion` media query disables all animations, skips the preloader, and shows the static fallback grid for the constellation
- Focus is programmatically managed after preloader exit and flash overlay open/close
- Custom cursor hidden on touch devices (no `cursor: none` interference)
- Keyboard navigation fully preserved — no focus traps outside the intentional dialog

### Responsive Design
- Fluid typography with `clamp()` across all headings
- Grid layouts reflow gracefully from 4-column → 2-column → 1-column
- Nav collapses to a full-screen mobile overlay menu with animated hamburger icon
- Hero CTAs stack vertically on small screens
- Constellation canvas height adjusts per breakpoint

---

## Technical Stack

| Concern | Solution |
|---|---|
| Language | Vanilla HTML5 / CSS3 / ES2020+ JavaScript |
| Fonts | Google Fonts — Cormorant Garamond (display) + Inter (body) |
| Animation | CSS keyframes + Canvas API + `requestAnimationFrame` |
| Email delivery | EmailJS Browser SDK v4 |
| Favicon | Native `<link rel="icon">` + Apple Touch Icon |
| Build tools | None — zero build step, zero dependencies |
| Bundle size | < 80KB HTML (excluding images) |

---

## Project Structure

```
niniola-portfolio/
├── index.html                  # Entire site — single self-contained file
├── assets/
│   └── images/
│       └── nini.jpg            # Profile photo (used in About + favicon)
└── README.md
```

---

## EmailJS Configuration

The contact form uses [EmailJS](https://www.emailjs.com) to deliver messages directly to the client's inbox with no backend required. To configure:

1. Create or log into your EmailJS account
2. Add the recipient's Gmail as an **Email Service**
3. Create a **Template** using the variables: `{{from_name}}`, `{{reply_to}}`, `{{company}}`, `{{message}}`
4. Set **To Email** to the client's address in the template settings
5. Replace the three constants in the script section:

```js
const EMAILJS_PUBLIC_KEY  = 'your_public_key';
const EMAILJS_SERVICE_ID  = 'your_service_id';
const EMAILJS_TEMPLATE_ID = 'your_template_id';
```

Messages arrive in the client's inbox with the sender's email as the reply-to address — clicking Reply goes directly back to the enquirer.

---

## Design Decisions

**No framework.** The entire site ships as a single HTML file. This was a deliberate choice — zero build complexity, trivially deployable to any static host (GitHub Pages, Netlify, Vercel, cPanel), and instantly editable by any developer. The performance profile is better than most React SPAs for a site of this scope.

**Canvas over CSS for the hero background.** Two layered `<canvas>` elements — a twinkling star field and an animated particle network — create visual depth that CSS alone cannot replicate at this fidelity, while remaining GPU-accelerated and negligible on CPU.

**Accessibility as a feature, not an afterthought.** WCAG compliance was built in from the start: semantic structure, focus management, reduced-motion support, and screen reader-specific hidden content. This is not a portfolio that breaks for users who navigate by keyboard or use assistive technology.

**Real data, real credibility.** Stats, timelines, and sector descriptions are sourced directly from the client's verified LinkedIn history. Nothing is inflated. The 99.9% uptime figure, the 60% database performance improvement, and the 2,500 drivers in 4 weeks are all attributable and defensible in an interview.

---

## Deployment

No build step required. Upload the single `index.html` and the `assets/` folder to any static host.

**GitHub Pages**
```bash
git init
git add .
git commit -m "Initial deploy"
git remote add origin https://github.com/yourusername/niniola-portfolio.git
git push -u origin main
# Enable Pages in repo Settings → Pages → Deploy from main branch
```

**Netlify** — drag and drop the project folder into [app.netlify.com/drop](https://app.netlify.com/drop). Live in under 30 seconds.

**Vercel**
```bash
npx vercel
```

---

## Developer

Built by **Bright Daniel of BWave ICT**

For development inquiries, project commissions, or technical questions about this build, reach out through the usual channels.

---

*This README was written to reflect the actual scope of work delivered — because good documentation is part of good engineering.*
