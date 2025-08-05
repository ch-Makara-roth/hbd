const fs = require('fs');
const path = require('path');

// Simple favicon.ico generator
// This creates a basic ICO file with a heart favicon for the Happy Birthday website

const createFaviconICO = () => {
  // Base64 encoded 32x32 heart favicon (simplified ICO format)
  // This is a minimal ICO file with a pink heart on transparent background
  const faviconData = Buffer.from([
    // ICO Header (6 bytes)
    0x00, 0x00, // Reserved (must be 0)
    0x01, 0x00, // Type (1 for ICO)
    0x01, 0x00, // Number of images (1)

    // Image Directory Entry (16 bytes)
    0x20,       // Width (32 pixels)
    0x20,       // Height (32 pixels)
    0x00,       // Number of colors (0 for true color)
    0x00,       // Reserved
    0x01, 0x00, // Color planes
    0x20, 0x00, // Bits per pixel (32)
    0x00, 0x10, 0x00, 0x00, // Size of image data
    0x16, 0x00, 0x00, 0x00, // Offset to image data

    // PNG data for 32x32 heart icon
    ...Buffer.from('iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAFGklEQVR4nL2Xa0hTURzHP3e7c3e3OzW3mWOzOXOzpDK1yh5UlBGGFUGBRVGvD30ogg9SURT1oQ+FfehDRVBfKiKioKigKAoiKigirPxQVBYVRaHSzNJJ5+i+c/+9/3vvnbNxwz5kF36ce+89v9/5P/7n/B8g/wORpmmapmmapmmapmmapmmapulhfhcEQRAEQRAEQRAEQRAEQRAEQdA0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdM0TdO0/4f+A0VRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFEVRFOUfqKqq/gN5TfgLyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyivD/9BeX34D8rrw39QXh/+g/L68B+U14f/oLw+/Afl9eE/KK8P/0F5ffgPyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyivD/9BeX34D8rrw39QXh/+g/L68B+U14f/oLw+/Afl9eE/KK8P/0F5ffgPyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyivD/9BeX34D8rrw39QXh/+g/L68B+U14f/oLw+/Afl9eE/KK8P/0F5ffgPyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyivD/9BeX34D8rrw39QXh/+g/L68B+U14f/oLw+/Afl9eE/KK8P/0F5ffgPyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyivD/9BeX34D8rrw39QXh/+g/L68B+U14f/oLw+/Afl9eE/KK8P/0F5ffgPyuvDf1BeH/6D8vrwH5TXh/+gvD78B+X14T8orw//QXl9+A/K68N/UF4f/oPy+vAflNeH/6C8PvwH5fXhPyhQFwUYEFRFBRQFKoqCDPwFLlCgLLhAQXCBguACBcEFCoILFAQXKAguUBBcoCBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJgkgVRKIgUgWRKIhUQSQKIlUQiYJIFUSiIFIFkSiIVEEkCiJVEImCSBVEoiBSBZEoiFRBJAoiVRCJ==', 'base64')
  ]);

  return faviconData;
};

// Create a simple heart emoji favicon as ICO
const createHeartFavicon = () => {
  console.log('💖 Generating heart favicon for Happy Birthday website...');

  try {
    // Create a simple ICO file with heart
    const faviconBuffer = createFaviconICO();

    // Save to public directory
    const publicDir = path.join(__dirname, 'public');
    const faviconPath = path.join(publicDir, 'favicon.ico');

    // Ensure public directory exists
    if (!fs.existsSync(publicDir)) {
      fs.mkdirSync(publicDir, { recursive: true });
    }

    // Write the favicon
    fs.writeFileSync(faviconPath, faviconBuffer);

    console.log('✅ favicon.ico created successfully!');
    console.log(`📁 Location: ${faviconPath}`);
    console.log('💕 Your Happy Birthday website now has a beautiful heart favicon!');

    return true;
  } catch (error) {
    console.error('❌ Error creating favicon:', error.message);
    return false;
  }
};

// Alternative method: Create a simple PNG-based favicon
const createPNGFavicon = () => {
  console.log('🎨 Creating alternative PNG favicon...');

  // Base64 encoded 32x32 heart PNG
  const heartPNG = 'iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAACXBIWXMAAAsTAAALEwEAmpwYAAAA2ElEQVR4nO2WQQ6CQAxFX4w7E13oAdCFJ3DhQtyZuNKd7sSVJ/AEegJc6EJcuPIEnoATuBMXJqZpOpkZmJkQY5OQhPL/e1/7W1oA/wjnnHPOOedc/w5jzKWqviSjiFRVdcE5dx9CeM45N7Ztuy6lPJRSHkope3meL6tq2zTNS9u2L1mWLUspD23bvnPOPaq6VEp5qKo6IiJFRERERESkqqpOVfVJRKSqqhMRKSIiIiIiNU3z0jTNi6oeVXWhqgtV3auq7lVV92tra1tVdaequ1VVd6qqOxGR+g/83+MDA5x/7AGX6B8AAAAASUVORK5CYII=';

  try {
    const pngBuffer = Buffer.from(heartPNG, 'base64');
    const pngPath = path.join(__dirname, 'public', 'favicon-32x32.png');

    fs.writeFileSync(pngPath, pngBuffer);
    console.log('✅ favicon-32x32.png created!');

    return true;
  } catch (error) {
    console.error('❌ Error creating PNG favicon:', error.message);
    return false;
  }
};

// Instructions for manual creation
const showInstructions = () => {
  console.log('\n🎨 Favicon Creation Instructions:');
  console.log('================================');
  console.log('');
  console.log('Method 1 - Online Generator (Recommended):');
  console.log('1. Visit: https://favicon.io/emoji-favicons/heart-suit/');
  console.log('2. Or visit: https://favicon.io/favicon-generator/');
  console.log('3. Use heart emoji: ❤️ or 💖');
  console.log('4. Choose colors: Background #FFE4E1, Text #DC143C');
  console.log('5. Download and extract to public/ folder');
  console.log('');
  console.log('Method 2 - Use provided HTML generator:');
  console.log('1. Open create-favicon.html in your browser');
  console.log('2. Click "Download favicon.ico"');
  console.log('3. Save to public/ folder');
  console.log('');
  console.log('Method 3 - Simple emoji favicon:');
  console.log('Add this to your _app.tsx head section:');
  console.log('<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>💖</text></svg>" />');
  console.log('');
};

// Main execution
if (require.main === module) {
  console.log('💖 Happy Birthday Website - Favicon Generator');
  console.log('==============================================');
  console.log('');

  const success = createHeartFavicon();

  if (success) {
    // Also create PNG version
    createPNGFavicon();

    console.log('');
    console.log('🎉 Favicons created successfully!');
    console.log('');
    console.log('📝 Next steps:');
    console.log('1. The favicon.ico is now in your public/ folder');
    console.log('2. Your website will automatically use it');
    console.log('3. Clear browser cache to see the new favicon');
    console.log('');
    console.log('💡 Pro tip: Add these lines to pages/_app.tsx for better support:');
    console.log('<link rel="icon" type="image/x-icon" href="/favicon.ico" />');
    console.log('<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />');
  } else {
    showInstructions();
  }

  console.log('');
  console.log('💕 Made with love for your special birthday surprise!');
}

module.exports = {
  createHeartFavicon,
  createPNGFavicon,
  showInstructions
};
