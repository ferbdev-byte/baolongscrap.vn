#!/bin/bash

# =============================================================================
# PRE-PUSH AUTOMATED CHECKS
# =============================================================================
# Script tự động kiểm tra code trước khi push lên GitHub
# 
# Usage: bash pre-push-check.sh
# =============================================================================

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Emoji
CHECK="✅"
CROSS="❌"
WARNING="⚠️"
INFO="ℹ️"

echo ""
echo "========================================"
echo "  🚀 PRE-PUSH AUTOMATED CHECKS"
echo "========================================"
echo ""

FAILED=0

# =============================================================================
# CHECK 1: .env.local NOT in git history
# =============================================================================
echo -e "${BLUE}${INFO} Check 1: .env.local not in git history${NC}"

if git log --all --full-history -- .env.local 2>&1 | grep -q "commit"; then
    echo -e "${RED}${CROSS} FAILED: .env.local found in git history!${NC}"
    echo -e "${RED}   This is a CRITICAL security issue!${NC}"
    echo -e "${YELLOW}   See SECURITY_SETUP.md for removal instructions${NC}"
    FAILED=1
else
    echo -e "${GREEN}${CHECK} PASSED: .env.local not in git history${NC}"
fi
echo ""

# =============================================================================
# CHECK 2: .env.local NOT in staged files
# =============================================================================
echo -e "${BLUE}${INFO} Check 2: .env.local not staged${NC}"

if git status --porcelain | grep -q ".env.local"; then
    echo -e "${RED}${CROSS} FAILED: .env.local is staged!${NC}"
    echo -e "${YELLOW}   Run: git reset HEAD .env.local${NC}"
    FAILED=1
else
    echo -e "${GREEN}${CHECK} PASSED: .env.local not staged${NC}"
fi
echo ""

# =============================================================================
# CHECK 3: .gitignore includes .env*.local
# =============================================================================
echo -e "${BLUE}${INFO} Check 3: .gitignore configured${NC}"

if grep -q "\.env.*local" .gitignore; then
    echo -e "${GREEN}${CHECK} PASSED: .gitignore has .env*.local${NC}"
else
    echo -e "${RED}${CROSS} FAILED: .gitignore missing .env*.local${NC}"
    FAILED=1
fi
echo ""

# =============================================================================
# CHECK 4: No API keys in diff
# =============================================================================
echo -e "${BLUE}${INFO} Check 4: No API keys in staged changes${NC}"

if git diff --cached | grep -iE "(api_key|apikey|secret_key|password|token).*=" | grep -v ".env.example" | grep -v "# " | grep -q ""; then
    echo -e "${YELLOW}${WARNING} WARNING: Potential API keys found in staged files${NC}"
    echo -e "${YELLOW}   Review carefully before pushing${NC}"
    git diff --cached | grep -iE "(api_key|apikey|secret_key|password|token).*=" | head -5
    read -p "Continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo -e "${RED}${CROSS} Aborted by user${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}${CHECK} PASSED: No obvious API keys found${NC}"
fi
echo ""

# =============================================================================
# CHECK 5: ESLint check
# =============================================================================
echo -e "${BLUE}${INFO} Check 5: ESLint check${NC}"

if npm run lint > /dev/null 2>&1; then
    echo -e "${GREEN}${CHECK} PASSED: ESLint check successful${NC}"
else
    echo -e "${YELLOW}${WARNING} WARNING: ESLint has warnings/errors${NC}"
    echo -e "${YELLOW}   Run: npm run lint:fix${NC}"
    # Don't fail on ESLint warnings
fi
echo ""

# =============================================================================
# CHECK 6: Code formatting
# =============================================================================
echo -e "${BLUE}${INFO} Check 6: Code formatting check${NC}"

if npm run format:check > /dev/null 2>&1; then
    echo -e "${GREEN}${CHECK} PASSED: All files formatted${NC}"
else
    echo -e "${YELLOW}${WARNING} WARNING: Some files need formatting${NC}"
    echo -e "${YELLOW}   Run: npm run format${NC}"
    read -p "Auto-format now? (Y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        npm run format
        echo -e "${GREEN}${CHECK} Files formatted${NC}"
    fi
fi
echo ""

# =============================================================================
# CHECK 7: Production build test
# =============================================================================
echo -e "${BLUE}${INFO} Check 7: Production build test${NC}"
echo -e "${YELLOW}   This may take 1-2 minutes...${NC}"

if npm run build > /tmp/build.log 2>&1; then
    echo -e "${GREEN}${CHECK} PASSED: Production build successful${NC}"
else
    echo -e "${RED}${CROSS} FAILED: Production build failed${NC}"
    echo -e "${YELLOW}   Check /tmp/build.log for details${NC}"
    tail -20 /tmp/build.log
    FAILED=1
fi
echo ""

# =============================================================================
# CHECK 8: Security vulnerabilities
# =============================================================================
echo -e "${BLUE}${INFO} Check 8: Security audit${NC}"

AUDIT_OUTPUT=$(npm audit --audit-level=high 2>&1)
CRITICAL_COUNT=$(echo "$AUDIT_OUTPUT" | grep -o "critical" | wc -l || echo 0)

if [ "$CRITICAL_COUNT" -eq 0 ]; then
    echo -e "${GREEN}${CHECK} PASSED: No critical vulnerabilities${NC}"
else
    echo -e "${YELLOW}${WARNING} WARNING: $CRITICAL_COUNT critical vulnerabilities found${NC}"
    echo -e "${YELLOW}   Run: npm audit fix${NC}"
    # Don't fail on vulnerabilities (they may be in dependencies)
fi
echo ""

# =============================================================================
# CHECK 9: Files to be committed
# =============================================================================
echo -e "${BLUE}${INFO} Check 9: Review staged files${NC}"

STAGED_COUNT=$(git diff --cached --name-only | wc -l)

if [ "$STAGED_COUNT" -eq 0 ]; then
    echo -e "${YELLOW}${WARNING} No files staged for commit${NC}"
    echo -e "${YELLOW}   Run: git add <files>${NC}"
    exit 1
fi

echo -e "${GREEN}${CHECK} $STAGED_COUNT files staged${NC}"
echo ""
echo "Files to be committed:"
git diff --cached --name-only | head -20

if [ "$STAGED_COUNT" -gt 20 ]; then
    echo "... and $((STAGED_COUNT - 20)) more files"
fi
echo ""

# =============================================================================
# CHECK 10: Commit message validation
# =============================================================================
echo -e "${BLUE}${INFO} Check 10: Commit message format${NC}"
echo ""
read -p "Enter your commit message: " COMMIT_MSG

if echo "$COMMIT_MSG" | npx commitlint --quiet 2>/dev/null; then
    echo -e "${GREEN}${CHECK} PASSED: Commit message is valid${NC}"
else
    echo -e "${RED}${CROSS} FAILED: Invalid commit message format${NC}"
    echo -e "${YELLOW}   Format: type(scope): message${NC}"
    echo -e "${YELLOW}   Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore${NC}"
    echo ""
    echo "Examples:"
    echo "  feat: add rate limiting middleware"
    echo "  fix: resolve React hooks violation"
    echo "  docs: update security documentation"
    FAILED=1
fi
echo ""

# =============================================================================
# SUMMARY
# =============================================================================
echo "========================================"
echo "  📊 SUMMARY"
echo "========================================"
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}${CHECK} All critical checks passed!${NC}"
    echo ""
    echo "Next steps:"
    echo "1. Review staged files above"
    echo "2. Commit with: git commit -m \"$COMMIT_MSG\""
    echo "3. Push with: git push origin master"
    echo ""
    echo -e "${YELLOW}⚠️  IMPORTANT: Rotate API keys after first push${NC}"
    echo -e "${YELLOW}   See: SECURITY_SETUP.md${NC}"
    echo ""
    
    read -p "Proceed with commit? (Y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Nn]$ ]]; then
        git commit -m "$COMMIT_MSG"
        echo -e "${GREEN}${CHECK} Committed successfully!${NC}"
        echo ""
        read -p "Push to remote? (Y/n): " -n 1 -r
        echo
        if [[ ! $REPLY =~ ^[Nn]$ ]]; then
            git push origin master
            echo -e "${GREEN}${CHECK} Pushed to remote!${NC}"
        fi
    fi
else
    echo -e "${RED}${CROSS} Some checks failed!${NC}"
    echo ""
    echo "Please fix the issues above before pushing."
    exit 1
fi

echo ""
echo "Done! 🎉"
