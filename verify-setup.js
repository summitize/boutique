#!/usr/bin/env node

/**
 * Setup Verification Script
 * 
 * Run: node verify-setup.js
 * 
 * This script checks if your development environment is properly configured
 */

const fs = require('fs');
const path = require('path');

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  gray: '\x1b[90m',
};

const symbols = {
  check: '✓',
  cross: '✗',
  warn: '⚠',
  info: 'ℹ',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  log(`\n${'═'.repeat(60)}`, 'blue');
  log(`  ${title}`, 'blue');
  log(`${'═'.repeat(60)}`, 'blue');
}

function check(condition, successMsg, failureMsg) {
  if (condition) {
    log(`${symbols.check} ${successMsg}`, 'green');
    return true;
  } else {
    log(`${symbols.cross} ${failureMsg}`, 'red');
    return false;
  }
}

function warn(msg) {
  log(`${symbols.warn} ${msg}`, 'yellow');
}

function info(msg) {
  log(`${symbols.info} ${msg}`, 'gray');
}

// Main verification
let allPass = true;

log('\n🚀 Vastrika Boutique - Setup Verification\n');

// Check 1: Node.js version
section('1️⃣  Node.js & npm');
const nodeVersion = process.version;
const nodeMajor = Number(process.versions.node.split('.')[0]);
const nodeOk = nodeMajor >= 18;
check(nodeOk, `Node.js version OK: ${nodeVersion}`, `Node.js version should be 18+, got: ${nodeVersion}`);
if (!nodeOk) allPass = false;

// Check 2: .env.local exists
section('2️⃣  Environment Variables');
const envPath = path.join(process.cwd(), '.env.local');
const envExists = fs.existsSync(envPath);
check(envExists, '.env.local file exists', '.env.local not found - copy from .env.example');
if (!envExists) {
  warn('Create .env.local file before proceeding!');
  allPass = false;
} else {
  // Check required env vars
  const env = fs.readFileSync(envPath, 'utf-8');
  const requiredVars = [
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
    'SUPABASE_SERVICE_ROLE_KEY',
    'NEXTAUTH_SECRET',
    'NEXTAUTH_URL',
    'GOOGLE_CLIENT_ID',
    'GOOGLE_CLIENT_SECRET',
    'NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME',
    'CLOUDINARY_API_KEY',
    'CLOUDINARY_API_SECRET',
  ];

  const missing = [];
  const empty = [];

  for (const varName of requiredVars) {
    if (!env.includes(varName)) {
      missing.push(varName);
    } else {
      const line = env.split('\n').find(l => l.startsWith(varName));
      const value = line?.split('=')[1]?.trim();
      if (!value || value === 'xxxxx' || value === '') {
        empty.push(varName);
      }
    }
  }

  if (missing.length > 0) {
    log(`\n${symbols.cross} Missing environment variables:`, 'red');
    missing.forEach(v => log(`  - ${v}`, 'red'));
    allPass = false;
  } else {
    check(true, `All ${requiredVars.length} environment variables present`, '');
  }

  if (empty.length > 0) {
    log(`\n${symbols.warn} Environment variables with empty/placeholder values:`, 'yellow');
    empty.forEach(v => log(`  - ${v} (needs value)`, 'yellow'));
    allPass = false;
  }
}

// Check 3: Required files exist
section('3️⃣  Project Files');
const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'next.config.js',
  'DATABASE_SCHEMA.sql',
  'src/lib/auth.ts',
  'src/lib/supabase.ts',
  'src/lib/cloudinary.ts',
  'src/middleware.ts',
  'src/types/index.ts',
];

const missing_files = [];
for (const file of requiredFiles) {
  const filePath = path.join(process.cwd(), file);
  if (!fs.existsSync(filePath)) {
    missing_files.push(file);
  }
}

check(missing_files.length === 0, `All ${requiredFiles.length} required files present`, 
  `Missing ${missing_files.length} files: ${missing_files.join(', ')}`);
if (missing_files.length > 0) allPass = false;

// Check 4: node_modules
section('4️⃣  Dependencies');
const nodeModulesPath = path.join(process.cwd(), 'node_modules');
const depsInstalled = fs.existsSync(nodeModulesPath);
check(depsInstalled, 'node_modules directory exists', 
  'Dependencies not installed - run: npm install');
if (!depsInstalled) {
  warn('Run: npm install');
  allPass = false;
} else {
  // Check for critical packages
  const criticalPackages = ['next', 'next-auth', '@supabase/supabase-js', 'cloudinary'];
  const missingPackages = [];
  
  for (const pkg of criticalPackages) {
    const pkgPath = path.join(nodeModulesPath, pkg);
    if (!fs.existsSync(pkgPath)) {
      missingPackages.push(pkg);
    }
  }
  
  if (missingPackages.length > 0) {
    warn(`Missing critical packages: ${missingPackages.join(', ')}`);
    warn('Run: npm install');
    allPass = false;
  } else {
    check(true, `All critical packages installed`, '');
  }
}

// Check 5: Supabase Setup
section('5️⃣  Supabase Configuration');
let supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
let supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (envExists) {
  const env = require('dotenv').config({ path: envPath });
  supabaseUrl = env.parsed?.NEXT_PUBLIC_SUPABASE_URL;
  supabaseKey = env.parsed?.NEXT_PUBLIC_SUPABASE_ANON_KEY;
}

const hasSupabase = supabaseUrl && supabaseKey && 
                    supabaseUrl.includes('supabase.co') && 
                    supabaseKey.startsWith('eyJ');

check(hasSupabase, 'Supabase credentials look valid', 
  'Supabase credentials missing or invalid - check .env.local');
if (!hasSupabase) allPass = false;

// Check 6: OAuth Setup
section('6️⃣  OAuth Configuration');
let googleId = process.env.GOOGLE_CLIENT_ID;
let googleSecret = process.env.GOOGLE_CLIENT_SECRET;

if (envExists) {
  const env = require('dotenv').config({ path: envPath });
  googleId = env.parsed?.GOOGLE_CLIENT_ID;
  googleSecret = env.parsed?.GOOGLE_CLIENT_SECRET;
}

const hasGoogle = googleId && googleSecret && 
                  googleId.includes('apps.googleusercontent.com');

check(hasGoogle, 'Google OAuth credentials configured', 
  'Google OAuth credentials missing - set up in Google Cloud Console');
if (!hasGoogle) allPass = false;

// Check 7: Cloudinary Setup
section('7️⃣  Cloudinary Configuration');
let cloudinaryName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
let cloudinaryKey = process.env.CLOUDINARY_API_KEY;

if (envExists) {
  const env = require('dotenv').config({ path: envPath });
  cloudinaryName = env.parsed?.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  cloudinaryKey = env.parsed?.CLOUDINARY_API_KEY;
}

const hasCloudinary = cloudinaryName && cloudinaryKey &&
                      !cloudinaryName.startsWith('your-') &&
                      !cloudinaryKey.startsWith('your-');

check(hasCloudinary, 'Cloudinary credentials configured', 
  'Cloudinary credentials missing - get from cloudinary.com dashboard');
if (!hasCloudinary) allPass = false;

// Summary
section('📋 Summary');

if (allPass) {
  log('\n✓ All checks passed! You\'re ready to run:', 'green');
  log('  npm run dev\n', 'blue');
  log('Then visit: http://localhost:3000\n', 'gray');
} else {
  log('\n✗ Some checks failed. Please fix the issues above before running npm run dev\n', 'red');
  log('Need help? Check:', 'yellow');
  log('  - BACKEND_SETUP.md (setup instructions)', 'gray');
  log('  - IMPLEMENTATION_STEPS.md (step-by-step guide)', 'gray');
  log('  - QUICK_CHECKLIST.md (quick reference)', 'gray');
  log('');
}

process.exit(allPass ? 0 : 1);
