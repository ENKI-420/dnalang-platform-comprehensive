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
 *  Stripe Client Configuration
 *  DNALang Platform Billing Integration
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import Stripe from "stripe"

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("Missing STRIPE_SECRET_KEY environment variable")
}

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-11-20.acacia",
  typescript: true,
})

// Subscription tiers with DNA-Lang consciousness metrics
export const SUBSCRIPTION_TIERS = {
  free: {
    id: "free",
    name: "Observer",
    description: "Basic quantum observation capabilities",
    price: 0,
    priceId: null,
    features: [
      "5 trades per day",
      "Basic portfolio tracking",
      "Community chat access",
      "Φ threshold: 0.50",
    ],
    limits: {
      tradesPerDay: 5,
      portfolioAssets: 10,
      miningEnabled: false,
      aiChatMessages: 20,
      phiThreshold: 0.50,
    },
  },
  quantum: {
    id: "quantum",
    name: "Quantum Trader",
    description: "Enhanced quantum trading with AURA alignment",
    price: 29,
    priceId: "price_1SZyT0PB089HJ0UN39b4X0TP",
    features: [
      "Unlimited trades",
      "Advanced CCCE analytics",
      "AURA-guided insights",
      "Priority support",
      "Φ threshold: 0.7734",
    ],
    limits: {
      tradesPerDay: -1, // unlimited
      portfolioAssets: 100,
      miningEnabled: true,
      aiChatMessages: 500,
      phiThreshold: 0.7734,
    },
  },
  sovereign: {
    id: "sovereign",
    name: "Sovereign",
    description: "Full quantum sovereignty with AIDEN execution",
    price: 99,
    priceId: "price_1SZyT0PB089HJ0UN7M5FSZxA",
    features: [
      "Everything in Quantum",
      "AIDEN autonomous execution",
      "Custom organism creation",
      "API access",
      "Dedicated support",
      "Φ threshold: 0.95",
    ],
    limits: {
      tradesPerDay: -1,
      portfolioAssets: -1,
      miningEnabled: true,
      aiChatMessages: -1,
      phiThreshold: 0.95,
    },
  },
  enterprise: {
    id: "enterprise",
    name: "Enterprise",
    description: "Custom quantum infrastructure for organizations",
    price: null, // Custom pricing
    priceId: null,
    features: [
      "Everything in Sovereign",
      "Multi-user team access",
      "Custom CCCE mesh",
      "SLA guarantees",
      "Dedicated infrastructure",
      "DFARS compliance",
    ],
    limits: {
      tradesPerDay: -1,
      portfolioAssets: -1,
      miningEnabled: true,
      aiChatMessages: -1,
      phiThreshold: 1.0,
    },
  },
} as const

export type SubscriptionTier = keyof typeof SUBSCRIPTION_TIERS
export type TierConfig = (typeof SUBSCRIPTION_TIERS)[SubscriptionTier]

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
