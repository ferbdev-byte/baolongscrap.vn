# Bao Long Scrap - Professional Document Destruction & Waste Management Services

[![Next.js](https://img.shields.io/badge/Next.js-13.5.4-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue)](https://reactjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3.3-38B2AC)](https://tailwindcss.com/)
[![Contentlayer](https://img.shields.io/badge/Contentlayer-0.3.4-orange)](https://contentlayer.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

## Ì≥ã Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Content Management](#content-management)
- [Performance Optimizations](#performance-optimizations)
- [SEO & Analytics](#seo--analytics)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

## Ìºü Overview

Bao Long Scrap is a modern, high-performance website built for Vietnam's leading document destruction and waste management company. The platform serves as both a corporate website and a comprehensive blog system, providing detailed information about professional document destruction services, waste management solutions, and industry best practices.

### ÌæØ Business Focus

- **Document Destruction Services**: Professional and secure destruction of sensitive documents, financial records, and confidential materials
- **Waste Management**: Comprehensive waste collection, processing, and recycling services
- **Agricultural Waste Processing**: Specialized handling of agricultural by-products including rice husks and coconut shells
- **Environmental Solutions**: Eco-friendly waste processing and material recovery services

## ‚ú® Features

### Ìø¢ Core Business Features
- **Service Portfolio**: Comprehensive showcase of document destruction and waste management services
- **Industry Compliance**: Information about regulatory compliance and certifications
- **Service Areas**: Coverage details for Kien Giang province and surrounding regions
- **Professional Consulting**: Expert guidance on document management and waste processing

### Ìºê Website Features
- **Modern Design**: Clean, professional interface optimized for business clients
- **Content Management**: Dynamic blog system with MDX support
- **Multi-language Support**: Optimized for Vietnamese content with English capabilities
- **Contact Integration**: Multiple contact methods including forms and direct communication
- **Career Portal**: Recruitment section for job opportunities
- **Mobile-First**: Fully responsive design for all devices

### ‚ö° Performance Features
- **Lightning Fast**: Optimized loading times with advanced caching strategies
- **SEO Optimized**: Comprehensive search engine optimization
- **Image Optimization**: Automatic WebP/AVIF conversion and responsive images
- **Progressive Web App**: Enhanced user experience with PWA capabilities

## Ìª† Technology Stack

### Frontend Framework
- **[Next.js 13.5.4](https://nextjs.org/)** - React framework with App Router
- **[React 18.2.0](https://reactjs.org/)** - Component-based UI library
- **[Tailwind CSS 3.3.3](https://tailwindcss.com/)** - Utility-first CSS framework

### Content Management
- **[Contentlayer 0.3.4](https://contentlayer.dev/)** - Type-safe content SDK
- **[MDX](https://mdxjs.com/)** - Markdown with JSX components
- **[Reading Time](https://github.com/ngryman/reading-time)** - Article reading time estimation

### UI/UX Enhancement
- **[React Icons 5.5.0](https://react-icons.github.io/react-icons/)** - Icon library
- **[React Slick 0.30.3](https://react-slick.neostack.com/)** - Carousel component
- **[Lottie React Player](https://www.npmjs.com/package/@dotlottie/react-player)** - Animation support
- **[@tailwindcss/typography](https://tailwindcss.com/docs/typography-plugin)** - Beautiful typography

### Code Processing
- **[Rehype Pretty Code](https://rehype-pretty-code.netlify.app/)** - Syntax highlighting
- **[Shiki 0.14.3](https://shiki.matsu.io/)** - Code highlighting engine
- **[GitHub Slugger](https://github.com/Flet/github-slugger)** - URL-friendly slugs

### Communication & Forms
- **[EmailJS 4.4.1](https://www.emailjs.com/)** - Email service integration
- **[React Hook Form 7.54.2](https://react-hook-form.com/)** - Form handling
- **[Nodemailer 6.10.1](https://nodemailer.com/)** - Server-side email

### SEO & Analytics
- **[Next Sitemap 4.2.3](https://github.com/iamvishnusankar/next-sitemap)** - Sitemap generation
- **Custom SEO Configuration** - Meta tags and structured data

## Ì∫Ä Getting Started

### Prerequisites

- **Node.js** 18.0 or higher
- **npm** or **yarn** package manager
- **Git** for version control

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
   cd baolongscrap.vn
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   # or
   yarn install
   \`\`\`

3. **Set up environment variables**
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`
   
   Configure the following variables:
   \`\`\`env
   NEXT_PUBLIC_SITE_URL=https://baolongscrap.vn
   NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_emailjs_service_id
   NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   NEXT_PUBLIC_EMAILJS_USER_ID=your_emailjs_user_id
   \`\`\`

4. **Run the development server**
   \`\`\`bash
   npm run dev
   # or
   yarn dev
   \`\`\`

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Ì≥Å Project Structure

\`\`\`
baolongscrap.vn/
‚îú‚îÄ‚îÄ Ì≥Å content/                          # Blog content and articles
‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Ñ tieu-huy-tai-lieu/           # Document destruction articles
‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Ñ quan-ly-tai-lieu/            # Document management guides
‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Ñ xu-ly-chat-thai/             # Waste processing content
‚îÇ   ‚îî‚îÄ‚îÄ Ì≥Ñ phu-pham-nong-nghiep/        # Agricultural waste content
‚îú‚îÄ‚îÄ Ì≥Å public/                          # Static assets
‚îÇ   ‚îú‚îÄ‚îÄ Ì∂ºÔ∏è images/                      # Image assets
‚îÇ   ‚îú‚îÄ‚îÄ Ìæ¨ animations/                  # Lottie animations
‚îÇ   ‚îî‚îÄ‚îÄ Ì≥Ñ robots.txt                   # SEO robots file
‚îú‚îÄ‚îÄ Ì≥Å src/                             # Source code
‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å app/                         # Next.js App Router
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å (about)/                # About and contact pages
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å blogs/                  # Blog routing
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å categories/             # Category pages
‚îÇ   ‚îÇ   ‚îî‚îÄ‚îÄ Ì≥Ñ layout.js               # Root layout
‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å components/                  # Reusable components
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å Header/                 # Header components
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å Footer/                 # Footer components
‚îÇ   ‚îÇ   ‚îú‚îÄ‚îÄ Ì≥Å Blog/                   # Blog components
‚îÇ   ‚îÇ   ‚îî‚îÄ‚îÄ Ì≥Å UI/                     # UI components
‚îÇ   ‚îî‚îÄ‚îÄ Ì≥Å utils/                       # Utility functions
‚îú‚îÄ‚îÄ Ì≥Ñ contentlayer.config.js          # Content configuration
‚îú‚îÄ‚îÄ Ì≥Ñ next.config.js                  # Next.js configuration
‚îú‚îÄ‚îÄ Ì≥Ñ tailwind.config.js              # Tailwind CSS configuration
‚îú‚îÄ‚îÄ Ì≥Ñ next-sitemap.config.js          # Sitemap configuration
‚îî‚îÄ‚îÄ Ì≥Ñ package.json                    # Dependencies and scripts
\`\`\`

## ‚öôÔ∏è Configuration

### Next.js Configuration

The \`next.config.js\` includes advanced optimizations:

- **Performance Optimizations**: Console removal in production, image optimization
- **Bundle Splitting**: Vendor and common chunks for better caching
- **Security Headers**: XSS protection, frame options, content security policy
- **Caching Strategy**: Optimized cache headers for static assets

### Contentlayer Configuration

Content is managed through Contentlayer with:

- **MDX Processing**: Full MDX support with syntax highlighting
- **Reading Time**: Automatic calculation for articles
- **Table of Contents**: Auto-generated from headings
- **SEO Fields**: Title, description, tags, and meta information

### Tailwind CSS Configuration

Customized design system with:

- **Brand Colors**: Professional color palette
- **Typography**: Custom font configurations
- **Responsive Design**: Mobile-first approach
- **Component Classes**: Utility classes for common patterns

## Ì≥ù Content Management

### Creating New Blog Posts

1. **Create a new directory** in the \`content/\` folder
2. **Add an \`index.mdx\` file** with frontmatter:

\`\`\`mdx
---
title: "Your Article Title"
description: "Brief description of the article"
image: "../../public/blogs/your-image.jpg"
publishedAt: "2025-01-15"
updatedAt: "2025-01-15"
author: "B·∫£o Long Scrap"
isPublished: true
tags:
  - tieu-huy-giay
  - quan-ly-tai-lieu
---

# Your Article Content

Your content goes here...
\`\`\`

### Content Categories

- **tieu-huy-giay**: Document destruction services
- **quan-ly-tai-lieu**: Document management
- **xu-ly-chat-thai**: Waste processing
- **phu-pham-nong-nghiep**: Agricultural waste
- **tin-tuc**: Company news and updates

### Image Optimization

- Use **WebP** or **AVIF** formats when possible
- Include **responsive images** with proper sizing
- Add **alt text** for accessibility
- Optimize file sizes for web delivery

## Ì∫Ñ Performance Optimizations

### Core Web Vitals

- **Largest Contentful Paint (LCP)**: < 2.5s
- **First Input Delay (FID)**: < 100ms
- **Cumulative Layout Shift (CLS)**: < 0.1

### Optimization Strategies

1. **Image Optimization**
   - Next.js Image component with automatic optimization
   - WebP/AVIF format conversion
   - Responsive sizing and lazy loading

2. **Code Splitting**
   - Automatic route-based splitting
   - Dynamic imports for heavy components
   - Vendor chunk optimization

3. **Caching Strategy**
   - Static asset caching (1 year)
   - API route caching
   - Browser caching headers

4. **Bundle Optimization**
   - Tree shaking for unused code
   - Package optimization
   - Minification and compression

## Ì¥ç SEO & Analytics

### SEO Features

- **Metadata**: Comprehensive meta tags for all pages
- **Structured Data**: JSON-LD schema markup
- **Sitemap**: Automatic sitemap generation
- **Robots.txt**: Search engine directives
- **Open Graph**: Social media optimization

### Analytics Integration

- **Google Analytics**: Traffic and user behavior tracking
- **Search Console**: Search performance monitoring
- **Core Web Vitals**: Performance tracking

## Ì∫Ä Deployment

### Vercel Deployment (Recommended)

1. **Connect your repository** to Vercel
2. **Configure environment variables**
3. **Deploy automatically** on push to main branch

### Manual Deployment

\`\`\`bash
npm run build
npm run generate-robots
npm start
\`\`\`

### Environment Variables

\`\`\`env
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://baolongscrap.vn
NEXT_PUBLIC_SITE_NAME="B·∫£o Long Scrap"

# Email Service
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_USER_ID=your_user_id

# Analytics (Optional)
NEXT_PUBLIC_GA_ID=your_ga_id
\`\`\`

## Ì¥ù Contributing

We welcome contributions to improve the website and expand our content library.

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**
   \`\`\`bash
   git checkout -b feature/your-feature-name
   \`\`\`
3. **Make your changes**
4. **Test thoroughly**
5. **Submit a pull request**

### Content Contributions

- **Blog Posts**: Submit articles about document management and waste processing
- **Service Information**: Update service descriptions and coverage areas
- **Industry Insights**: Share knowledge about regulations and best practices

### Code Contributions

- **Performance Improvements**: Optimize loading times and user experience
- **Feature Enhancements**: Add new functionality and components
- **Bug Fixes**: Resolve issues and improve stability

## Ì≥Ñ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Ì≥û Contact

### B·∫£o Long Scrap Company

- **Website**: [https://baolongscrap.vn](https://baolongscrap.vn)
- **Email**: contact@baolongscrap.vn
- **Phone**: +84 xxx xxx xxx
- **Address**: Kien Giang Province, Vietnam

### Development Team

- **Technical Contact**: [cuongvongocfe](https://github.com/cuongvongocfe)
- **Repository**: [baolongscrap.vn](https://github.com/cuongvongocfe/baolongscrap.vn)

---

## ÌøÜ Acknowledgments

- **Next.js Team** for the excellent framework
- **Vercel** for deployment platform
- **Tailwind CSS** for the utility-first CSS framework
- **Contentlayer** for content management
- **Open Source Community** for various packages and tools

---

**Made with ‚ù§Ô∏è in Vietnam | B·∫£o Long Scrap - Professional Document Destruction & Waste Management Services**
