// Temporary fix for Contentlayer on Windows
// Run this before npm run dev

const fs = require('fs');
const path = require('path');

// Fix .contentlayer paths
const contentlayerDir = path.join(process.cwd(), '.contentlayer');
const generatedDir = path.join(contentlayerDir, 'generated');

// Ensure directories exist
if (!fs.existsSync(contentlayerDir)) {
  fs.mkdirSync(contentlayerDir, { recursive: true });
}

if (!fs.existsSync(generatedDir)) {
  fs.mkdirSync(generatedDir, { recursive: true });
}

// Create a simple index file if it doesn't exist
const indexPath = path.join(generatedDir, 'index.mjs');
if (!fs.existsSync(indexPath)) {
  fs.writeFileSync(indexPath, `// Auto-generated Contentlayer file
export { allBlogs } from './Blog/_index.mjs';
export { allDocuments } from './allDocuments.mjs';
`);
}

console.log('✅ Contentlayer Windows fix applied');