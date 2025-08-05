#!/bin/bash

# Happy Birthday Website Demo Script
# This script demonstrates all features and runs basic tests

echo "🎂 Happy Birthday Website Demo & Test Suite"
echo "============================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PINK='\033[0;35m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_love() {
    echo -e "${PINK}💖 $1${NC}"
}

print_demo() {
    echo -e "${CYAN}[DEMO]${NC} $1"
}

# Test counter
TESTS_RUN=0
TESTS_PASSED=0
TESTS_FAILED=0

# Function to run a test
run_test() {
    local test_name="$1"
    local test_command="$2"
    local expected_result="$3"

    ((TESTS_RUN++))
    print_status "Running test: $test_name"

    if eval "$test_command" > /dev/null 2>&1; then
        if [ "$expected_result" = "pass" ]; then
            print_success "✓ $test_name"
            ((TESTS_PASSED++))
        else
            print_error "✗ $test_name (expected to fail but passed)"
            ((TESTS_FAILED++))
        fi
    else
        if [ "$expected_result" = "fail" ]; then
            print_success "✓ $test_name (correctly failed as expected)"
            ((TESTS_PASSED++))
        else
            print_error "✗ $test_name"
            ((TESTS_FAILED++))
        fi
    fi
}

# Check prerequisites
print_love "Starting demo and test suite..."
echo ""

# Test 1: Check Node.js installation
run_test "Node.js installation" "command -v node" "pass"

# Test 2: Check npm installation
run_test "npm installation" "command -v npm" "pass"

# Test 3: Check package.json exists
run_test "package.json exists" "test -f package.json" "pass"

# Test 4: Check if dependencies can be installed
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies for demo..."
    npm install --silent
fi
run_test "Dependencies installation" "test -d node_modules" "pass"

# Test 5: Check project structure
print_demo "Checking project structure..."
run_test "Components directory exists" "test -d components" "pass"
run_test "Pages directory exists" "test -d pages" "pass"
run_test "Public directory exists" "test -d public" "pass"
run_test "Styles directory exists" "test -d styles" "pass"

# Test 6: Check essential files
print_demo "Verifying essential files..."
run_test "Main page exists" "test -f pages/index.tsx" "pass"
run_test "App component exists" "test -f pages/_app.tsx" "pass"
run_test "Global styles exist" "test -f styles/globals.css" "pass"
run_test "Tailwind config exists" "test -f tailwind.config.js" "pass"
run_test "Next.js config exists" "test -f next.config.js" "pass"

# Test 7: Check components
print_demo "Verifying React components..."
run_test "HeroSection component" "test -f components/HeroSection.tsx" "pass"
run_test "TimelineSection component" "test -f components/TimelineSection.tsx" "pass"
run_test "GiftRevealSection component" "test -f components/GiftRevealSection.tsx" "pass"
run_test "ClosingSection component" "test -f components/ClosingSection.tsx" "pass"
run_test "LoadingScreen component" "test -f components/LoadingScreen.tsx" "pass"

# Test 8: Check TypeScript compilation
print_demo "Testing TypeScript compilation..."
run_test "TypeScript compilation" "npx tsc --noEmit" "pass"

# Test 9: Check if build works
print_demo "Testing build process..."
run_test "Next.js build" "npm run build" "pass"

# Test 10: Check if export works
print_demo "Testing static export..."
run_test "Static export" "npm run export" "pass"
run_test "Output directory created" "test -d out" "pass"

# Test 11: Check output files
if [ -d "out" ]; then
    print_demo "Verifying exported files..."
    run_test "HTML files generated" "find out -name '*.html' | grep -q ." "pass"
    run_test "CSS files generated" "find out -name '*.css' | grep -q ." "pass"
    run_test "JS files generated" "find out -name '*.js' | grep -q ." "pass"
fi

# Test 12: Check image directory setup
print_demo "Checking image directory..."
run_test "Images directory exists" "test -d public/images" "pass"
if [ -f "public/images/README.md" ]; then
    print_success "✓ Image instructions available"
else
    print_warning "Image instructions missing"
fi

# Check for actual images
IMAGE_COUNT=$(find public/images -name "*.jpg" -o -name "*.jpeg" -o -name "*.png" -o -name "*.gif" -o -name "*.webp" 2>/dev/null | wc -l)
if [ "$IMAGE_COUNT" -gt 0 ]; then
    print_success "✓ Found $IMAGE_COUNT image(s) in public/images/"
else
    print_warning "⚠ No images found - website will use placeholders"
fi

# Test 13: Check animation files
print_demo "Checking animation assets..."
run_test "Animations directory exists" "test -d public/animations" "pass"
if [ -f "public/animations/confetti.json" ]; then
    print_success "✓ Confetti animation available"
else
    print_warning "Confetti animation missing - will use fallback"
fi

# Test 14: ESLint check
print_demo "Running code quality checks..."
if command -v npx > /dev/null 2>&1; then
    run_test "ESLint validation" "npx eslint . --ext .ts,.tsx --max-warnings 10" "pass"
else
    print_warning "ESLint not available for quality check"
fi

# Feature demonstrations
echo ""
print_love "🎭 Feature Demonstrations"
echo "========================"

echo ""
print_demo "1. Hero Section Features:"
echo "   ✨ Animated gradient background"
echo "   🎊 Falling confetti animation (Lottie + fallback)"
echo "   📸 Rotating photo border with sparkle effects"
echo "   💖 Floating emoji elements"
echo "   📱 Fully responsive design"

echo ""
print_demo "2. Timeline Section Features:"
echo "   📅 Vertical memory timeline"
echo "   🎬 Scroll-triggered animations (Framer Motion)"
echo "   🔄 Alternating left/right layout"
echo "   🖼️ Image fallbacks for missing photos"
echo "   💫 Smooth intersection observer effects"

echo ""
print_demo "3. Gift Reveal Section Features:"
echo "   🎁 Interactive gift box animation"
echo "   ✨ Click-to-open with smooth transitions"
echo "   💌 Customizable surprise message"
echo "   💕 Floating hearts after reveal"
echo "   🔄 Reset functionality for multiple opens"

echo ""
print_demo "4. Closing Section Features:"
echo "   ⌨️ Typewriter effect animation"
echo "   🎆 Fireworks background animation"
echo "   💖 Floating hearts and decorative elements"
echo "   🎨 Corner balloon and star decorations"
echo "   📱 Mobile-optimized typography"

echo ""
print_demo "5. Technical Features:"
echo "   🚀 Static site generation (no server needed)"
echo "   📱 Mobile-first responsive design"
echo "   ⚡ Optimized performance and loading"
echo "   🎨 Custom Tailwind CSS romantic theme"
echo "   🔧 TypeScript for type safety"
echo "   📦 Easy deployment with export script"

# Performance metrics
echo ""
print_demo "📊 Performance Metrics:"
if [ -d "out" ]; then
    TOTAL_SIZE=$(du -sh out 2>/dev/null | cut -f1)
    HTML_COUNT=$(find out -name "*.html" | wc -l)
    CSS_COUNT=$(find out -name "*.css" | wc -l)
    JS_COUNT=$(find out -name "*.js" | wc -l)

    echo "   📁 Total build size: $TOTAL_SIZE"
    echo "   📄 HTML files: $HTML_COUNT"
    echo "   🎨 CSS files: $CSS_COUNT"
    echo "   ⚙️ JavaScript files: $JS_COUNT"
else
    echo "   ⚠️ Build output not found - run export first"
fi

# Customization guide
echo ""
print_demo "🎨 Quick Customization Guide:"
echo "   1. Edit BIRTHDAY_PERSON in pages/index.tsx"
echo "   2. Update MEMORIES array with your moments"
echo "   3. Add photos to public/images/ directory"
echo "   4. Modify romantic colors in tailwind.config.js"
echo "   5. Customize messages in component files"

# Deployment options
echo ""
print_demo "🚀 Deployment Options:"
echo "   • ./deploy.sh - Automated deployment script"
echo "   • Netlify: Drag & drop 'out' folder"
echo "   • Vercel: Git integration or CLI deploy"
echo "   • GitHub Pages: Upload 'out' contents"
echo "   • Any static host: Upload 'out' folder"

# Browser compatibility
echo ""
print_demo "🌐 Browser Support:"
echo "   ✅ Chrome (latest)"
echo "   ✅ Firefox (latest)"
echo "   ✅ Safari (latest)"
echo "   ✅ Edge (latest)"
echo "   📱 Mobile browsers (iOS Safari, Chrome Mobile)"
echo "   🔧 Progressive enhancement for older browsers"

# Test results summary
echo ""
print_love "📊 Test Results Summary"
echo "======================="
echo "Tests run: $TESTS_RUN"
print_success "Tests passed: $TESTS_PASSED"
if [ $TESTS_FAILED -gt 0 ]; then
    print_error "Tests failed: $TESTS_FAILED"
else
    print_success "Tests failed: $TESTS_FAILED"
fi

if [ $TESTS_FAILED -eq 0 ]; then
    echo ""
    print_love "🎉 All tests passed! Your birthday website is ready!"
    print_success "✨ Everything looks perfect for creating magical moments!"
else
    echo ""
    print_warning "⚠️ Some tests failed. Check the output above for details."
    print_status "The website may still work, but some features might be limited."
fi

echo ""
print_demo "🎁 Ready to surprise someone special?"
echo "   1. Add personal photos and customize content"
echo "   2. Run 'npm run dev' to preview locally"
echo "   3. Run './deploy.sh' when ready to go live"
echo "   4. Share the URL and watch their face light up! 💕"

echo ""
print_love "Made with ❤️ for creating unforgettable birthday surprises!"
print_love "May this website bring joy, smiles, and happy tears! 🥺💖"
