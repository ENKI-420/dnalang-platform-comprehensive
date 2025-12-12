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
 *  DNALang Financial Context Manager
 *  Integrates financial data with AI chatbot
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { MarketData, KlineData } from "@/lib/financial/crypto"
import { MiningStatus, MiningReward } from "@/lib/financial/mining"
import { PersonalityProfile, getPreferences } from "@/lib/onboarding/preferences"

export interface FinancialContext {
  // Market data
  currentPrices: MarketData[]
  priceHistory: Map<string, KlineData[]>

  // Portfolio
  portfolio: {
    totalValue: number
    change24h: number
    assets: { symbol: string; amount: number; value: number }[]
  }

  // Mining
  mining: {
    status: MiningStatus | null
    recentRewards: MiningReward[]
    totalMined: number
  }

  // User profile
  userProfile: PersonalityProfile | null

  // Timestamp
  lastUpdated: number
}

// Global context instance
let financialContext: FinancialContext = createEmptyContext()

function createEmptyContext(): FinancialContext {
  return {
    currentPrices: [],
    priceHistory: new Map(),
    portfolio: {
      totalValue: 0,
      change24h: 0,
      assets: [],
    },
    mining: {
      status: null,
      recentRewards: [],
      totalMined: 0,
    },
    userProfile: null,
    lastUpdated: 0,
  }
}

/**
 * Update market prices in context
 */
export function updateMarketPrices(prices: MarketData[]): void {
  financialContext.currentPrices = prices
  financialContext.lastUpdated = Date.now()
}

/**
 * Update price history for a symbol
 */
export function updatePriceHistory(symbol: string, history: KlineData[]): void {
  financialContext.priceHistory.set(symbol, history)
}

/**
 * Update portfolio data
 */
export function updatePortfolio(portfolio: FinancialContext["portfolio"]): void {
  financialContext.portfolio = portfolio
  financialContext.lastUpdated = Date.now()
}

/**
 * Update mining status
 */
export function updateMiningStatus(status: MiningStatus): void {
  financialContext.mining.status = status
  financialContext.lastUpdated = Date.now()
}

/**
 * Update mining rewards
 */
export function updateMiningRewards(rewards: MiningReward[]): void {
  financialContext.mining.recentRewards = rewards
  financialContext.mining.totalMined = rewards.reduce((sum, r) => sum + r.amount, 0)
}

/**
 * Load user profile into context
 */
export function loadUserProfile(): void {
  const prefs = getPreferences()
  financialContext.userProfile = prefs.personality
}

/**
 * Get current financial context
 */
export function getFinancialContext(): FinancialContext {
  return { ...financialContext }
}

/**
 * Generate context summary for AI prompt
 */
export function generateContextSummary(): string {
  const ctx = financialContext
  const lines: string[] = []

  lines.push("=== FINANCIAL CONTEXT ===")
  lines.push(`Last Updated: ${new Date(ctx.lastUpdated).toLocaleString()}`)
  lines.push("")

  // Market summary
  if (ctx.currentPrices.length > 0) {
    lines.push("MARKET DATA:")
    ctx.currentPrices.forEach((p) => {
      const change = parseFloat(p.change24h)
      const changeStr = change >= 0 ? `+${change.toFixed(2)}%` : `${change.toFixed(2)}%`
      lines.push(`  ${p.symbol}: $${parseFloat(p.price).toLocaleString()} (${changeStr})`)
    })
    lines.push("")
  }

  // Portfolio summary
  if (ctx.portfolio.totalValue > 0) {
    lines.push("PORTFOLIO:")
    lines.push(`  Total Value: $${ctx.portfolio.totalValue.toLocaleString()}`)
    lines.push(`  24h Change: ${ctx.portfolio.change24h >= 0 ? "+" : ""}${ctx.portfolio.change24h.toFixed(2)}%`)
    if (ctx.portfolio.assets.length > 0) {
      lines.push("  Holdings:")
      ctx.portfolio.assets.slice(0, 5).forEach((a) => {
        lines.push(`    ${a.symbol}: ${a.amount} ($${a.value.toLocaleString()})`)
      })
    }
    lines.push("")
  }

  // Mining summary
  if (ctx.mining.status) {
    const m = ctx.mining.status
    lines.push("MINING STATUS:")
    lines.push(`  Active: ${m.isActive ? "Yes" : "No"}`)
    lines.push(`  Hash Rate: ${m.hashRate.toFixed(2)} H/s`)
    lines.push(`  Efficiency (Ξ): ${m.efficiency.toFixed(4)}`)
    lines.push(`  Mined Today: ${m.qbytesMinedToday.toFixed(4)} QB`)
    lines.push(`  Total Mined: ${m.qbytesMinedTotal.toFixed(4)} QB`)
    lines.push("")
  }

  // User profile
  if (ctx.userProfile) {
    const p = ctx.userProfile
    lines.push("USER PROFILE:")
    lines.push(`  Trading Style: Risk Tolerance ${(p.riskTolerance * 100).toFixed(0)}%`)
    lines.push(`  Decision Speed: ${(p.decisionSpeed * 100).toFixed(0)}%`)
    lines.push(`  Consciousness (Φ): ${p.phi.toFixed(4)}`)
    lines.push(`  Coherence (Λ): ${p.lambda.toFixed(4)}`)
    lines.push(`  AURA Alignment: ${(p.auraAlignment * 100).toFixed(0)}%`)
    lines.push(`  AIDEN Alignment: ${(p.aidenAlignment * 100).toFixed(0)}%`)
    lines.push("")
  }

  return lines.join("\n")
}

/**
 * Generate AI prompt with financial context
 */
export function generateFinancialPrompt(userQuery: string): string {
  const contextSummary = generateContextSummary()

  return `You are AURA, a quantum-enhanced financial advisor integrated with the DNA::}{::lang platform.
You have access to real-time market data, mining status, and the user's profile.

${contextSummary}

USER QUERY: ${userQuery}

Provide helpful, personalized financial advice based on:
1. Current market conditions
2. User's risk tolerance and trading style
3. Their consciousness metrics (Φ, Λ, Γ)
4. Mining performance if relevant

Be concise and actionable. Reference specific data when available.`
}

/**
 * Detect financial intent in user message
 */
export function detectFinancialIntent(message: string): {
  isFinancial: boolean
  intents: string[]
} {
  const lowerMessage = message.toLowerCase()
  const intents: string[] = []

  const patterns = {
    price: /\b(price|cost|value|worth)\b/,
    trade: /\b(buy|sell|trade|swap|exchange)\b/,
    portfolio: /\b(portfolio|holdings|balance|assets)\b/,
    mining: /\b(mining|mine|hash|qbyte|reward)\b/,
    analysis: /\b(analyze|analysis|chart|trend|technical)\b/,
    strategy: /\b(strategy|advice|recommend|suggest|should)\b/,
    risk: /\b(risk|volatility|safe|conservative|aggressive)\b/,
  }

  for (const [intent, pattern] of Object.entries(patterns)) {
    if (pattern.test(lowerMessage)) {
      intents.push(intent)
    }
  }

  return {
    isFinancial: intents.length > 0,
    intents,
  }
}

/**
 * Get relevant market data for a query
 */
export function getRelevantMarketData(query: string): MarketData[] {
  const ctx = financialContext
  const upperQuery = query.toUpperCase()

  // Check for specific symbols
  const symbols = ["BTC", "ETH", "BNB", "SOL", "ADA"]
  const mentioned = symbols.filter((s) => upperQuery.includes(s))

  if (mentioned.length > 0) {
    return ctx.currentPrices.filter((p) =>
      mentioned.some((s) => p.symbol.includes(s))
    )
  }

  // Return all if no specific symbols mentioned
  return ctx.currentPrices
}

/**
 * Format price for display
 */
export function formatPrice(price: string | number): string {
  const num = typeof price === "string" ? parseFloat(price) : price
  if (num >= 1000) {
    return `$${num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  }
  return `$${num.toFixed(num < 1 ? 6 : 4)}`
}

/**
 * Calculate price change color
 */
export function getPriceChangeColor(change: number): string {
  if (change > 0) return "text-green-500"
  if (change < 0) return "text-red-500"
  return "text-gray-400"
}

/**
 * Generate quick insights based on context
 */
export function generateQuickInsights(): string[] {
  const ctx = financialContext
  const insights: string[] = []

  // Market insights
  if (ctx.currentPrices.length > 0) {
    const btc = ctx.currentPrices.find((p) => p.symbol === "BTCUSDT")
    if (btc) {
      const change = parseFloat(btc.change24h)
      if (Math.abs(change) > 5) {
        insights.push(
          change > 0
            ? `BTC is up ${change.toFixed(1)}% today - consider taking profits`
            : `BTC is down ${Math.abs(change).toFixed(1)}% today - potential buying opportunity`
        )
      }
    }

    const greenCount = ctx.currentPrices.filter((p) => parseFloat(p.change24h) > 0).length
    const sentiment = greenCount / ctx.currentPrices.length
    if (sentiment > 0.8) {
      insights.push("Market sentiment is bullish - most assets are in the green")
    } else if (sentiment < 0.2) {
      insights.push("Market sentiment is bearish - consider risk management")
    }
  }

  // Mining insights
  if (ctx.mining.status) {
    const eff = ctx.mining.status.efficiency
    if (eff < 0.5) {
      insights.push("Mining efficiency is low - consider optimizing settings")
    } else if (eff > 2) {
      insights.push("Excellent mining efficiency - your Φ alignment is strong")
    }
  }

  // Profile insights
  if (ctx.userProfile) {
    if (ctx.userProfile.riskTolerance > 0.7 && ctx.portfolio.change24h < -5) {
      insights.push("High volatility detected - your aggressive profile may benefit from position sizing")
    }
  }

  return insights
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
