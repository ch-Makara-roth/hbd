# 💖 Happy Birthday Website - Gemini Project Context

## Project Overview

This is a beautiful, romantic Happy Birthday website built with modern web technologies to create a special birthday surprise for someone you love. The site features smooth animations, romantic themes, and interactive elements designed to create an unforgettable digital birthday card experience.

## Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom romantic color scheme
- **Animations**: Framer Motion for smooth page transitions and scroll animations
- **Lottie**: Lottie React for confetti and particle effects
- **Deployment**: Static export ready for hosting anywhere

## Directory Structure

```
hbd-website/
├── components/           # React components
│   ├── HeroSection.tsx          # Main hero with animated background and photo
│   ├── TimelineSection.tsx      # Memory timeline with scroll animations
│   ├── GiftRevealSection.tsx    # Interactive gift box reveal
│   └── ClosingSection.tsx       # Typewriter effect and closing message
├── pages/               # Next.js pages
│   ├── _app.tsx               # App wrapper with global styles
│   └── index.tsx              # Main page combining all sections
├── public/              # Static assets
│   ├── images/               # Photo directory (user adds their photos here)
│   └── animations/           # Lottie animation files
├── styles/              # Global styles
│   └── globals.css           # Tailwind imports and custom animations
├── package.json         # Dependencies and scripts
├── tailwind.config.js   # Tailwind configuration with romantic theme
├── next.config.js       # Next.js configuration for static export
└── README.md           # Comprehensive setup and customization guide
```

## Key Features

### 1. Hero Section
- Large "Happy Birthday [Name]" text with animated gradient background
- Falling confetti animation using Lottie
- Fade-in photo with rotating decorative border
- Floating emoji elements (cake, party, roses)
- Smooth scroll indicator

### 2. Timeline Section
- Vertical timeline showing memories/milestones
- Scroll-triggered animations using Framer Motion
- Alternating left/right layout for visual interest
- Memory cards with photos, dates, and descriptions
- Graceful fallbacks for missing images

### 3. Gift Reveal Section
- Interactive gift box that "opens" when clicked
- Smooth opening animation with surprise reveal
- Customizable gift message
- Optional gift image display
- Floating hearts animation after reveal

### 4. Closing Section
- Typewriter effect for "I love you forever ❤️" message
- Fireworks/sparkle animations in background
- Final birthday wishes and romantic message
- Corner decorative elements (balloons, stars)

## Customization Points

### Personal Information (pages/index.tsx)
```typescript
const BIRTHDAY_PERSON = {
  name: "Beautiful",                    // Change to her name
  photoUrl: "/images/her-photo.jpg",    // Main photo path
  giftMessage: "Custom message...",     // Personal gift message
  giftImageUrl: "/images/gift.jpg"      // Optional gift image
}
```

### Memory Timeline
- Add/modify memories in the MEMORIES array
- Each memory includes: title, date, description, image, emoji
- Supports unlimited memories with automatic animations

### Visual Theme
- Romantic color palette: pinks, roses, corals, pastels
- Custom Tailwind colors defined in tailwind.config.js
- Smooth gradients and soft shadows throughout
- Responsive design for all screen sizes

### Animations
- Framer Motion for page transitions and scroll effects
- Custom CSS animations for floating elements
- Lottie animations for confetti and particles
- Intersection Observer for scroll-triggered effects

## Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Add Personal Photos**:
   - Place photos in `public/images/` directory
   - Use filenames: her-photo.jpg, memory1.jpg, memory2.jpg, etc.
   - See `public/images/README.md` for detailed guidelines

3. **Customize Content**:
   - Edit personal information in `pages/index.tsx`
   - Update memory details and descriptions
   - Modify messages in component files

4. **Development**:
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000

5. **Build for Production**:
   ```bash
   npm run export
   ```
   Creates static files in `out/` directory

## Deployment Options

- **Netlify**: Drag and drop the `out` folder
- **Vercel**: Connect GitHub repository for auto-deploy
- **GitHub Pages**: Upload `out` folder contents
- **Any Static Host**: Upload `out` folder to web server

## Mobile Optimization

- Fully responsive design
- Touch-friendly interactions
- Optimized typography scaling
- Efficient image loading with Next.js Image component
- Smooth animations on mobile devices

## Performance Features

- Static site generation for fast loading
- Optimized images and assets
- Minimal JavaScript bundle size
- Lazy loading for non-critical content
- CSS animations for smooth 60fps performance

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Progressive enhancement for older browsers
- Graceful fallbacks for animations

## Development Notes

- Uses TypeScript for type safety
- ESLint configuration for code quality
- Tailwind CSS for rapid styling
- Component-based architecture for maintainability
- Custom hooks for animation triggers

## User Experience

1. **Loading**: Romantic loading screen with heart animation
2. **Hero**: Immediate visual impact with birthday message
3. **Timeline**: Engaging scroll experience revealing memories
4. **Gift**: Interactive surprise element
5. **Closing**: Emotional conclusion with typewriter effect
6. **Mobile**: Optimized touch interactions throughout

## Privacy & Security

- No external data collection
- All content stored locally in the project
- No user accounts or databases required
- Images and content controlled by site owner
- Static deployment means no server vulnerabilities

## Potential Enhancements

- Background music integration
- Email sharing functionality
- Social media integration
- Photo gallery modal
- Guest book feature
- Countdown timer to birthday
- Multi-language support

---

**Perfect for**: Romantic birthday surprises, anniversaries, special occasions
**Difficulty**: Beginner to intermediate (with detailed documentation)
**Time to setup**: 30-60 minutes with photos ready
**Maintenance**: None required after deployment

*Made with ❤️ for creating unforgettable digital birthday surprises!*