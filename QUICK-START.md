# 📋 Quick Reference Guide

**Project:** Bảo Long Scrap Website  
**Type:** Next.js 13 Business Website  
**Status:** ✅ Production Ready

---

## ⚡ 30-Second Setup

```bash
git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
cd baolongscrap.vn
npm install
cp .env.example .env.local
# Add your API keys to .env.local
npm run dev
```

---

## 🎯 What This Project Does

- **Business website** for waste management company in Vietnam
- **36 blog posts** about recycling, document destruction
- **Contact form** for customer inquiries
- **SEO optimized** for local search (Kiên Giang, Vietnam)
- **Mobile-first** with 85%+ performance score

---

## 📊 Key Stats

```
Pages:           88 static pages
Bundle Size:     149KB (gzipped)
Blog Posts:      36 MDX articles
Performance:     85-95% mobile score
Build Time:      ~30 seconds
Load Time:       <1 second
```

---

## 🔑 Essential Commands

```bash
npm run dev              # Development at localhost:3000
npm run build            # Production build
npm start                # Start production server
npm run lint             # Check code quality
npm run generate-robots  # Generate sitemap
```

---

## 📁 Key Files

```
src/app/page.js          → Homepage
src/app/blog/            → Blog system
src/app/api/contact/     → Contact form API
src/components/Header/   → Navigation
src/components/Footer/   → Footer
content/                 → 36 MDX blog posts
.env.local              → Your API keys (create from .env.example)
```

---

## 🔧 Required API Keys

Get these services (all have free tiers):

1. **Supabase** - Database (optional for view counter)
   - Get at: https://supabase.com
   - Add: `NEXT_PUBLIC_SUPABASE_URL` & `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. **EmailJS** - Contact form emails
   - Get at: https://www.emailjs.com
   - Add: Service ID, Template ID, Public Key

3. **Google Analytics** - Website tracking (optional)
   - Get at: https://analytics.google.com
   - Add: `NEXT_PUBLIC_GA_MEASUREMENT_ID`

---

## 🎨 Customization

### Change Company Info
```javascript
// src/app/layout.js
const siteConfig = {
  name: "Your Company Name",
  phone: "Your Phone",
  email: "Your Email"
}
```

### Add New Blog Post
```bash
# Create file in content/
content/your-post-slug/index.mdx

# Add frontmatter:
---
title: "Your Title"
description: "Your description"
date: "2025-10-06"
image: "/blogs/your-image.jpg"
tags: ["tag1", "tag2"]
---

Your content here...
```

### Change Colors
```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: "#your-color",
      secondary: "#your-color"
    }
  }
}
```

---

## 🚀 Deployment (5 minutes)

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Login & deploy
vercel login
vercel

# Set environment variables in Vercel dashboard
# Deploy to production
vercel --prod
```

**Done!** Your site is live at `your-project.vercel.app`

---

## 🐛 Common Issues

### Issue: Build fails with Contentlayer error
```bash
# Solution: Clear cache and rebuild
rm -rf .contentlayer .next
npm run build
```

### Issue: Images not loading
```bash
# Solution: Check image paths in public/ folder
# Images should be in: public/blogs/your-image.jpg
```

### Issue: Contact form not sending emails
```bash
# Solution: Check EmailJS credentials in .env.local
# Verify service is active in EmailJS dashboard
```

### Issue: Port 3000 already in use
```bash
# Solution: Use different port
PORT=3001 npm run dev
```

---

## 📚 Learn More

- **Full Analysis:** [PROJECT-ANALYSIS.md](./PROJECT-ANALYSIS.md)
- **Cleanup Log:** [CLEANUP-SUMMARY.md](./CLEANUP-SUMMARY.md)
- **Next.js Docs:** https://nextjs.org/docs
- **Tailwind CSS:** https://tailwindcss.com/docs
- **Contentlayer:** https://contentlayer.dev

---

## 💡 Pro Tips

1. **Add new pages:** Create file in `src/app/your-page/page.js`
2. **Optimize images:** Use Next.js `<Image>` component
3. **Test performance:** Run `npm run build && npm start`
4. **Check SEO:** Use https://web.dev/measure/
5. **Monitor errors:** Consider adding Sentry (see PROJECT-ANALYSIS.md)

---

## 🆘 Need Help?

1. Check [PROJECT-ANALYSIS.md](./PROJECT-ANALYSIS.md) for detailed info
2. Read Next.js docs: https://nextjs.org/docs
3. Open issue: https://github.com/cuongvongocfe/baolongscrap.vn/issues

---

## ✅ Checklist Before Deploying

- [ ] Add all API keys to `.env.local`
- [ ] Test contact form locally
- [ ] Run `npm run build` successfully
- [ ] Check all pages load correctly
- [ ] Verify images display properly
- [ ] Test on mobile device
- [ ] Add environment variables to hosting platform
- [ ] Test production build with `npm start`
- [ ] Update company info (name, phone, email)
- [ ] Configure custom domain (if needed)

---

**Last Updated:** October 6, 2025  
**Version:** 1.0.0  
**Maintainer:** [@cuongvongocfe](https://github.com/cuongvongocfe)
