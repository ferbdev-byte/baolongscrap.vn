const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

console.log('🗜️  IMAGE COMPRESSION STARTING...\n');

// Target: Compress images >300KB to ~150KB with quality 70-80
const QUALITY_JPEG = 75;
const QUALITY_PNG = 80;
const TARGET_SIZE_KB = 300; // Skip if already smaller

async function compressImage(inputPath, outputPath, ext) {
  try {
    const inputStats = fs.statSync(inputPath);
    const inputSizeKB = Math.round(inputStats.size / 1024);
    
    if (inputSizeKB <= TARGET_SIZE_KB) {
      console.log(`⏭️  Skipping ${path.basename(inputPath)} (${inputSizeKB}KB - already optimized)`);
      return false;
    }
    
    let sharpInstance = sharp(inputPath);
    
    if (ext === '.jpg' || ext === '.jpeg') {
      sharpInstance = sharpInstance.jpeg({ 
        quality: QUALITY_JPEG, 
        progressive: true,
        mozjpeg: true 
      });
    } else if (ext === '.png') {
      sharpInstance = sharpInstance.png({ 
        quality: QUALITY_PNG, 
        compressionLevel: 9,
        effort: 10 
      });
    } else if (ext === '.webp') {
      sharpInstance = sharpInstance.webp({ 
        quality: QUALITY_JPEG,
        effort: 6 
      });
    }
    
    // For very large images, also resize to max 1920px width
    const metadata = await sharp(inputPath).metadata();
    if (metadata.width > 1920) {
      sharpInstance = sharpInstance.resize(1920, null, {
        withoutEnlargement: true,
        fit: 'inside'
      });
    }
    
    await sharpInstance.toFile(outputPath);
    
    const outputStats = fs.statSync(outputPath);
    const outputSizeKB = Math.round(outputStats.size / 1024);
    const savedKB = inputSizeKB - outputSizeKB;
    const savedPercent = Math.round((savedKB / inputSizeKB) * 100);
    
    console.log(`✅ ${path.basename(inputPath)}`);
    console.log(`   ${inputSizeKB}KB → ${outputSizeKB}KB (saved ${savedKB}KB, ${savedPercent}%)`);
    
    return { inputSizeKB, outputSizeKB, savedKB };
  } catch (error) {
    console.error(`❌ Error compressing ${path.basename(inputPath)}:`, error.message);
    return false;
  }
}

async function compressLargestImages() {
  const blogsDir = path.join(process.cwd(), 'public', 'blogs');
  const backupDir = path.join(blogsDir, 'originals');
  
  // Create backup directory
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
    console.log('📁 Created backup directory: /public/blogs/originals/\n');
  }
  
  // Get all images
  const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp'];
  const images = [];
  
  const files = fs.readdirSync(blogsDir);
  files.forEach(file => {
    const filePath = path.join(blogsDir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isFile()) {
      const ext = path.extname(file).toLowerCase();
      if (imageExtensions.includes(ext)) {
        const sizeKB = Math.round(stat.size / 1024);
        images.push({
          name: file,
          path: filePath,
          sizeKB: sizeKB,
          ext: ext
        });
      }
    }
  });
  
  // Sort by size and take top 20 largest
  images.sort((a, b) => b.sizeKB - a.sizeKB);
  const largestImages = images.slice(0, 20);
  
  console.log(`🎯 Compressing TOP 20 LARGEST IMAGES...\n`);
  
  let totalSaved = 0;
  let totalOriginal = 0;
  let compressed = 0;
  
  for (const img of largestImages) {
    const backupPath = path.join(backupDir, img.name);
    const tempPath = path.join(blogsDir, `temp_${img.name}`);
    
    // Backup original
    if (!fs.existsSync(backupPath)) {
      fs.copyFileSync(img.path, backupPath);
    }
    
    // Compress
    const result = await compressImage(img.path, tempPath, img.ext);
    
    if (result) {
      // Replace original with compressed
      fs.renameSync(tempPath, img.path);
      totalSaved += result.savedKB;
      totalOriginal += result.inputSizeKB;
      compressed++;
    }
    
    console.log('');
  }
  
  const totalSavedPercent = Math.round((totalSaved / totalOriginal) * 100);
  
  console.log('🎉 COMPRESSION COMPLETE!');
  console.log('================================');
  console.log(`✅ Compressed: ${compressed} images`);
  console.log(`💾 Total saved: ${totalSaved}KB (${(totalSaved/1024).toFixed(2)}MB)`);
  console.log(`📊 Average reduction: ${totalSavedPercent}%`);
  console.log(`🗂️  Originals backed up in: /public/blogs/originals/`);
}

// Install sharp if not available
try {
  require('sharp');
  compressLargestImages().catch(console.error);
} catch (error) {
  console.log('📦 Installing Sharp for image compression...');
  console.log('Run: npm install sharp');
  console.log('Then run this script again.');
}