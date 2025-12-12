#!/usr/bin/env node
/**
 * Setup Stripe Products and Prices
 * Creates the subscription products in Stripe
 */

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env.local') });

const Stripe = require('stripe');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const products = [
  {
    name: 'Quantum Trader',
    description: 'Enhanced quantum trading with AURA alignment - Unlimited trades, CCCE analytics, priority support',
    price: 2900, // $29.00 in cents
    tier: 'quantum',
  },
  {
    name: 'Sovereign',
    description: 'Full quantum sovereignty with AIDEN execution - API access, custom organisms, dedicated support',
    price: 9900, // $99.00 in cents
    tier: 'sovereign',
  },
];

async function setupProducts() {
  console.log('Setting up Stripe products...\n');

  const priceIds = {};

  for (const productData of products) {
    console.log(`Creating product: ${productData.name}`);

    // Create the product
    const product = await stripe.products.create({
      name: `DNA::lang ${productData.name}`,
      description: productData.description,
      metadata: {
        tier: productData.tier,
        platform: 'dnalang',
      },
    });

    console.log(`  Product ID: ${product.id}`);

    // Create the price
    const price = await stripe.prices.create({
      product: product.id,
      unit_amount: productData.price,
      currency: 'usd',
      recurring: {
        interval: 'month',
      },
      metadata: {
        tier: productData.tier,
      },
    });

    console.log(`  Price ID: ${price.id}`);
    priceIds[productData.tier] = price.id;
  }

  console.log('\n=== UPDATE lib/stripe/client.ts ===\n');
  console.log('Replace the priceId values with:');
  console.log(`  quantum: priceId: "${priceIds.quantum}",`);
  console.log(`  sovereign: priceId: "${priceIds.sovereign}",`);
  console.log('\n=== DONE ===\n');

  return priceIds;
}

setupProducts()
  .then((priceIds) => {
    console.log('Products created successfully!');
    console.log('Price IDs:', priceIds);
  })
  .catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
