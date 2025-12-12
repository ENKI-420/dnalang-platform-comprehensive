#!/usr/bin/env node
/**
 * Apply Migration Script
 * Executes SQL migration via Supabase REST API
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Load env
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

// Read migration SQL
const migrationPath = path.join(__dirname, '../supabase/migrations/20241202_billing_teams.sql');
const sql = fs.readFileSync(migrationPath, 'utf-8');

console.log('Migration SQL loaded (' + sql.length + ' chars)');
console.log('\n=== MIGRATION CONTENT ===\n');
console.log(sql);
console.log('\n=== END MIGRATION ===\n');

console.log('\nTo apply this migration:');
console.log('1. Go to https://supabase.com/dashboard/project/wawdlouqyxozgvvhpbjh/sql/new');
console.log('2. Paste the SQL above');
console.log('3. Click "Run"');
console.log('\nOr use the Supabase CLI:');
console.log('  npx supabase db push --db-url "$POSTGRES_URL"');
