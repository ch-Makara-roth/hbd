#!/bin/bash

# Happy Birthday Website Deployment Script
# This script helps you build and deploy your birthday website

echo "🎂 Happy Birthday Website Deployment Script"
echo "============================================"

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
    print_error "Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    print_error "npm is not installed. Please install npm first."
    exit 1
fi

print_love "Starting deployment process..."

# Check if package.json exists
if [ ! -f "package.json" ]; then
    print_error "package.json not found. Are you in the correct directory?"
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    print_status "Installing dependencies..."
    npm install
    if [ $? -ne 0 ]; then
        print_error "Failed to install dependencies"
        exit 1
    fi
    print_success "Dependencies installed successfully!"
else
    print_status "Dependencies already installed, skipping..."
fi

# Check if images directory exists and has content
if [ ! -d "public/images" ] || [ -z "$(ls -A public/images 2>/dev/null | grep -E '\.(jpg|jpeg|png|gif|webp)$')" ]; then
    print_warning "No images found in public/images directory!"
    print_warning "The website will work but consider adding photos for the best experience."
    print_warning "See public/images/README.md for details."
fi

# Build the project
print_status "Building the project..."
npm run build
if [ $? -ne 0 ]; then
    print_error "Build failed! Please check the error messages above."
    exit 1
fi

# Export static files
print_status "Exporting static files..."
npm run export
if [ $? -ne 0 ]; then
    print_error "Export failed! Please check the error messages above."
    exit 1
fi

print_success "Build completed successfully!"

# Check if out directory was created
if [ ! -d "out" ]; then
    print_error "Output directory 'out' was not created"
    exit 1
fi

print_love "Your birthday website is ready! 🎉"
echo ""
echo "📁 Static files are in the 'out' directory"
echo ""
echo "🚀 Deployment Options:"
echo "   1. Netlify: Drag and drop the 'out' folder to netlify.com"
echo "   2. Vercel: Run 'npx vercel --prod' in this directory"
echo "   3. GitHub Pages: Upload 'out' folder contents to your repository"
echo "   4. Any web server: Upload 'out' folder contents to your hosting"
echo ""

# Offer to open the built site locally
if command -v python3 &> /dev/null; then
    echo "💻 Want to preview locally? (y/n)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Starting local server..."
        echo "🌐 Open http://localhost:8000 in your browser"
        echo "Press Ctrl+C to stop the server"
        cd out && python3 -m http.server 8000
    fi
elif command -v python &> /dev/null; then
    echo "💻 Want to preview locally? (y/n)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_status "Starting local server..."
        echo "🌐 Open http://localhost:8000 in your browser"
        echo "Press Ctrl+C to stop the server"
        cd out && python -m SimpleHTTPServer 8000
    fi
else
    echo "💻 To preview locally, run a web server in the 'out' directory"
fi

print_love "Happy Birthday! May this surprise bring joy and smiles! 💕"
