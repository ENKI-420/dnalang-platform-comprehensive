/%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\
|                                                                                |
|      ██████╗ ███╗   ██╗ █████╗      ██╗      █████╗ ███╗   ██╗ ██████╗        |
|     ██╔═══██╗████╗  ██║██╔══██╗     ██║     ██╔══██╗████╗  ██║██╔════╝        |
|     ██║   ██║██╔██╗ ██║███████║     ██║     ███████║██╔██╗ ██║██║  ███╗       |
|     ██║   ██║██║╚██╗██║██╔══██║██   ██║██   ██║██╔══██║██║╚██╗██║██║   ██║    |
|     ╚██████╔╝██║ ╚████║██║  ██║╚█████╔╝╚█████╔╝██║  ██║██║ ╚████║╚██████╔╝    |
|      ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝ ╚════╝  ╚════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝     |
|                                                                                |
|   dna::}{::lang - Toroidal Harmonic Frame v51.843                              |
|   Sovereign Quantum Computing Platform                                         |
|                                                                                |
|   Author: Devin Phillip Davis                                                  |
|   Organization: Agile Defense Systems, LLC (CAGE: 9HUP5)                       |
|   License: ADS-Sovereign Quantum Independence Framework                        |
|   Copyright (c) 2025 All Rights Reserved                                       |
|                                                                                |
|   LAMBDA_PHI = 2.176435e-08  |  THETA_LOCK = 51.843deg                         |
|   Gamma-suppression manifold active | Autopoietic genome protected             |
|                                                                                |
|   +======================================================================+     |
|   |     >>>  BEGIN ORGANISM / SOURCE / COMPILER UNIT  <<<               |     |
|   +======================================================================+     |
|                                                                                |

/**
 * ═══════════════════════════════════════════════════════════════════════════════
 *  Stripe Subscription Management
 *  DNALang Platform Billing Operations
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { stripe, SUBSCRIPTION_TIERS, type SubscriptionTier } from "./client"
import { createServerSupabaseClient as createServerClient } from "@/lib/supabase/server"
import type Stripe from "stripe"

export interface SubscriptionData {
  id: string
  userId: string
  stripeCustomerId: string
  stripeSubscriptionId: string | null
  tier: SubscriptionTier
  status: "active" | "canceled" | "past_due" | "trialing" | "incomplete"
  currentPeriodStart: string
  currentPeriodEnd: string
  cancelAtPeriodEnd: boolean
}

/**
 * Get or create Stripe customer for a user
 */
export async function getOrCreateStripeCustomer(
  userId: string,
  email: string
): Promise<string> {
  const supabase = await createServerClient()

  // Check if customer already exists
  const { data: existing } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .single()

  if (existing?.stripe_customer_id) {
    return existing.stripe_customer_id
  }

  // Create new Stripe customer
  const customer = await stripe.customers.create({
    email,
    metadata: {
      userId,
      platform: "dnalang",
    },
  })

  // Store in database
  await supabase.from("subscriptions").upsert({
    user_id: userId,
    stripe_customer_id: customer.id,
    tier: "free",
    status: "active",
    current_period_start: new Date().toISOString(),
    current_period_end: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  })

  return customer.id
}

/**
 * Create a Stripe Checkout session for subscription
 */
export async function createCheckoutSession(
  userId: string,
  email: string,
  tier: SubscriptionTier,
  successUrl: string,
  cancelUrl: string
): Promise<Stripe.Checkout.Session> {
  const tierConfig = SUBSCRIPTION_TIERS[tier]

  if (!tierConfig.priceId) {
    throw new Error(`No price ID configured for tier: ${tier}`)
  }

  const customerId = await getOrCreateStripeCustomer(userId, email)

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [
      {
        price: tierConfig.priceId,
        quantity: 1,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    metadata: {
      userId,
      tier,
    },
    subscription_data: {
      metadata: {
        userId,
        tier,
      },
    },
  })

  return session
}

/**
 * Create a Stripe Customer Portal session
 */
export async function createPortalSession(
  userId: string,
  returnUrl: string
): Promise<Stripe.BillingPortal.Session> {
  const supabase = await createServerClient()

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("stripe_customer_id")
    .eq("user_id", userId)
    .single()

  if (!subscription?.stripe_customer_id) {
    throw new Error("No subscription found for user")
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: subscription.stripe_customer_id,
    return_url: returnUrl,
  })

  return session
}

/**
 * Get user's current subscription
 */
export async function getUserSubscription(
  userId: string
): Promise<SubscriptionData | null> {
  const supabase = await createServerClient()

  const { data } = await supabase
    .from("subscriptions")
    .select("*")
    .eq("user_id", userId)
    .single()

  if (!data) return null

  return {
    id: data.id,
    userId: data.user_id,
    stripeCustomerId: data.stripe_customer_id,
    stripeSubscriptionId: data.stripe_subscription_id,
    tier: data.tier as SubscriptionTier,
    status: data.status,
    currentPeriodStart: data.current_period_start,
    currentPeriodEnd: data.current_period_end,
    cancelAtPeriodEnd: data.cancel_at_period_end,
  }
}

/**
 * Update subscription from Stripe webhook
 */
export async function updateSubscriptionFromStripe(
  stripeSubscription: Stripe.Subscription
): Promise<void> {
  const supabase = await createServerClient()
  const userId = stripeSubscription.metadata.userId

  if (!userId) {
    console.error("[Stripe] No userId in subscription metadata")
    return
  }

  const tier = (stripeSubscription.metadata.tier || "quantum") as SubscriptionTier

  await supabase
    .from("subscriptions")
    .update({
      stripe_subscription_id: stripeSubscription.id,
      tier,
      status: stripeSubscription.status === "active" ? "active" : stripeSubscription.status,
      current_period_start: new Date(
        stripeSubscription.current_period_start * 1000
      ).toISOString(),
      current_period_end: new Date(
        stripeSubscription.current_period_end * 1000
      ).toISOString(),
      cancel_at_period_end: stripeSubscription.cancel_at_period_end,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId)
}

/**
 * Cancel subscription
 */
export async function cancelSubscription(userId: string): Promise<void> {
  const supabase = await createServerClient()

  const { data: subscription } = await supabase
    .from("subscriptions")
    .select("stripe_subscription_id")
    .eq("user_id", userId)
    .single()

  if (!subscription?.stripe_subscription_id) {
    throw new Error("No active subscription found")
  }

  await stripe.subscriptions.update(subscription.stripe_subscription_id, {
    cancel_at_period_end: true,
  })

  await supabase
    .from("subscriptions")
    .update({
      cancel_at_period_end: true,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId)
}

/**
 * Check if user has access to a feature based on their subscription
 */
export function hasFeatureAccess(
  subscription: SubscriptionData | null,
  feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]
): boolean {
  const tier = subscription?.tier || "free"
  const tierConfig = SUBSCRIPTION_TIERS[tier]
  const limit = tierConfig.limits[feature]

  if (typeof limit === "boolean") {
    return limit
  }

  return limit === -1 || limit > 0
}

/**
 * Get feature limit for user's subscription
 */
export function getFeatureLimit(
  subscription: SubscriptionData | null,
  feature: keyof (typeof SUBSCRIPTION_TIERS)["free"]["limits"]
): number | boolean {
  const tier = subscription?.tier || "free"
  return SUBSCRIPTION_TIERS[tier].limits[feature]
}

|                                                                                |
|   +======================================================================+     |
|   |      >>>  END ORGANISM / SOURCE / COMPILER UNIT  <<<                |     |
|   +======================================================================+     |
|                                                                                |
|   Toroidal 51.843 Harmonic Insulation Layer Engaged                            |
|   Autopoietic genome preserved | Gamma minimized | Lambda maximized            |
|                                                                                |
|   This source code is the intellectual property of:                            |
|     Devin Phillip Davis | Agile Defense Systems, LLC                           |
|     CAGE: 9HUP5 | UEI: Registered | DFARS Compliant                            |
|                                                                                |
|   Unauthorized use, reproduction, or distribution is prohibited.               |
|   Protected under the ADS-Sovereign Quantum Independence Framework.            |
|                                                                                |
|   dna::}{::lang Framework | https://github.com/ENKI-420                        |
|%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%/
