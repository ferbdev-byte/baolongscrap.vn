#!/usr/bin/env node
/**
 * Security Check Script for Baolongscrap.vn
 * Runs security audit and provides recommendations
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🔒 Running Security Audit for Baolongscrap.vn...\n');

// Run npm audit
try {
  console.log('📊 NPM Security Audit:');
  execSync('npm audit --audit-level=moderate', { stdio: 'inherit' });
} catch (error) {
  console.log('\n⚠️  Security vulnerabilities found.');
}

// Check if .env.local exists and has required variables
console.log('\n🔧 Environment Variables Check:');
const envLocalPath = path.join(process.cwd(), '.env.local');
const requiredVars = [
  'NEXT_PUBLIC_GA_MEASUREMENT_ID',
  'NEXT_PUBLIC_EMAILJS_SERVICE_ID',
  'NEXT_PUBLIC_EMAILJS_TEMPLATE_ID',
  'NEXT_PUBLIC_EMAILJS_PUBLIC_KEY'
];

if (fs.existsSync(envLocalPath)) {
  const envContent = fs.readFileSync(envLocalPath, 'utf8');
  
  console.log('✅ .env.local file exists');
  
  requiredVars.forEach(varName => {
    if (envContent.includes(varName) && !envContent.includes(`${varName}="your_`) && !envContent.includes(`${varName}=your_`)) {
      console.log(`✅ ${varName} is configured`);
    } else {
      console.log(`⚠️  ${varName} needs to be configured`);
    }
  });
} else {
  console.log('❌ .env.local file not found. Please copy from .env.example');
}

// Security Recommendations
console.log('\n🛡️  Security Recommendations:');
console.log('1. Keep dependencies updated regularly');
console.log('2. Monitor CVE alerts for used packages');
console.log('3. Use environment variables for sensitive data');
console.log('4. Enable HTTPS in production');
console.log('5. Set secure headers in next.config.js');
console.log('6. Regular backup of database and files');

// Generate Security Report
const report = {
  timestamp: new Date().toISOString(),
  audit_completed: true,
  env_check_completed: true,
  recommendations_provided: true,
  status: 'Security check completed'
};

fs.writeFileSync(
  path.join(process.cwd(), 'security-report.json'), 
  JSON.stringify(report, null, 2)
);

console.log('\n📝 Security report saved to security-report.json');
console.log('🎯 Run this script regularly to maintain security standards');