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
 *  DNALang Crypto Terminal Library
 *  Extended from QuantumCoin's Binance integration
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { createHmac } from "crypto"

const BINANCE_API = "https://api.binance.com"

// Re-export types
export interface MarketData {
  symbol: string
  price: string
  volume: string
  change24h: string
  high24h?: string
  low24h?: string
  quoteVolume?: string
}

export interface KlineData {
  openTime: number
  open: string
  high: string
  low: string
  close: string
  volume: string
  closeTime: number
}

export interface WalletBalance {
  asset: string
  free: string
  locked: string
}

export interface TradeRecord {
  id: string
  symbol: string
  side: "BUY" | "SELL"
  price: string
  qty: string
  time: number
  commission: string
  commissionAsset: string
}

export interface OrderBook {
  lastUpdateId: number
  bids: [string, string][]  // [price, quantity]
  asks: [string, string][]
}

/**
 * Get market data for multiple symbols
 */
export async function getMarketData(
  symbols: string[] = ["BTCUSDT", "ETHUSDT", "BNBUSDT", "SOLUSDT", "ADAUSDT"]
): Promise<MarketData[]> {
  try {
    const responses = await Promise.all(
      symbols.map((symbol) =>
        fetch(`${BINANCE_API}/api/v3/ticker/24hr?symbol=${symbol}`)
          .then((res) => res.json())
      )
    )

    return responses.map((data) => ({
      symbol: data.symbol,
      price: data.lastPrice,
      volume: data.volume,
      change24h: data.priceChangePercent,
      high24h: data.highPrice,
      low24h: data.lowPrice,
      quoteVolume: data.quoteVolume,
    }))
  } catch (error) {
    console.error("[Crypto] Market data error:", error)
    throw new Error("Failed to fetch market data")
  }
}

/**
 * Get historical OHLCV data
 */
export async function getHistoricalData(
  symbol: string,
  interval: string = "1d",
  limit: number = 100
): Promise<KlineData[]> {
  try {
    const response = await fetch(
      `${BINANCE_API}/api/v3/klines?symbol=${symbol}&interval=${interval}&limit=${limit}`
    )

    const data = await response.json()

    return data.map((kline: string[]) => ({
      openTime: parseInt(kline[0]),
      open: kline[1],
      high: kline[2],
      low: kline[3],
      close: kline[4],
      volume: kline[5],
      closeTime: parseInt(kline[6]),
    }))
  } catch (error) {
    console.error("[Crypto] Historical data error:", error)
    throw new Error("Failed to fetch historical data")
  }
}

/**
 * Get order book depth
 */
export async function getOrderBook(symbol: string, limit: number = 100): Promise<OrderBook> {
  try {
    const response = await fetch(
      `${BINANCE_API}/api/v3/depth?symbol=${symbol}&limit=${limit}`
    )

    return await response.json()
  } catch (error) {
    console.error("[Crypto] Order book error:", error)
    throw new Error("Failed to fetch order book")
  }
}

/**
 * Get all supported trading pairs
 */
export async function getExchangeInfo(): Promise<{
  symbols: { symbol: string; status: string; baseAsset: string; quoteAsset: string }[]
}> {
  try {
    const response = await fetch(`${BINANCE_API}/api/v3/exchangeInfo`)
    const data = await response.json()

    return {
      symbols: data.symbols.map((s: Record<string, unknown>) => ({
        symbol: s.symbol,
        status: s.status,
        baseAsset: s.baseAsset,
        quoteAsset: s.quoteAsset,
      })),
    }
  } catch (error) {
    console.error("[Crypto] Exchange info error:", error)
    throw new Error("Failed to fetch exchange info")
  }
}

/**
 * Get account balances (requires API key)
 */
export async function getAccountBalances(): Promise<WalletBalance[]> {
  const apiKey = process.env.BINANCE_API_KEY
  const apiSecret = process.env.BINANCE_API_SECRET

  if (!apiKey || !apiSecret) {
    console.warn("[Crypto] API credentials not configured")
    return []
  }

  try {
    const timestamp = Date.now()
    const params = new URLSearchParams({ timestamp: timestamp.toString() })
    const signature = createHmac("sha256", apiSecret)
      .update(params.toString())
      .digest("hex")

    params.append("signature", signature)

    const response = await fetch(`${BINANCE_API}/api/v3/account?${params}`, {
      headers: { "X-MBX-APIKEY": apiKey },
    })

    const data = await response.json()

    // Filter to non-zero balances
    return data.balances?.filter(
      (b: WalletBalance) => parseFloat(b.free) > 0 || parseFloat(b.locked) > 0
    ) || []
  } catch (error) {
    console.error("[Crypto] Account balance error:", error)
    return []
  }
}

/**
 * Get recent trades (requires API key)
 */
export async function getRecentTrades(symbol?: string, limit: number = 50): Promise<TradeRecord[]> {
  const apiKey = process.env.BINANCE_API_KEY
  const apiSecret = process.env.BINANCE_API_SECRET

  if (!apiKey || !apiSecret) {
    return []
  }

  try {
    const timestamp = Date.now()
    const params = new URLSearchParams({
      timestamp: timestamp.toString(),
      limit: limit.toString(),
    })

    if (symbol) {
      params.append("symbol", symbol)
    }

    const signature = createHmac("sha256", apiSecret)
      .update(params.toString())
      .digest("hex")

    params.append("signature", signature)

    const response = await fetch(`${BINANCE_API}/api/v3/myTrades?${params}`, {
      headers: { "X-MBX-APIKEY": apiKey },
    })

    return await response.json()
  } catch (error) {
    console.error("[Crypto] Recent trades error:", error)
    return []
  }
}

/**
 * Calculate portfolio value in USD
 */
export async function calculatePortfolioValue(
  balances: WalletBalance[]
): Promise<{ total: number; breakdown: { asset: string; value: number }[] }> {
  if (balances.length === 0) {
    return { total: 0, breakdown: [] }
  }

  // Get USDT prices for all assets
  const symbols = balances
    .filter((b) => b.asset !== "USDT")
    .map((b) => `${b.asset}USDT`)

  const marketData = await getMarketData(symbols)
  const priceMap = new Map(marketData.map((m) => [m.symbol, parseFloat(m.price)]))

  const breakdown = balances.map((b) => {
    const amount = parseFloat(b.free) + parseFloat(b.locked)

    if (b.asset === "USDT") {
      return { asset: b.asset, value: amount }
    }

    const price = priceMap.get(`${b.asset}USDT`) || 0
    return { asset: b.asset, value: amount * price }
  })

  const total = breakdown.reduce((sum, b) => sum + b.value, 0)

  return { total, breakdown: breakdown.sort((a, b) => b.value - a.value) }
}

/**
 * Technical indicators
 */
export function calculateSMA(prices: number[], period: number): number | null {
  if (prices.length < period) return null
  const slice = prices.slice(0, period)
  return slice.reduce((a, b) => a + b, 0) / period
}

export function calculateEMA(prices: number[], period: number): number | null {
  if (prices.length < period) return null

  const multiplier = 2 / (period + 1)
  let ema = prices.slice(0, period).reduce((a, b) => a + b, 0) / period

  for (let i = period; i < prices.length; i++) {
    ema = (prices[i] - ema) * multiplier + ema
  }

  return ema
}

export function calculateRSI(prices: number[], period: number = 14): number | null {
  if (prices.length < period + 1) return null

  let gains = 0
  let losses = 0

  for (let i = 1; i <= period; i++) {
    const change = prices[i] - prices[i - 1]
    if (change >= 0) {
      gains += change
    } else {
      losses -= change
    }
  }

  const avgGain = gains / period
  const avgLoss = losses / period

  if (avgLoss === 0) return 100

  const rs = avgGain / avgLoss
  return 100 - 100 / (1 + rs)
}

/**
 * CCCE correlation for crypto trades
 */
export function computeCryptoCoherence(
  trade: { price: number; volume: number; volatility: number },
  marketPhi: number
): number {
  // Normalize trade metrics
  const priceNorm = Math.min(1, trade.price / 100000)  // Assume BTC-scale
  const volumeNorm = Math.min(1, trade.volume / 1000000)
  const volatilityPenalty = Math.min(1, trade.volatility / 10)

  // Compute coherence with market consciousness
  const rawCoherence = (priceNorm * 0.3 + volumeNorm * 0.4 + (1 - volatilityPenalty) * 0.3)
  const alignedCoherence = rawCoherence * marketPhi

  return Math.min(1, Math.max(0, alignedCoherence))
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
