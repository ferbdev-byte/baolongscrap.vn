const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Next.js with Contentlayer on Windows...');

// First, let contentlayer generate
console.log('📝 Generating Contentlayer documents...');

const child = spawn('npm', ['run', 'dev'], {
  stdio: ['inherit', 'pipe', 'pipe'],
  shell: true,
  cwd: process.cwd()
});

let contentlayerReady = false;
let nextReady = false;

child.stdout.on('data', (data) => {
  const output = data.toString();
  process.stdout.write(output);
  
  // Check for contentlayer completion
  if (output.includes('Generated') && output.includes('documents in .contentlayer')) {
    if (!contentlayerReady) {
      console.log('✅ Contentlayer documents generated successfully!');
      contentlayerReady = true;
    }
  }
  
  // Check for Next.js ready
  if (output.includes('Ready in') || output.includes('compiled successfully')) {
    if (!nextReady) {
      console.log('🎉 Next.js development server is ready!');
      nextReady = true;
    }
  }
});

child.stderr.on('data', (data) => {
  const output = data.toString();
  // Only show real errors, not contentlayer warnings
  if (!output.includes('Contentlayer might not work as expected') && 
      !output.includes('Only URLs with a scheme')) {
    process.stderr.write(output);
  }
});

child.on('close', (code) => {
  console.log(`Development server exited with code ${code}`);
});

process.on('SIGINT', () => {
  child.kill('SIGINT');
  process.exit();
});

process.on('SIGTERM', () => {
  child.kill('SIGTERM');
  process.exit();
});