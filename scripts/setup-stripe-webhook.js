#!/usr/bin/env node
/**
 * Setup Stripe Webhook Endpoint
 * Creates a webhook endpoint for local development or production
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const Stripe = require('stripe');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Your deployed URL - update this for production
const WEBHOOK_URL = process.argv[2] || 'https://your-domain.vercel.app/api/webhook/stripe';

const events = [
  'checkout.session.completed',
  'customer.subscription.created',
  'customer.subscription.updated',
  'customer.subscription.deleted',
  'invoice.payment_succeeded',
  'invoice.payment_failed',
];

async function setupWebhook() {
  console.log('Setting up Stripe webhook...\n');
  console.log(`Webhook URL: ${WEBHOOK_URL}`);
  console.log(`Events: ${events.join(', ')}\n`);

  if (WEBHOOK_URL.includes('your-domain')) {
    console.log('=== IMPORTANT ===');
    console.log('You need to provide your actual webhook URL.');
    console.log('Usage: node scripts/setup-stripe-webhook.js https://your-app.vercel.app/api/webhook/stripe');
    console.log('\nFor local development, use Stripe CLI instead:');
    console.log('  stripe listen --forward-to localhost:3000/api/webhook/stripe');
    console.log('\nThis will give you a webhook signing secret starting with whsec_');
    console.log('Add it to .env.local as STRIPE_WEBHOOK_SECRET');
    return;
  }

  try {
    const webhookEndpoint = await stripe.webhookEndpoints.create({
      url: WEBHOOK_URL,
      enabled_events: events,
      metadata: {
        platform: 'dnalang',
        environment: 'production',
      },
    });

    console.log('Webhook created successfully!');
    console.log(`Webhook ID: ${webhookEndpoint.id}`);
    console.log(`\n=== ADD TO .env.local ===`);
    console.log(`STRIPE_WEBHOOK_SECRET="${webhookEndpoint.secret}"`);
    console.log(`=========================\n`);
  } catch (err) {
    console.error('Error creating webhook:', err.message);

    // List existing webhooks
    console.log('\nExisting webhooks:');
    const webhooks = await stripe.webhookEndpoints.list({ limit: 10 });
    webhooks.data.forEach((wh) => {
      console.log(`  - ${wh.url} (${wh.status})`);
    });
  }
}

setupWebhook().catch(console.error);
