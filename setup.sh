#!/bin/bash

# Happy Birthday Website Setup Script
# This script helps you set up the development environment

echo "💖 Happy Birthday Website Setup"
echo "==============================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
PINK='\033[0;35m'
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

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    print_error "Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    echo "Recommended version: 18.x or later"
    exit 1
else
    NODE_VERSION=$(node --version)
    print_success "Node.js is installed: $NODE_VERSION"
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed!"
    echo "npm usually comes with Node.js. Please reinstall Node.js."
    exit 1
else
    NPM_VERSION=$(npm --version)
    print_success "npm is installed: $NPM_VERSION"
fi

print_love "Setting up your romantic birthday website..."

# Check if package.json exists
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Are you in the correct directory?"
    exit 1
fi

# Install dependencies
print_status "Installing project dependencies..."
npm install

if [ $? -ne 0 ]; then
    print_error "Failed to install dependencies"
    exit 1
fi

print_success "Dependencies installed successfully!"

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    if [ -f ".env.example" ]; then
        print_status "Creating .env.local from .env.example..."
        cp .env.example .env.local
        print_success ".env.local created! You can customize it if needed."
    fi
fi

# Check if images directory has placeholder
if [ ! -d "public/images" ]; then
    print_error "Images directory not found!"
    mkdir -p public/images
    print_success "Created public/images directory"
fi

# Check for images
IMAGE_COUNT=$(find public/images -name "*.jpg" -o -name "*.jpeg" -o -name "*.png" -o -name "*.gif" -o -name "*.webp" 2>/dev/null | wc -l)
if [ "$IMAGE_COUNT" -eq 0 ]; then
    print_warning "No images found in public/images/"
    print_warning "Add your photos to make the website personal!"
    echo ""
    echo "📸 Images you should add:"
    echo "   • her-photo.jpg (main hero photo)"
    echo "   • memory1.jpg, memory2.jpg, etc. (timeline photos)"
    echo "   • special-gift.jpg (optional gift image)"
    echo ""
    echo "📖 See public/images/README.md for detailed guidelines"
else
    print_success "Found $IMAGE_COUNT image(s) in public/images/"
fi

echo ""
print_love "Setup complete! 🎉"
echo ""
echo "🚀 Next steps:"
echo "   1. Add your photos to public/images/ directory"
echo "   2. Customize the content in pages/index.tsx"
echo "   3. Run 'npm run dev' to start development server"
echo "   4. Open http://localhost:3000 to see your website"
echo ""
echo "📚 Quick customization:"
echo "   • Edit BIRTHDAY_PERSON object in pages/index.tsx"
echo "   • Update MEMORIES array with your special moments"
echo "   • Modify messages in component files"
echo ""
echo "🎁 When ready to deploy:"
echo "   • Run './deploy.sh' for easy deployment"
echo "   • Or run 'npm run export' to build static files"
echo ""

# Offer to start development server
echo "💻 Start development server now? (y/n)"
read -r response
if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
    print_status "Starting development server..."
    echo "🌐 Opening http://localhost:3000"
    echo "Press Ctrl+C to stop the server"
    echo ""

    # Try to open browser (works on macOS and some Linux distributions)
    if command -v open &> /dev/null; then
        open http://localhost:3000 &
    elif command -v xdg-open &> /dev/null; then
        xdg-open http://localhost:3000 &
    fi

    npm run dev
else
    print_love "Run 'npm run dev' when you're ready to start developing!"
fi

echo ""
print_love "Happy coding! May your website bring joy and smiles! 💕"
