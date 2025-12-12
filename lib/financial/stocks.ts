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
 *  DNALang Stock Trading Library
 *  Equity market analysis and portfolio management
 * ═══════════════════════════════════════════════════════════════════════════════
 */

// Alpha Vantage or similar API (demo mode without key)
const ALPHA_VANTAGE_API = "https://www.alphavantage.co/query"

export interface StockQuote {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  high: number
  low: number
  open: number
  previousClose: number
  marketCap?: number
  pe?: number
  dividend?: number
}

export interface StockHistorical {
  date: string
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface WatchlistItem {
  symbol: string
  name: string
  addedAt: number
  alertPrice?: number
  notes?: string
}

export interface StockHolding {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  totalValue: number
  pnl: number
  pnlPercent: number
  purchaseDate: number
}

export interface StockAnalysis {
  symbol: string
  recommendation: "strong_buy" | "buy" | "hold" | "sell" | "strong_sell"
  confidence: number
  technicalScore: number
  fundamentalScore: number
  sentimentScore: number
  priceTarget: number
  reasoning: string[]
}

// Demo stock data (in production, use real API)
const DEMO_STOCKS: Record<string, StockQuote> = {
  AAPL: {
    symbol: "AAPL",
    name: "Apple Inc.",
    price: 189.95,
    change: 2.34,
    changePercent: 1.25,
    volume: 48234567,
    high: 191.05,
    low: 188.12,
    open: 188.50,
    previousClose: 187.61,
    marketCap: 2.95e12,
    pe: 31.2,
    dividend: 0.96,
  },
  GOOGL: {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: 141.80,
    change: -0.95,
    changePercent: -0.67,
    volume: 21456789,
    high: 143.20,
    low: 140.55,
    open: 142.80,
    previousClose: 142.75,
    marketCap: 1.78e12,
    pe: 25.8,
  },
  MSFT: {
    symbol: "MSFT",
    name: "Microsoft Corporation",
    price: 378.91,
    change: 4.56,
    changePercent: 1.22,
    volume: 18765432,
    high: 380.50,
    low: 375.20,
    open: 375.80,
    previousClose: 374.35,
    marketCap: 2.81e12,
    pe: 35.4,
    dividend: 3.00,
  },
  NVDA: {
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    price: 495.22,
    change: 12.45,
    changePercent: 2.58,
    volume: 45678901,
    high: 498.90,
    low: 482.30,
    open: 484.50,
    previousClose: 482.77,
    marketCap: 1.22e12,
    pe: 65.2,
    dividend: 0.16,
  },
  TSLA: {
    symbol: "TSLA",
    name: "Tesla, Inc.",
    price: 238.45,
    change: -5.67,
    changePercent: -2.32,
    volume: 98765432,
    high: 245.80,
    low: 236.20,
    open: 244.50,
    previousClose: 244.12,
    marketCap: 757e9,
    pe: 72.3,
  },
  AMZN: {
    symbol: "AMZN",
    name: "Amazon.com, Inc.",
    price: 178.25,
    change: 1.89,
    changePercent: 1.07,
    volume: 34567890,
    high: 179.50,
    low: 176.30,
    open: 176.80,
    previousClose: 176.36,
    marketCap: 1.84e12,
    pe: 78.5,
  },
  META: {
    symbol: "META",
    name: "Meta Platforms, Inc.",
    price: 505.75,
    change: 8.92,
    changePercent: 1.80,
    volume: 15678901,
    high: 508.20,
    low: 498.50,
    open: 499.00,
    previousClose: 496.83,
    marketCap: 1.30e12,
    pe: 28.9,
    dividend: 2.00,
  },
  AMD: {
    symbol: "AMD",
    name: "Advanced Micro Devices",
    price: 142.56,
    change: 3.21,
    changePercent: 2.30,
    volume: 56789012,
    high: 144.80,
    low: 139.20,
    open: 140.00,
    previousClose: 139.35,
    marketCap: 230e9,
    pe: 45.6,
  },
}

/**
 * Get stock quote
 */
export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
  // In production, call real API
  // const apiKey = process.env.ALPHA_VANTAGE_API_KEY
  // if (!apiKey) return DEMO_STOCKS[symbol.toUpperCase()] || null

  // Demo mode: return cached data with slight variations
  const base = DEMO_STOCKS[symbol.toUpperCase()]
  if (!base) return null

  // Add random variation to simulate live data
  const variation = (Math.random() - 0.5) * 0.02  // ±1%
  const newPrice = base.price * (1 + variation)
  const newChange = newPrice - base.previousClose

  return {
    ...base,
    price: parseFloat(newPrice.toFixed(2)),
    change: parseFloat(newChange.toFixed(2)),
    changePercent: parseFloat(((newChange / base.previousClose) * 100).toFixed(2)),
    high: Math.max(base.high, newPrice),
    low: Math.min(base.low, newPrice),
  }
}

/**
 * Get multiple stock quotes
 */
export async function getStockQuotes(symbols: string[]): Promise<StockQuote[]> {
  const quotes = await Promise.all(symbols.map(getStockQuote))
  return quotes.filter(Boolean) as StockQuote[]
}

/**
 * Get historical data
 */
export async function getStockHistory(
  symbol: string,
  days: number = 30
): Promise<StockHistorical[]> {
  const base = DEMO_STOCKS[symbol.toUpperCase()]
  if (!base) return []

  const history: StockHistorical[] = []
  const now = Date.now()
  let price = base.previousClose

  for (let i = days; i >= 0; i--) {
    const date = new Date(now - i * 24 * 60 * 60 * 1000)
    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue

    const variation = (Math.random() - 0.5) * 0.04
    const open = price
    const close = price * (1 + variation)
    const high = Math.max(open, close) * (1 + Math.random() * 0.01)
    const low = Math.min(open, close) * (1 - Math.random() * 0.01)

    history.push({
      date: date.toISOString().split("T")[0],
      open: parseFloat(open.toFixed(2)),
      high: parseFloat(high.toFixed(2)),
      low: parseFloat(low.toFixed(2)),
      close: parseFloat(close.toFixed(2)),
      volume: Math.floor(base.volume * (0.5 + Math.random())),
    })

    price = close
  }

  return history
}

/**
 * Search stocks by name or symbol
 */
export async function searchStocks(query: string): Promise<StockQuote[]> {
  const upperQuery = query.toUpperCase()
  return Object.values(DEMO_STOCKS).filter(
    (s) =>
      s.symbol.includes(upperQuery) ||
      s.name.toUpperCase().includes(upperQuery)
  )
}

/**
 * Get stock analysis
 */
export async function getStockAnalysis(symbol: string): Promise<StockAnalysis | null> {
  const quote = await getStockQuote(symbol)
  if (!quote) return null

  // Generate analysis based on metrics
  const technicalScore = 50 + (quote.changePercent > 0 ? 20 : -10) + Math.random() * 30
  const fundamentalScore = quote.pe ? (quote.pe < 30 ? 70 : quote.pe < 50 ? 50 : 30) : 50
  const sentimentScore = 40 + Math.random() * 40

  const avgScore = (technicalScore + fundamentalScore + sentimentScore) / 3

  let recommendation: StockAnalysis["recommendation"]
  if (avgScore >= 75) recommendation = "strong_buy"
  else if (avgScore >= 60) recommendation = "buy"
  else if (avgScore >= 40) recommendation = "hold"
  else if (avgScore >= 25) recommendation = "sell"
  else recommendation = "strong_sell"

  const reasoning: string[] = []
  if (quote.changePercent > 2) reasoning.push("Strong upward momentum")
  if (quote.changePercent < -2) reasoning.push("Significant downward pressure")
  if (quote.pe && quote.pe < 25) reasoning.push("Attractive P/E ratio")
  if (quote.pe && quote.pe > 50) reasoning.push("High valuation concern")
  if (quote.volume > 50000000) reasoning.push("High trading volume indicates interest")
  if (quote.dividend && quote.dividend > 2) reasoning.push("Strong dividend yield")

  return {
    symbol: quote.symbol,
    recommendation,
    confidence: parseFloat((avgScore / 100).toFixed(2)),
    technicalScore: parseFloat(technicalScore.toFixed(1)),
    fundamentalScore: parseFloat(fundamentalScore.toFixed(1)),
    sentimentScore: parseFloat(sentimentScore.toFixed(1)),
    priceTarget: parseFloat((quote.price * (1 + (avgScore - 50) / 100)).toFixed(2)),
    reasoning,
  }
}

/**
 * Calculate portfolio metrics
 */
export function calculatePortfolioMetrics(holdings: StockHolding[]): {
  totalValue: number
  totalCost: number
  totalPnl: number
  totalPnlPercent: number
  bestPerformer: StockHolding | null
  worstPerformer: StockHolding | null
} {
  if (holdings.length === 0) {
    return {
      totalValue: 0,
      totalCost: 0,
      totalPnl: 0,
      totalPnlPercent: 0,
      bestPerformer: null,
      worstPerformer: null,
    }
  }

  const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0)
  const totalCost = holdings.reduce((sum, h) => sum + h.shares * h.avgCost, 0)
  const totalPnl = totalValue - totalCost
  const totalPnlPercent = totalCost > 0 ? (totalPnl / totalCost) * 100 : 0

  const sorted = [...holdings].sort((a, b) => b.pnlPercent - a.pnlPercent)

  return {
    totalValue,
    totalCost,
    totalPnl,
    totalPnlPercent,
    bestPerformer: sorted[0],
    worstPerformer: sorted[sorted.length - 1],
  }
}

/**
 * Format market cap for display
 */
export function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`
  if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`
  if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`
  return `$${marketCap.toLocaleString()}`
}

/**
 * Get recommendation color
 */
export function getRecommendationColor(rec: StockAnalysis["recommendation"]): string {
  switch (rec) {
    case "strong_buy":
      return "text-green-500"
    case "buy":
      return "text-green-400"
    case "hold":
      return "text-yellow-500"
    case "sell":
      return "text-red-400"
    case "strong_sell":
      return "text-red-500"
  }
}

/**
 * Get major indices (demo)
 */
export async function getMajorIndices(): Promise<{
  name: string
  value: number
  change: number
  changePercent: number
}[]> {
  return [
    { name: "S&P 500", value: 4567.89, change: 23.45, changePercent: 0.52 },
    { name: "NASDAQ", value: 14234.56, change: 87.65, changePercent: 0.62 },
    { name: "DOW", value: 35678.90, change: 145.23, changePercent: 0.41 },
    { name: "Russell 2000", value: 1876.54, change: -12.34, changePercent: -0.65 },
  ]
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
