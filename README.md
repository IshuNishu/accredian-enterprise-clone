# Accredian Enterprise — Landing Page Clone

> A pixel-precise, fully responsive clone of the Accredian Enterprise website built with **Next.js 14 App Router**, **Tailwind CSS**, and animated blob backgrounds. Features dark/light mode, a lead capture form with API route, and smooth scroll interactions.

🔗 **Live Demo:** [your-vercel-url.vercel.app](https://accredian-enterprise-clone-eight.vercel.app/)  
📦 **GitHub:** [github.com/your-username/accredian-enterprise](https://github.com/IshuNishu/accredian-enterprise-clone)

---

## ✨ Features

- **10 fully built sections** — Navbar, Hero, Partners Marquee, Solutions, Programs, Stats, Testimonials, Pricing, Contact Form, Footer
- **Dark / Light mode** — system preference detection + manual toggle, persisted in localStorage
- **Animated blob backgrounds** — CSS morphing blobs on Hero, Solutions, Stats, Contact, Pricing sections
- **Scroll-reveal animations** — IntersectionObserver-based fadeInUp for all sections
- **Animated stat counters** — numbers count up when scrolled into view
- **Responsive** — mobile (320px+), tablet (768px+), desktop (1280px+) with hamburger mobile menu
- **Lead capture form** — with Next.js API route (`/api/leads`) for storing submissions
- **Partner marquee** — auto-scrolling, infinite-loop logo ticker
- **Program filter tabs** — client-side category filtering without page reload
- **Testimonial carousel** — smooth sliding with dots + arrow navigation

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts + ThemeProvider
│   ├── page.tsx            # Main page assembling all sections
│   ├── globals.css         # Tailwind base + custom blob/reveal animations
│   └── api/
│       └── leads/
│           └── route.ts    # POST /api/leads — captures form submissions
│
└── components/
    ├── ThemeProvider.tsx   # Dark/light context + localStorage persistence
    ├── Navbar.tsx          # Sticky nav, mobile menu, dark mode toggle, dropdown
    ├── HeroSection.tsx     # Hero with blobs, stats cards, floating badges
    ├── PartnersSection.tsx # Auto-scrolling partner marquee
    ├── SolutionsSection.tsx # 8-card solutions grid with icons
    ├── ProgramsSection.tsx # Filterable program cards (6 programs, 5 categories)
    ├── StatsSection.tsx    # Animated counter stats on brand background
    ├── TestimonialsSection.tsx # Testimonial carousel (5 reviews)
    ├── PricingSection.tsx  # 3-tier pricing with highlighted Growth plan
    ├── ContactSection.tsx  # Lead capture form with API integration
    └── Footer.tsx          # Links, newsletter input, social icons
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Local Development

```bash
# 1. Clone the repo
git clone https://github.com/your-username/accredian-enterprise.git
cd accredian-enterprise

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

---

## ☁️ Deploying to Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project**
3. Import your GitHub repository
4. Leave all settings as default (Vercel auto-detects Next.js)
5. Click **Deploy** — live in ~60 seconds

No environment variables needed for the base setup.

---

## 🤖 AI Usage Explanation

AI tools (Claude by Anthropic) were used during this project in the following ways:

### Where AI Helped
| Area | AI Contribution |
|------|----------------|
| **Component scaffolding** | Generated initial structure for all 10 components |
| **Tailwind class suggestions** | Suggested responsive utility classes for grid layouts |
| **Blob animation keyframes** | Generated CSS `@keyframes morphBlob` with bezier border-radius morphing |
| **Scroll-reveal logic** | Suggested IntersectionObserver pattern for `.reveal` + `.visible` classes |
| **Animated counter logic** | Scaffolded `useCountUp` hook with `setInterval` and cleanup |
| **TypeScript types** | Inferred types for form state, theme context, and API response |
| **README structure** | Suggested evaluation-friendly documentation format |

### What I Modified / Improved Manually
- **Color system**: Replaced suggested generic purple with custom `brand-500` (`#4F46E5`) + `accent-500` (`#10b981`) palette tied to Accredian's actual brand
- **Mobile menu**: Rewrote hamburger animation and overlay behavior for smoother UX
- **Form UX**: Added pill-style toggle buttons for org size and interest (instead of default `<select>`)  
- **Blob composition**: Tuned opacity, size, and `animation-delay` per section to avoid visual clutter
- **Pricing layout**: Manually adjusted `scale-[1.02]` on highlighted card + padding for visual hierarchy
- **Partner marquee**: Added gradient fade edges and ensured seamless loop with duplicated array
- **API route**: Added input validation, structured logging, and ID generation

---

## 🔧 Improvements With More Time

1. **Database integration** — Replace in-memory lead store with MongoDB Atlas or Supabase for persistent storage
2. **Email notifications** — Send auto-reply to leads via Resend or SendGrid on form submission
3. **CMS-driven content** — Connect programs, testimonials, and partners to Contentful or Sanity CMS for non-dev editing
4. **Animation library** — Integrate Framer Motion for more fluid page transitions and staggered reveals
5. **Authentication** — Add admin dashboard (`/admin`) behind NextAuth.js to view captured leads
6. **A/B testing** — Test different CTA copy using Vercel Edge Config
7. **SEO optimization** — Add structured data (JSON-LD), sitemap.xml, and dynamic OG image generation
8. **Performance** — Convert partner logos to SVG sprites, add `loading="lazy"` to off-screen assets
9. **Accessibility** — Full ARIA audit, keyboard navigation for carousel + tabs, skip-to-main link
10. **Analytics** — Integrate Vercel Analytics or PostHog for conversion tracking on the lead form

---

## 🧪 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 14.2.5 | App Router, SSR, API Routes |
| React | 18 | UI components + hooks |
| TypeScript | 5 | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| Lucide React | 0.383 | Icon library |
| next/font | built-in | Syne (display) + Inter (body) |

---

## 📄 License

MIT — feel free to use as a reference or starting point.
