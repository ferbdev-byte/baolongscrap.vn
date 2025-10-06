# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- 🔒 Comprehensive security headers (HSTS, CSP, X-Frame-Options, etc.)
- 🚦 API rate limiting middleware to prevent abuse
- ✅ Input validation with Zod schemas
- 🎨 Code formatting with Prettier
- 🪝 Git hooks with Husky and lint-staged
- 📝 Contributing guidelines (CONTRIBUTING.md)
- 🔐 Security policy (SECURITY.md)
- 📋 Changelog (CHANGELOG.md)
- 🎯 Conventional commit enforcement

### Changed

- ⚙️ Enhanced ESLint configuration (removed ignoreDuringBuilds)
- 🛡️ Improved Content Security Policy
- 📦 Updated package.json with new scripts

### Security

- 🔑 Added comprehensive input sanitization
- 🚫 Implemented honeypot fields for bot detection
- 🔒 Enhanced API endpoint protection

---

## [1.0.0] - 2025-10-06

### Added

- ✨ Initial release
- 🏠 86 static pages with Next.js SSG
- 📝 36 blog posts with MDX + Contentlayer
- 📧 Contact form with Supabase + Resend
- 🔍 SEO optimization (sitemap, meta tags, structured data)
- 📱 Mobile responsive design with PWA support
- 🚀 CI/CD with GitHub Actions → Vercel
- 🖼️ Image optimization with Sharp
- ⚡ Performance optimizations for 90+ Lighthouse score
- 📊 Google Analytics integration
- 🏷️ Google Tag Manager integration
- 🎨 Tailwind CSS styling
- 🔄 Service Worker for offline support
- 📱 Progressive Web App (PWA) features

### Technical Stack

- Next.js 13.5.11 (App Router)
- React 18.2.0
- Tailwind CSS 3.3.3
- Contentlayer (MDX content management)
- Supabase (Database)
- Resend (Email service)
- Vercel (Hosting & Deployment)

---

## Release Notes

### Version Numbering

We use [Semantic Versioning](https://semver.org/):

- **MAJOR** version for incompatible API changes
- **MINOR** version for backwards-compatible functionality
- **PATCH** version for backwards-compatible bug fixes

### Types of Changes

- **Added** - New features
- **Changed** - Changes in existing functionality
- **Deprecated** - Soon-to-be removed features
- **Removed** - Removed features
- **Fixed** - Bug fixes
- **Security** - Security improvements

---

## How to Update

```bash
# Pull latest changes
git pull origin master

# Install dependencies
npm install

# Run migrations (if any)
npm run migrate

# Build and test
npm run build
npm test

# Deploy
npm run deploy
```

---

## Support

For questions or issues, please:

- 📧 Email: info@baolongscrap.vn
- 🐛 [Report bugs](https://github.com/cuongvongocfe/baolongscrap.vn/issues)
- 💡 [Request features](https://github.com/cuongvongocfe/baolongscrap.vn/issues)

---

[Unreleased]: https://github.com/cuongvongocfe/baolongscrap.vn/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/cuongvongocfe/baolongscrap.vn/releases/tag/v1.0.0
