# 🌱 Bảo Long Scrap - Waste Management Website

![Next.js](https://img.shields.io/badge/Next.js-13.5.11-black?style=flat-square)
![React](https://img.shields.io/badge/React-18.2.0-blue?style=flat-square)
![Tailwind](https://img.shields.io/badge/Tailwind-3.3.3-38B2AC?style=flat-square)

**Professional waste management services in Kiên Giang, Vietnam**

🌐 **Live:** [baolongscrap.vn](https://baolongscrap.vn)

---

## � Quick Start

```bash
# Clone & Install
git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
cd baolongscrap.vn
npm install

# Setup environment
cp .env.example .env.local
# Add your credentials to .env.local

# Run development
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## ✨ Features

- ✅ **86 static pages** (Next.js SSG)
- ✅ **36 blog posts** (MDX + Contentlayer)
- ✅ **Contact form** (Resend email + Supabase DB)
- ✅ **SEO optimized** (Sitemap, Meta tags, Structured data)
- ✅ **Mobile responsive** (PWA support)
- ✅ **CI/CD** (GitHub Actions → Vercel)

---

## 🛠️ Tech Stack

- **Framework:** Next.js 13.5.11 (App Router)
- **UI:** React 18.2, Tailwind CSS 3.3
- **Content:** Contentlayer (MDX)
- **Database:** Supabase
- **Email:** Resend
- **Deploy:** Vercel + GitHub Actions

---

## � Environment Variables

````bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_key
RESEND_API_KEY=your_resend_key
EMAIL_FROM=sender@email.com
EMAIL_TO=recipient@email.com

## Scripts

```bash
npm run dev              # Development
npm run build            # Build
npm start                # Production
npm run lint             # Lint
````

## Deployment

### Vercel (Recommended)

````

---

## 📜 Available Commands

```bash
# Development
npm run dev              # Start dev server
npm run dev:windows      # Start with Turbo (Windows)
npm run build            # Production build
npm run start            # Start production server

# Code Quality
npm run lint             # Run ESLint
npm run lint:fix         # Auto-fix ESLint issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting

# Utilities
npm run analyze          # Bundle size analysis
npm run generate-robots  # Generate robots.txt
````

---

## 🔒 Security Features

- ✅ **Security Headers**: HSTS, CSP, X-Frame-Options
- ✅ **Rate Limiting**: API protection (3-10 req/min)
- ✅ **Input Validation**: Zod schemas
- ✅ **XSS Protection**: Input sanitization
- ✅ **Git Hooks**: Pre-commit linting
- ✅ **Conventional Commits**: Enforced commit format

📖 See [SECURITY.md](./SECURITY.md) for details

---

## 🚀 Deployment

**Auto-deploy on push to `master`:**

- GitHub Actions → Build → Deploy to Vercel

**Manual deploy:**

```bash
npm install -g vercel
vercel --prod
```

**Production:** [baolongscrap.vn](https://baolongscrap.vn)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── api/contact/    # Contact API endpoint
│   ├── blogs/          # Blog pages
│   └── page.js         # Homepage
├── components/         # React components
├── lib/                # Supabase client
└── utils/              # Helpers

content/                # 36 MDX blog posts
public/                 # Static assets + sitemap
```

---

## � Contact

**Bảo Long Scrap - Kiên Giang, Vietnam**

- 🌐 Website: [baolongscrap.vn](https://baolongscrap.vn)
- 📧 Email: baolongscrap@gmail.com
- 📱 Phone: 087.6789.252

**Services:** Document destruction, Waste recycling, Construction demolition

---

## � License

MIT © 2025 Bảo Long Scrap

---

<div align="center">

**⭐ Star this repo if helpful!**

Built with Next.js, React & Tailwind CSS

</div>
