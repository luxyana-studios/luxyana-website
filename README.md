# Luxyana Website

The official website for **Luxyana Studios** — a quality-first indie app studio building 6 apps in Year 1.

**Live:** [luxyana.io](https://luxyana.io)

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3
- **Animations:** Framer Motion
- **Deployment:** Vercel

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage (single-page with scroll nav)
│   ├── globals.css         # Global styles & animations
│   ├── about/page.tsx      # About — story and team
│   ├── apps/page.tsx       # Apps showcase
│   ├── blog/page.tsx       # Blog
│   ├── contact/page.tsx    # Contact & social links
│   ├── privacy/page.tsx    # Privacy policy
│   └── terms/page.tsx      # Terms of service
└── components/
    └── MobileMenu.tsx      # Mobile navigation for sub-pages
```

## Brand Colors

| Token | Hex | Description |
|-------|-----|-------------|
| `brand-primary` | `#8B7355` | Warm taupe/brown |
| `brand-secondary` | `#A7C4A0` | Soft sage green |
| `brand-accent` | `#D4A574` | Warm terracotta/clay |
| `brand-dark` | `#2D2A26` | Deep warm charcoal |
| `brand-light` | `#FAF7F2` | Warm cream/parchment |

## Scripts

```bash
npm run dev       # Development server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run linter
```

## Deployment

Deployed on Vercel. Push to `main` or run:

```bash
vercel --prod
```

## Related

- [Business Plan](https://github.com/luxyana-studios/luxyana-business-plan)

## Contact

- **Email:** hello@luxyana.com
- **Twitter:** [@luxyana](https://twitter.com/luxyana)
- **GitHub:** [@luxyana-studios](https://github.com/luxyana-studios)

---

All rights reserved &copy; 2026 Luxyana Studios
