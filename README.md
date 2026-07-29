# Accredian Enterprise — Landing Page Clone

A modern, responsive clone of the [Accredian Enterprise](https://enterprise.accredian.com/) landing page built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)

## 🚀 Live Demo

[View Live on Vercel →](https://accredian-enterprise-clone-anni160.vercel.app/) <!-- Will be active after deployment -->

## 📋 Features

### Landing Page Sections
- **Navigation Bar** — Sticky header with smooth scroll, active section highlighting, mobile hamburger menu, and **Dark Mode Toggle**
- **Hero Section** — Eye-catching headline with feature checkmarks and "Enquire Now" CTA
- **Track Record** — Animated number counters (10K+, 200+, 5K+) triggered on scroll
- **Partnerships** — Pure CSS rendered logos for fast loading without external dependencies
- **Accredian Edge** — Timeline layout with 7 feature nodes (alternating descriptions)
- **Domain Expertise** — Grid of domain cards with SVG icons
- **Course Segmentation** — Category cards with generated stock images
- **Strategic Skill Enhancement** — Blue gradient section for Tech/Non-Tech professionals
- **How It Works** — 5-step process with vertical timeline
- **FAQs** — Accordion with smooth expand/collapse animations
- **Testimonials** — Auto-playing carousel with navigation and ratings
- **Footer** — Multi-column links, social media icons, copyright

### Bonus Features ⭐
- **Lead Capture Form** — Modal form with client-side validation, triggered by "Enquire Now"
- **API Route** — `POST /api/leads` stores form submissions to a JSON file; `GET /api/leads` retrieves all leads
- **Dark Mode Support** — Integrated with `next-themes` and Tailwind CSS v4

### Technical Highlights
- ✅ Fully responsive (mobile + tablet + desktop)
- ✅ Reusable components (SectionHeader, AnimatedCounter, etc.)
- ✅ Custom hooks (useInView, useCountUp)
- ✅ Scroll-triggered animations with Intersection Observer
- ✅ TypeScript throughout for type safety
- ✅ SEO optimized (meta tags, Open Graph, semantic HTML)
- ✅ Smooth micro-animations and transitions

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/accredian-enterprise.git
cd accredian-enterprise

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🧠 Approach Taken

### Architecture
- **Component-based architecture**: Each section is an independent, self-contained component
- **Data separation**: All content is centralized in `lib/data.ts`, simulating API responses
- **Custom hooks**: `useInView` (Intersection Observer) and `useCountUp` (animated counters) for reusable scroll-triggered behavior
- **Reusable UI primitives**: `SectionHeader` component used across all sections for consistent styling

### Design Decisions
1. **Tailwind CSS** for rapid, utility-first styling matching the reference site's clean aesthetic
2. **App Router** (Next.js 15) for modern routing and API routes
3. **CSS-only animations** instead of heavy animation libraries — better performance
4. **SVG icons** hand-crafted to match the reference site's visual style
5. **Mobile-first** responsive design with progressive enhancement

### Color System
- Primary: `#1A73E8` (Accredian Blue)
- Backgrounds: White, `gray-50/50` alternating
- Text: `gray-900` (headings), `gray-500/600` (body)

## 🤖 AI Usage Explanation

### Where AI Helped
- **Antigravity (Claude)** was used as the primary AI coding assistant for:
  - Scaffolding the Next.js project structure and component architecture
  - Generating boilerplate code for all 12 sections
  - Creating custom hooks (`useCountUp`, `useInView`)
  - Building the lead capture form with validation logic
  - Writing the API route for lead storage
  - Crafting SVG icons for domain expertise cards
  - Writing this README

### What I Modified / Improved Manually
- Reviewed and adjusted color values to match the reference site
- Fine-tuned responsive breakpoints and spacing
- Tested and fixed mobile navigation behavior
- Verified form validation edge cases
- Adjusted animation timings for smoother UX
- Added proper SEO metadata
- Deployment configuration and testing

## 📈 Improvements With More Time

1. **Real images** — Replace CSS illustrations with actual professional photography
2. **Backend database** — Use PostgreSQL/MongoDB instead of JSON file for lead storage
3. **Email notifications** — Send confirmation emails on form submission
4. **Analytics** — Add Google Analytics / Mixpanel for user behavior tracking
5. **Accessibility** — Full WCAG 2.1 compliance audit
6. **Performance** — Image optimization, lazy loading, code splitting per section
7. **Testing** — Unit tests with Jest/React Testing Library, E2E tests with Playwright
8. **CMS integration** — Allow content updates without code changes
9. **Dark mode** — Toggle between light/dark themes
10. **Internationalization** — Multi-language support

## 📁 Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/leads/route.ts      # Lead capture API
│   ├── globals.css             # Global styles + animations
│   ├── layout.tsx              # Root layout with fonts & SEO
│   └── page.tsx                # Main landing page
├── components/
│   ├── ui/SectionHeader.tsx    # Reusable section header
│   ├── Navbar.tsx              # Sticky navigation
│   ├── Hero.tsx                # Hero section
│   ├── TrackRecord.tsx         # Animated stats
│   ├── Partnerships.tsx        # Partner logos
│   ├── AccredianEdge.tsx       # Feature timeline
│   ├── DomainExpertise.tsx     # Domain cards
│   ├── CourseSegmentation.tsx  # Course categories
│   ├── StrategicSkill.tsx      # Who Should Join
│   ├── HowItWorks.tsx          # Process steps
│   ├── FAQs.tsx                # FAQ accordion
│   ├── Testimonials.tsx        # Client testimonials
│   ├── Footer.tsx              # Site footer
│   └── LeadCaptureForm.tsx     # Lead form modal
├── hooks/
│   ├── useCountUp.ts           # Animated counter hook
│   └── useInView.ts            # Intersection observer hook
├── lib/
│   └── data.ts                 # Centralized content data
└── public/                     # Static assets
```

## 📄 License

This project was created as part of the Accredian Full Stack Developer Intern assignment.
