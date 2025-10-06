#!/bin/bash

# =============================================================================
# CHECK DEPLOYMENT STATUS
# =============================================================================
# Script để kiểm tra trạng thái deployment trên GitHub Actions và Vercel
# 
# Usage: bash scripts/check-deployment.sh
# =============================================================================

# Colors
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
echo "  🔍 DEPLOYMENT STATUS CHECK"
echo "========================================"
echo ""

# =============================================================================
# CHECK 1: Local environment variables
# =============================================================================
echo -e "${BLUE}${INFO} Check 1: Local .env.local file${NC}"

if [ -f ".env.local" ]; then
    echo -e "${GREEN}${CHECK} .env.local exists${NC}"
    
    # Check required variables
    REQUIRED_VARS=(
        "NEXT_PUBLIC_SUPABASE_URL"
        "NEXT_PUBLIC_SUPABASE_ANON_KEY"
        "SUPABASE_SERVICE_ROLE_KEY"
        "RESEND_API_KEY"
        "EMAIL_FROM"
        "EMAIL_TO"
    )
    
    MISSING=0
    for var in "${REQUIRED_VARS[@]}"; do
        if ! grep -q "^${var}=" .env.local; then
            echo -e "${RED}${CROSS} Missing: ${var}${NC}"
            MISSING=$((MISSING + 1))
        fi
    done
    
    if [ $MISSING -eq 0 ]; then
        echo -e "${GREEN}${CHECK} All required variables present${NC}"
    else
        echo -e "${RED}${CROSS} ${MISSING} variables missing${NC}"
    fi
else
    echo -e "${RED}${CROSS} .env.local not found${NC}"
    echo -e "${YELLOW}   Copy .env.example to .env.local and fill in values${NC}"
fi
echo ""

# =============================================================================
# CHECK 2: Test local build
# =============================================================================
echo -e "${BLUE}${INFO} Check 2: Test local build${NC}"
echo -e "${YELLOW}   Running npm run build...${NC}"
echo ""

if npm run build > /tmp/build.log 2>&1; then
    echo -e "${GREEN}${CHECK} Local build successful${NC}"
else
    echo -e "${RED}${CROSS} Local build failed${NC}"
    echo ""
    echo "Last 20 lines of build log:"
    tail -20 /tmp/build.log
    echo ""
    echo -e "${YELLOW}   Fix local build errors before deploying${NC}"
fi
echo ""

# =============================================================================
# CHECK 3: Git status
# =============================================================================
echo -e "${BLUE}${INFO} Check 3: Git status${NC}"

UNCOMMITTED=$(git status --porcelain | wc -l)
if [ $UNCOMMITTED -eq 0 ]; then
    echo -e "${GREEN}${CHECK} No uncommitted changes${NC}"
else
    echo -e "${YELLOW}${WARNING} ${UNCOMMITTED} uncommitted changes${NC}"
    git status --short
fi
echo ""

# =============================================================================
# CHECK 4: GitHub repository check
# =============================================================================
echo -e "${BLUE}${INFO} Check 4: GitHub connection${NC}"

REMOTE_URL=$(git config --get remote.origin.url)
if [ -n "$REMOTE_URL" ]; then
    echo -e "${GREEN}${CHECK} Remote repository: ${REMOTE_URL}${NC}"
else
    echo -e "${RED}${CROSS} No remote repository configured${NC}"
fi
echo ""

# =============================================================================
# INSTRUCTIONS
# =============================================================================
echo "========================================"
echo "  📋 NEXT STEPS"
echo "========================================"
echo ""

echo "To fix deployment issues:"
echo ""
echo "1. ${BLUE}Add GitHub Secrets:${NC}"
echo "   Go to: https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions"
echo "   Add all variables from .env.local"
echo ""
echo "2. ${BLUE}Add Vercel Environment Variables:${NC}"
echo "   Go to: https://vercel.com/cuongvongocfe/baolongscrap-vn/settings/environment-variables"
echo "   Add same variables from .env.local"
echo ""
echo "3. ${BLUE}Re-run deployment:${NC}"
echo "   git commit --allow-empty -m 'chore: trigger redeploy'"
echo "   git push"
echo ""
echo "4. ${BLUE}Check deployment status:${NC}"
echo "   GitHub Actions: https://github.com/cuongvongocfe/baolongscrap.vn/actions"
echo "   Vercel Dashboard: https://vercel.com/cuongvongocfe/baolongscrap-vn"
echo ""

echo "📚 Full guide: docs/VERCEL_DEPLOYMENT_FIX.md"
echo ""
echo "Done! 🎉"
