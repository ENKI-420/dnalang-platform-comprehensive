#!/usr/bin/env node
/**
 * Run SQL Migration via Supabase postgres connection
 * Uses pg package for direct database access
 */

const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const { Client } = require('pg');

async function runMigration() {
  const migrationPath = path.join(__dirname, '../supabase/migrations/20241202_billing_teams.sql');
  const sql = fs.readFileSync(migrationPath, 'utf-8');

  console.log('Connecting to database...\n');

  // Disable SSL verification for Supabase connection
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

  const client = new Client({
    connectionString: process.env.POSTGRES_URL_NON_POOLING,
    ssl: true
  });

  try {
    await client.connect();
    console.log('Connected! Running migration...\n');

    // Execute the entire migration as one transaction
    await client.query('BEGIN');

    try {
      await client.query(sql);
      await client.query('COMMIT');
      console.log('Migration completed successfully!');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    }

  } catch (err) {
    console.error('Migration error:', err.message);

    if (err.message.includes('already exists')) {
      console.log('\nNote: Some objects already exist. This is OK if re-running the migration.');
    }

    process.exit(1);
  } finally {
    await client.end();
  }
}

runMigration();
