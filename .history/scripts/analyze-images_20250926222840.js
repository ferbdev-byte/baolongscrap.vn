const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('📊 ANALYZING IMAGES IN /public/blogs/...\n');

// Get all image files and their sizes
const blogsDir = path.join(process.cwd(), 'public', 'blogs');
const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
const images = [];

function analyzeImages(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (imageExtensions.includes(ext)) {
        const sizeKB = Math.round(stat.size / 1024);
        images.push({
          name: file,
          path: filePath,
          sizeKB: sizeKB,
          sizeMB: (sizeKB / 1024).toFixed(2)
        });
      }
    }
  });
}

try {
  analyzeImages(blogsDir);
  
  // Sort by size (largest first)
  images.sort((a, b) => b.sizeKB - a.sizeKB);
  
  console.log('🔍 TOP 10 LARGEST IMAGES:');
  console.log('=============================================');
  images.slice(0, 10).forEach((img, index) => {
    const sizeColor = img.sizeKB > 300 ? '🔴' : img.sizeKB > 150 ? '🟡' : '🟢';
    console.log(`${index + 1}. ${sizeColor} ${img.name}`);
    console.log(`   Size: ${img.sizeKB}KB (${img.sizeMB}MB)`);
    console.log('');
  });
  
  // Calculate total size
  const totalSizeKB = images.reduce((sum, img) => sum + img.sizeKB, 0);
  const totalSizeMB = (totalSizeKB / 1024).toFixed(2);
  
  console.log(`📊 SUMMARY:`);
  console.log(`Total images: ${images.length}`);
  console.log(`Total size: ${totalSizeKB}KB (${totalSizeMB}MB)`);
  console.log(`Average size: ${Math.round(totalSizeKB / images.length)}KB`);
  
  // Find images > 300KB (need compression)
  const largeImages = images.filter(img => img.sizeKB > 300);
  console.log(`🔴 Images > 300KB: ${largeImages.length}`);
  
  if (largeImages.length > 0) {
    console.log('\n🚨 RECOMMENDED FOR COMPRESSION:');
    largeImages.forEach(img => {
      console.log(`- ${img.name} (${img.sizeKB}KB)`);
    });
    
    // Calculate potential savings (assuming 60% compression)
    const potentialSavings = largeImages.reduce((sum, img) => sum + img.sizeKB * 0.6, 0);
    console.log(`\n💡 Potential savings: ~${Math.round(potentialSavings)}KB (${(potentialSavings/1024).toFixed(2)}MB)`);
  }
  
} catch (error) {
  console.error('❌ Error analyzing images:', error.message);
}

console.log('\n✅ Analysis complete!');
console.log('\n📝 Next steps:');
console.log('1. Use online tools like TinyPNG or Squoosh.app');
console.log('2. Or use local tools like imagemin, sharp, or cwebp');
console.log('3. Target: Reduce images >300KB to <150KB');
console.log('4. Keep originals as backup');