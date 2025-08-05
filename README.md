# 💖 Happy Birthday Website

A beautiful, romantic Happy Birthday website built with Next.js, Tailwind CSS, Framer Motion, and Lottie animations. Perfect for creating a special birthday surprise for someone you love!

## ✨ Features

- **Hero Section**: Animated gradient background, falling confetti, fade-in photo, and large birthday message
- **Timeline Section**: Vertical scroll animations showcasing your favorite memories together
- **Gift Reveal Section**: Interactive gift box that opens to reveal a special message
- **Closing Section**: Typewriter effect with "I love you forever" message and floating hearts
- **Fully Responsive**: Works beautifully on all devices
- **Smooth Animations**: Powered by Framer Motion for buttery smooth transitions
- **Romantic Theme**: Pink, red, and pastel color scheme perfect for romantic occasions

## 🚀 Quick Start

### Prerequisites

- Node.js 16.x or later
- npm or yarn

### Installation

1. **Clone or download this project**
   ```bash
   cd hbd-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

2. **Add your photos** (see Customization section below)

3. **Favicon is ready!** The heart favicon has been automatically generated

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

### Build for Production

```bash
npm run export
# or
yarn export
```

This will create a static export in the `out` folder that you can host anywhere!

## 🎨 Customization

### 1. Personal Information

Edit `pages/index.tsx` to customize the birthday person's details:

```typescript
const BIRTHDAY_PERSON = {
  name: "Her Name", // Change this to her actual name
  photoUrl: "/images/her-photo.jpg", // Path to her photo
  giftMessage: "Your custom message here...", // Special gift message
  giftImageUrl: "/images/special-gift.jpg" // Optional gift image
}
```

### 2. Add Photos

Add photos to the `public/images/` directory:

- `her-photo.jpg` - Main photo for the hero section
- `memory1.jpg` - First memory photo
- `memory2.jpg` - Second memory photo
- `memory3.jpg` - Third memory photo
- `memory4.jpg` - Fourth memory photo
- `memory5.jpg` - Fifth memory photo
- `special-gift.jpg` - Optional gift reveal image

### 3. Favicon
The website comes with a beautiful heart-themed favicon automatically generated:
- `favicon.ico` - Main favicon file (already created)
- `favicon-32x32.png` - 32x32 PNG version
- `favicon-16x16.png` - 16x16 PNG version  
- `apple-touch-icon.png` - Apple touch icon
- `favicon.svg` - Scalable vector version

**Customizing the Favicon:**
- Option 1: Use the included `create-favicon.html` - open in browser and download
- Option 2: Visit [favicon.io](https://favicon.io/emoji-favicons/heart-suit/) for heart emoji
- Option 3: Use online generators with heart emoji ❤️ or 💖

### 3. Customize Memories

Edit the `MEMORIES` array in `pages/index.tsx`:

```typescript
const MEMORIES = [
  {
    id: 1,
    title: "Your Memory Title",
    date: "When it happened",
    description: "A short description of this special moment",
    imageUrl: "/images/your-photo.jpg",
    emoji: "💫" // Choose an emoji that represents this memory
  },
  // Add more memories...
]
```

### 4. Customize Messages

- **Hero Section**: Edit the subtitle in `components/HeroSection.tsx`
- **Timeline**: Change the section title and description in `components/TimelineSection.tsx`
- **Gift Message**: Update the default message in `components/GiftRevealSection.tsx`
- **Closing Message**: Modify the typewriter text in `components/ClosingSection.tsx`

### 5. Colors and Styling

The romantic color scheme is defined in `tailwind.config.js`:

```javascript
romantic: {
  pink: '#FFB6C1',
  rose: '#FF69B4',
  coral: '#FF7F7F',
  peach: '#FFCCCB',
  lavender: '#E6E6FA',
  blush: '#FFC0CB',
  crimson: '#DC143C',
  burgundy: '#800020',
}
```

You can modify these colors to match your preference!

## 🎭 Advanced Customization

### Add Lottie Animations

1. Download Lottie animation JSON files from [LottieFiles](https://lottiefiles.com/)
2. Add them to `public/animations/`
3. Update the animation loading in components

### Add Background Music

Uncomment the audio element in `pages/index.tsx` and add your music file to `public/audio/`.

### Custom Animations

All animations are built with Framer Motion. You can customize them by editing the motion components in each section.

## 📱 Mobile Optimization

The website is fully responsive and optimized for:
- Mobile phones (320px+)
- Tablets (768px+)
- Desktop (1024px+)

## 🎪 Hosting

### GitHub Pages

1. Build the project: `npm run export`
2. Push the `out` folder to a GitHub repository
3. Enable GitHub Pages in repository settings

### Netlify

1. Build the project: `npm run export`
2. Drag and drop the `out` folder to Netlify

### Vercel

1. Connect your repository to Vercel
2. Deploy automatically on push

### Custom Domain
When using a custom domain, the favicon will automatically work across all browsers and devices.

## 🎁 Tips for the Perfect Birthday Surprise

1. **High-quality photos**: Use clear, high-resolution images for the best visual impact
2. **Personal touches**: Include inside jokes, special dates, and meaningful moments
3. **Mobile preview**: Test on mobile since many people will view it on their phones
4. **Share the link**: Send the website link as your birthday surprise!

## 🛠️ Tech Stack

- **Next.js 14** - React framework for production
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library for React
- **Lottie React** - Render After Effects animations
- **React Intersection Observer** - Scroll-triggered animations
- **TypeScript** - Type safety and better development experience

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 💝 Support

If you found this project helpful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting any bugs you find
- 💡 Suggesting new features
- 📢 Sharing it with others who might need it

---

**Made with ❤️ for creating beautiful birthday surprises!**

*Remember: The best gift is showing someone how much they mean to you. This website is just the vessel for your love!* 💕