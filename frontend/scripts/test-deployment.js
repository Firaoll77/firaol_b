#!/usr/bin/env node

/**
 * Deployment Test Script
 * This script runs pre-deployment checks to ensure the application is ready for production
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function checkFileExists(filePath) {
  return fs.existsSync(filePath);
}

function checkFileContent(filePath, requiredContent) {
  if (!checkFileExists(filePath)) return false;
  const content = fs.readFileSync(filePath, 'utf-8');
  return requiredContent.every(item => content.includes(item));
}

function runCommand(command) {
  try {
    execSync(command, { stdio: 'pipe' });
    return true;
  } catch (error) {
    return false;
  }
}

async function runDeploymentTests() {
  log('\n🚀 Starting Deployment Tests...\n', 'blue');
  
  let allPassed = true;
  const results = [];

  // Test 1: Check if package.json exists
  log('Test 1: Checking package.json...', 'yellow');
  const packageJsonExists = checkFileExists('package.json');
  if (packageJsonExists) {
    log('✓ package.json exists', 'green');
    results.push({ test: 'package.json exists', passed: true });
  } else {
    log('✗ package.json not found', 'red');
    results.push({ test: 'package.json exists', passed: false });
    allPassed = false;
  }

  // Test 2: Check if vite.config.js exists
  log('Test 2: Checking vite.config.js...', 'yellow');
  const viteConfigExists = checkFileExists('vite.config.js');
  if (viteConfigExists) {
    log('✓ vite.config.js exists', 'green');
    results.push({ test: 'vite.config.js exists', passed: true });
  } else {
    log('✗ vite.config.js not found', 'red');
    results.push({ test: 'vite.config.js exists', passed: false });
    allPassed = false;
  }

  // Test 3: Check if index.html exists
  log('Test 3: Checking index.html...', 'yellow');
  const indexHtmlExists = checkFileExists('index.html');
  if (indexHtmlExists) {
    log('✓ index.html exists', 'green');
    results.push({ test: 'index.html exists', passed: true });
  } else {
    log('✗ index.html not found', 'red');
    results.push({ test: 'index.html exists', passed: false });
    allPassed = false;
  }

  // Test 4: Check if src directory exists
  log('Test 4: Checking src directory...', 'yellow');
  const srcDirExists = checkFileExists('src');
  if (srcDirExists) {
    log('✓ src directory exists', 'green');
    results.push({ test: 'src directory exists', passed: true });
  } else {
    log('✗ src directory not found', 'red');
    results.push({ test: 'src directory exists', passed: false });
    allPassed = false;
  }

  // Test 5: Check if main.jsx exists
  log('Test 5: Checking main.jsx...', 'yellow');
  const mainJsxExists = checkFileExists('src/main.jsx');
  if (mainJsxExists) {
    log('✓ main.jsx exists', 'green');
    results.push({ test: 'main.jsx exists', passed: true });
  } else {
    log('✗ main.jsx not found', 'red');
    results.push({ test: 'main.jsx exists', passed: false });
    allPassed = false;
  }

  // Test 6: Check if App.jsx exists
  log('Test 6: Checking App.jsx...', 'yellow');
  const appJsxExists = checkFileExists('src/App.jsx');
  if (appJsxExists) {
    log('✓ App.jsx exists', 'green');
    results.push({ test: 'App.jsx exists', passed: true });
  } else {
    log('✗ App.jsx not found', 'red');
    results.push({ test: 'App.jsx exists', passed: false });
    allPassed = false;
  }

  // Test 7: Check if .gitignore exists
  log('Test 7: Checking .gitignore...', 'yellow');
  const gitignoreExists = checkFileExists('.gitignore');
  if (gitignoreExists) {
    log('✓ .gitignore exists', 'green');
    results.push({ test: '.gitignore exists', passed: true });
  } else {
    log('✗ .gitignore not found', 'red');
    results.push({ test: '.gitignore exists', passed: false });
    allPassed = false;
  }

  // Test 8: Check if node_modules exists
  log('Test 8: Checking node_modules...', 'yellow');
  const nodeModulesExists = checkFileExists('node_modules');
  if (nodeModulesExists) {
    log('✓ node_modules exists', 'green');
    results.push({ test: 'node_modules exists', passed: true });
  } else {
    log('✗ node_modules not found - run npm install', 'red');
    results.push({ test: 'node_modules exists', passed: false });
    allPassed = false;
  }

  // Test 9: Check if build command works
  log('Test 9: Testing build command...', 'yellow');
  log('Running: npm run build', 'yellow');
  const buildSuccess = runCommand('npm run build');
  if (buildSuccess) {
    log('✓ Build successful', 'green');
    results.push({ test: 'Build command', passed: true });
  } else {
    log('✗ Build failed', 'red');
    results.push({ test: 'Build command', passed: false });
    allPassed = false;
  }

  // Test 10: Check if dist directory was created
  log('Test 10: Checking dist directory...', 'yellow');
  const distDirExists = checkFileExists('dist');
  if (distDirExists) {
    log('✓ dist directory exists', 'green');
    results.push({ test: 'dist directory created', passed: true });
  } else {
    log('✗ dist directory not found', 'red');
    results.push({ test: 'dist directory created', passed: false });
    allPassed = false;
  }

  // Test 11: Check if dist/index.html exists
  log('Test 11: Checking dist/index.html...', 'yellow');
  const distIndexExists = checkFileExists('dist/index.html');
  if (distIndexExists) {
    log('✓ dist/index.html exists', 'green');
    results.push({ test: 'dist/index.html exists', passed: true });
  } else {
    log('✗ dist/index.html not found', 'red');
    results.push({ test: 'dist/index.html exists', passed: false });
    allPassed = false;
  }

  // Test 12: Check if assets are built
  log('Test 12: Checking built assets...', 'yellow');
  const assetsExist = checkFileExists('dist/assets');
  if (assetsExist) {
    log('✓ Built assets exist', 'green');
    results.push({ test: 'Built assets exist', passed: true });
  } else {
    log('✗ Built assets not found', 'red');
    results.push({ test: 'Built assets exist', passed: false });
    allPassed = false;
  }

  // Print summary
  log('\n📊 Test Summary:', 'blue');
  log('================', 'blue');
  results.forEach(result => {
    const status = result.passed ? '✓' : '✗';
    const color = result.passed ? 'green' : 'red';
    log(`${status} ${result.test}`, color);
  });

  const passedCount = results.filter(r => r.passed).length;
  const totalCount = results.length;
  
  log(`\nTotal: ${passedCount}/${totalCount} tests passed`, 'blue');

  if (allPassed) {
    log('\n✅ All deployment tests passed! Ready for deployment.\n', 'green');
    process.exit(0);
  } else {
    log('\n❌ Some deployment tests failed. Please fix the issues before deploying.\n', 'red');
    process.exit(1);
  }
}

// Change to the frontend directory
process.chdir(path.join(__dirname, '..'));

runDeploymentTests().catch(error => {
  log(`\n❌ Error running deployment tests: ${error.message}`, 'red');
  process.exit(1);
});
