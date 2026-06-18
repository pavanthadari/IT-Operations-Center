#!/bin/bash

# Colors
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║  IT Operations Dashboard - Verification Script             ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Track results
CHECKS=0
PASSED=0
FAILED=0

echo -e "${BLUE}System Checks:${NC}"
if docker --version > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Docker installed"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Docker installed"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if docker-compose --version > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Docker Compose installed"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Docker Compose installed"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if git --version > /dev/null 2>&1; then
    echo -e "${GREEN}✓${NC} Git installed"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Git installed"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

echo ""
echo -e "${BLUE}Project Files:${NC}"

if [ -f backend/requirements.txt ]; then
    echo -e "${GREEN}✓${NC} Backend requirements.txt exists"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Backend requirements.txt missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if [ -f frontend/package.json ]; then
    echo -e "${GREEN}✓${NC} Frontend package.json exists"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Frontend package.json missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if [ -f docker-compose.yml ]; then
    echo -e "${GREEN}✓${NC} docker-compose.yml exists"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} docker-compose.yml missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

echo ""
echo -e "${BLUE}Backend Files:${NC}"

if [ -f backend/app/main.py ]; then
    echo -e "${GREEN}✓${NC} Backend main.py exists"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Backend main.py missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if [ -d backend/app/routes ]; then
    route_count=$(ls backend/app/routes/*.py 2>/dev/null | wc -l)
    echo -e "${GREEN}✓${NC} Backend routes ($route_count files)"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Backend routes missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

echo ""
echo -e "${BLUE}Frontend Files:${NC}"

if [ -f frontend/src/App.tsx ]; then
    echo -e "${GREEN}✓${NC} Frontend App.tsx exists"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Frontend App.tsx missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

if [ -d frontend/src/components ]; then
    comp_count=$(ls frontend/src/components/*.tsx 2>/dev/null | wc -l)
    echo -e "${GREEN}✓${NC} Frontend components ($comp_count files)"
    PASSED=$((PASSED + 1))
else
    echo -e "${RED}✗${NC} Frontend components missing"
    FAILED=$((FAILED + 1))
fi
CHECKS=$((CHECKS + 1))

echo ""
echo -e "${BLUE}Documentation:${NC}"

doc_files=("README.md" "START_HERE.md" "GETTING_STARTED.md" "DEPLOYMENT_GUIDE.md" "docs/ARCHITECTURE.md" "docs/API.md")
doc_count=0
for file in "${doc_files[@]}"; do
    if [ -f "$file" ]; then
        doc_count=$((doc_count + 1))
    fi
done
echo -e "${GREEN}✓${NC} Documentation ($doc_count files)"
PASSED=$((PASSED + 1))
CHECKS=$((CHECKS + 1))

echo ""
echo -e "${BLUE}Statistics:${NC}"

python_files=$(find backend/app -name "*.py" 2>/dev/null | wc -l | tr -d ' ')
ts_files=$(find frontend/src -name "*.ts*" 2>/dev/null | wc -l | tr -d ' ')
config_files=$(ls *.md *.sh docker-compose.yml 2>/dev/null | wc -l | tr -d ' ')

echo "  Python files: $python_files"
echo "  TypeScript/React files: $ts_files"
echo "  Root config/doc files: $config_files"

echo ""
echo -e "${BLUE}╔════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║ Verification Results                                       ║${NC}"
echo -e "${BLUE}╚════════════════════════════════════════════════════════════╝${NC}"
echo ""
echo -e "Total Checks: $CHECKS"
echo -e "${GREEN}Passed: $PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "${RED}Failed: $FAILED${NC}"
else
    echo -e "${GREEN}Failed: 0${NC}"
fi
echo ""

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ All checks passed! Project is ready.${NC}"
    echo ""
    echo -e "${BLUE}Next Steps:${NC}"
    echo -e "  1. Start: ${YELLOW}./setup.sh${NC}"
    echo -e "  2. Open: ${YELLOW}http://localhost:3000${NC}"
    echo -e "  3. Docs: ${YELLOW}http://localhost:8000/docs${NC}"
    exit 0
else
    echo -e "${RED}✗ Some checks failed. Please review.${NC}"
    exit 1
fi
