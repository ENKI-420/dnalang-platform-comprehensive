#!/usr/bin/env node
/**
 * Verify database tables exist
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const { Client } = require('pg');

async function verifyTables() {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

  const client = new Client({
    connectionString: process.env.POSTGRES_URL_NON_POOLING,
    ssl: true
  });

  try {
    await client.connect();

    const tables = ['subscriptions', 'teams', 'team_members', 'team_invitations'];

    console.log('Verifying tables...\n');

    for (const table of tables) {
      const result = await client.query(`
        SELECT column_name, data_type
        FROM information_schema.columns
        WHERE table_name = $1
        ORDER BY ordinal_position
      `, [table]);

      if (result.rows.length > 0) {
        console.log(`✓ ${table} (${result.rows.length} columns)`);
        result.rows.forEach(col => {
          console.log(`    - ${col.column_name}: ${col.data_type}`);
        });
      } else {
        console.log(`✗ ${table} - NOT FOUND`);
      }
      console.log('');
    }

  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await client.end();
  }
}

verifyTables();
