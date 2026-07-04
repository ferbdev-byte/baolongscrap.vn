# 🌱 Bảo Long Scrap - Waste Management Platform

![Next.js](https://img.shields.io/badge/Next.js-13.5.11-black?style=flat-square)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3.3-38B2AC?style=flat-square)
![Expo](https://img.shields.io/badge/Expo-Mobile-000020?style=flat-square&logo=expo)
![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase)

**Professional waste management services in An Giang, Vietnam**

🌐 **Live Website:** [baolongscrap.vn](https://baolongscrap.vn)

---

## ⚡ Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
cd baolongscrap.vn

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Add your credentials to .env.local

# 4. Start Development Server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ✨ Features

- ✅ **86 static pages** (Next.js SSG)
- ✅ **36 blog posts** (MDX + Contentlayer)
- ✅ **Contact form** (Resend email + Supabase DB)
- ✅ **Admin Mobile App** (Expo / React Native)
- ✅ **SEO optimized** (Sitemap, Meta tags, Structured data)
- ✅ **CI/CD Pipeline** (GitHub Actions → Vercel)
- ✅ **Security Hardened** (HSTS, CSP, Zod validation, XSS protection, Rate Limiting)

---

## 🛠️ Tech Stack

- **Web Frontend:** Next.js 13.5.11 (App Router), React 18.2, Tailwind CSS 3.3
- **Mobile Admin:** Expo, React Native
- **Content:** Contentlayer (MDX)
- **Database / Auth:** Supabase
- **Email:** Resend
- **Deploy:** Vercel

---

## 🔑 Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
RESEND_API_KEY=your_resend_key
EMAIL_FROM=sender@email.com
EMAIL_TO=recipient@email.com
```

---

## 📜 Available Commands

```bash
# Web Development
npm run dev              # Start web dev server
npm run dev:windows      # Start with Turbo (Windows)
npm run build            # Production build
npm run start            # Start production server

# Code Quality & Format
npm run lint             # Run ESLint
npm run lint:fix         # Auto-fix ESLint issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting

# Utilities
npm run analyze          # Bundle size analysis
npm run generate-robots  # Generate robots.txt
```

---

## 📁 Project Structure

This is a monolithic repository containing both the Web App and Mobile Admin App.

```text
baolongscrap.vn/
├── src/                # Next.js Web App Source
│   ├── app/            # App Router pages (api, blogs, page.js)
│   ├── components/     # React UI components
│   ├── lib/            # Utilities & Supabase client
│   └── utils/          # Helper functions
├── mobile-admin/       # Expo React Native App
├── supabase/           # Database migrations and configurations
├── content/            # MDX blog posts
└── public/             # Static assets & sitemap
```

📖 See [PROJECT_ORGANIZATION.md](./PROJECT_ORGANIZATION.md) and [SECURITY.md](./SECURITY.md) for more details.

---

## 🚀 Deployment

**Auto-deploy on push to `master`:**

- GitHub Actions automatically builds and deploys to **Vercel**.

**Manual deploy to Vercel:**

```bash
npm install -g vercel
vercel --prod
```

---

## 📞 Contact

**Bảo Long Scrap - An Giang, Vietnam**

- 🌐 Website: [baolongscrap.vn](https://baolongscrap.vn)
- 📧 Email: baolongscrap@gmail.com
- 📱 Phone: 087.6789.252

_Services: Document destruction, Waste recycling, Construction demolition_

---

## 📄 License

MIT © 2025 Bảo Long Scrap

<div align="center">
  <b>⭐ Star this repo if helpful!</b><br>
  Built with Next.js, React, Expo & Tailwind CSS
</div>
