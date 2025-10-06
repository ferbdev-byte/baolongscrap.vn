#!/bin/bash

# COMMIT GUIDE FOR SECURITY & QUALITY IMPROVEMENTS
# =================================================

# This file contains suggested commit messages for the changes made

# Step 1: Stage all new files
git add .husky/ .prettierrc .prettierignore commitlint.config.js
git add CONTRIBUTING.md CHANGELOG.md SECURITY.md API.md SECURITY_SETUP.md IMPLEMENTATION.md DEPLOYMENT_GUIDE.md
git add src/middleware.js src/lib/validations.js

# Commit 1: Add security features
git commit -m "feat: implement comprehensive security features

- Add security headers (HSTS, CSP, X-Frame-Options, etc.)
- Implement API rate limiting middleware
- Add input validation with Zod schemas
- Add XSS protection and input sanitization
- Add honeypot fields for bot detection

BREAKING CHANGE: ESLint now fails build on errors"

# Step 2: Stage code quality tools
git add package.json package-lock.json .prettierrc .prettierignore
git add commitlint.config.js .husky/

# Commit 2: Add code quality tools
git commit -m "chore: setup code quality and git hooks

- Add Prettier for code formatting
- Add Husky for git hooks
- Add lint-staged for pre-commit linting
- Add commitlint for conventional commits
- Add new npm scripts (format, lint:fix)

Dependencies added:
- prettier@^3.6.2
- husky@^9.1.7
- lint-staged@^16.2.3
- @commitlint/cli@^20.1.0
- zod@^4.1.12
- validator@^13.15.15"

# Step 3: Stage documentation
git add CONTRIBUTING.md CHANGELOG.md SECURITY.md API.md
git add SECURITY_SETUP.md IMPLEMENTATION.md DEPLOYMENT_GUIDE.md

# Commit 3: Add documentation
git commit -m "docs: add comprehensive project documentation

- Add CONTRIBUTING.md (contribution guidelines)
- Add CHANGELOG.md (version history)
- Add SECURITY.md (security policy)
- Add API.md (API documentation)
- Add SECURITY_SETUP.md (security setup guide)
- Add IMPLEMENTATION.md (implementation details)
- Add DEPLOYMENT_GUIDE.md (deployment guide)
- Update README.md with security section"

# Step 4: Stage config updates
git add next.config.js .env.example

# Commit 4: Update configurations
git commit -m "build: update build and environment configurations

- Remove ESLint ignoreDuringBuilds (production-ready)
- Enhance security headers in next.config.js
- Update .env.example with all required variables
- Add Supabase service role key configuration
- Add Resend email service configuration"

# Step 5: Stage formatted files
git add -A

# Commit 5: Format all code
git commit -m "style: format all files with Prettier

- Format 100+ files with Prettier
- Apply consistent code style
- Fix whitespace and indentation
- Normalize line endings"

# Step 6: Stage bug fixes
git add src/components/Blog/RenderMdx.js

# Commit 6: Fix React hooks
git commit -m "fix: resolve React hooks rules violations in RenderMdx

- Move useMDXComponent hook before conditional return
- Comply with React hooks rules of hooks
- Prevent build errors in production"

# =================================================
# ALTERNATIVE: Commit everything at once
# =================================================

# If you prefer to commit everything together:
git add -A
git commit -m "feat: implement security, code quality, and documentation improvements

This is a major update to make the website more secure and professional.

## Security Enhancements
- Add comprehensive security headers (HSTS, CSP, X-Frame-Options, etc.)
- Implement API rate limiting (3-10 req/min)
- Add input validation with Zod schemas
- Add XSS protection and sanitization
- Add honeypot fields for bot detection

## Code Quality
- Setup Prettier for code formatting
- Setup Husky + lint-staged for git hooks
- Add commitlint for conventional commits
- Fix React hooks violations in RenderMdx
- Format all files with Prettier

## Documentation
- Add CONTRIBUTING.md (contribution guidelines)
- Add CHANGELOG.md (version history)
- Add SECURITY.md (security policy)
- Add API.md (API documentation)
- Add SECURITY_SETUP.md (security setup guide)
- Add IMPLEMENTATION.md (implementation summary)
- Add DEPLOYMENT_GUIDE.md (deployment guide)

## Configuration Updates
- Remove ESLint ignoreDuringBuilds for production
- Update .env.example with all variables
- Add middleware.js for rate limiting
- Add validations.js for input schemas

## Dependencies Added
- zod@^4.1.12 (input validation)
- validator@^13.15.15 (string validation)
- prettier@^3.6.2 (code formatter)
- husky@^9.1.7 (git hooks)
- lint-staged@^16.2.3 (pre-commit linting)
- @commitlint/cli@^20.1.0 (commit linting)

BREAKING CHANGE: ESLint now fails build on errors (production-ready)

Closes #1 (if you have issues)"

# =================================================
# After committing, push to remote
# =================================================

# Push to remote repository
git push origin master

# Or create a feature branch first (recommended)
git checkout -b feat/security-and-quality-improvements
git push origin feat/security-and-quality-improvements
# Then create a Pull Request on GitHub

echo "✅ Commits created successfully!"
echo "📝 Review commits with: git log --oneline -5"
echo "🚀 Push with: git push origin master (or your branch)"
