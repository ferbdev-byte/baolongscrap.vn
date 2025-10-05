# Bao Long Scrap Website

Professional waste management website for Kien Giang, Vietnam.

## Quick Start

```bash
git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
cd baolongscrap.vn
npm install
npm run dev
```

## Features

- 36+ blog posts (MDX format)
- 88 static pages pre-rendered
- Mobile-first design (85%+ performance)
- Contact form with EmailJS
- SEO optimized with sitemap
- Google Analytics integration

## Tech Stack

- Next.js 13.5.11 (App Router)
- React 18.2.0
- Tailwind CSS 3.3.3
- Contentlayer 0.3.4
- Supabase (configured)

## Performance

- Bundle Size: 149KB
- Mobile Score: 85-95%
- LCP: <500ms
- FCP: <800ms

## Environment Setup

```bash
cp .env.example .env.local
```

Add these to .env.local:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- NEXT_PUBLIC_EMAILJS_SERVICE_ID
- NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
- NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
- NEXT_PUBLIC_GA_MEASUREMENT_ID

## Scripts

```bash
npm run dev              # Development
npm run build            # Build
npm start                # Production
npm run lint             # Lint
```

## Deployment

### Vercel (Recommended)

```bash
npm i -g vercel
vercel --prod
```

## Documentation

- [PROJECT-ANALYSIS.md](./PROJECT-ANALYSIS.md) - Full analysis
- [QUICK-START.md](./QUICK-START.md) - Quick guide
- [CLEANUP-SUMMARY.md](./CLEANUP-SUMMARY.md) - Cleanup log

## About

**Bao Long Scrap - Kien Giang, Vietnam**

- Phone: 087.6789.252
- Website: https://baolongscrap.vn
- Email: info@baolongscrap.vn

Services:
- Waste collection (metal, plastic, paper)
- Document destruction
- Construction demolition
- Agricultural by-products

## Developer

Cuong Vo Ngoc
- GitHub: @cuongvongocfe
- Repo: https://github.com/cuongvongocfe/baolongscrap.vn

## License

MIT License - see LICENSE file

---

Built with Next.js, React, and Tailwind CSS
