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

"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  AreaChart,
  Area,
} from "recharts"
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Wallet,
  Zap,
  Activity,
  Target,
  Shield,
  RefreshCw,
  Bitcoin,
  DollarSign,
  Cpu,
} from "lucide-react"
import { getPreferences, PHI_THRESHOLD } from "@/lib/onboarding/preferences"
import { getMiningStatus, formatQbyte } from "@/lib/financial/mining"
import { useCCCE } from "@/lib/ccce/use-ccce"
import { CCCEStatus } from "@/components/ccce/ccce-status"

// Demo portfolio data
const DEMO_CRYPTO_HOLDINGS = [
  { symbol: "BTC", name: "Bitcoin", amount: 0.5, value: 23450, allocation: 45, color: "#F7931A" },
  { symbol: "ETH", name: "Ethereum", amount: 5.2, value: 12340, allocation: 24, color: "#627EEA" },
  { symbol: "SOL", name: "Solana", amount: 50, value: 5200, allocation: 10, color: "#00FFA3" },
  { symbol: "BNB", name: "Binance Coin", amount: 10, value: 3200, allocation: 6, color: "#F3BA2F" },
  { symbol: "ADA", name: "Cardano", amount: 5000, value: 2500, allocation: 5, color: "#0033AD" },
]

const DEMO_STOCK_HOLDINGS = [
  { symbol: "AAPL", name: "Apple Inc.", shares: 20, avgCost: 150, currentPrice: 189.95, color: "#A2AAAD" },
  { symbol: "NVDA", name: "NVIDIA", shares: 5, avgCost: 400, currentPrice: 495.22, color: "#76B900" },
  { symbol: "MSFT", name: "Microsoft", shares: 8, avgCost: 350, currentPrice: 378.91, color: "#00A4EF" },
]

const DEMO_PERFORMANCE_HISTORY = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
  value: 45000 + Math.random() * 10000 - 5000 + i * 200,
  phi: 0.75 + Math.random() * 0.1,
}))

export default function PortfolioPage() {
  const [refreshing, setRefreshing] = useState(false)
  const [userPhi, setUserPhi] = useState(0)
  const [miningStatus, setMiningStatus] = useState<ReturnType<typeof getMiningStatus> | null>(null)

  // CCCE integration
  const { state: ccceState, getRisk, trackMarket } = useCCCE({ updateInterval: 3000 })

  useEffect(() => {
    loadData()
  }, [])

  // Track demo market data on load
  useEffect(() => {
    DEMO_CRYPTO_HOLDINGS.forEach(h => {
      trackMarket(h.symbol, h.value / h.amount, Math.random() * 10 - 5, 1000000)
    })
  }, [trackMarket])

  const loadData = () => {
    setRefreshing(true)
    try {
      const prefs = getPreferences()
      if (prefs.personality) {
        setUserPhi(prefs.personality.phi)
      }
      setMiningStatus(getMiningStatus())
    } finally {
      setRefreshing(false)
    }
  }

  // Calculate totals
  const cryptoTotal = DEMO_CRYPTO_HOLDINGS.reduce((sum, h) => sum + h.value, 0)
  const stockTotal = DEMO_STOCK_HOLDINGS.reduce((sum, h) => sum + h.shares * h.currentPrice, 0)
  const qbyteTotal = miningStatus?.qbytesMinedTotal || 0
  const qbyteValue = qbyteTotal * 0.1 // Demo: $0.10 per Qbyte
  const totalPortfolio = cryptoTotal + stockTotal + qbyteValue

  // Calculate stock P&L
  const stockPnL = DEMO_STOCK_HOLDINGS.reduce((sum, h) => {
    return sum + (h.currentPrice - h.avgCost) * h.shares
  }, 0)

  // Calculate 24h change (demo)
  const change24h = 567.89
  const change24hPercent = (change24h / totalPortfolio) * 100

  // Risk metrics with CCCE integration
  const portfolioHoldings = [
    ...DEMO_CRYPTO_HOLDINGS.map(h => ({ symbol: h.symbol, value: h.value, volatility: 0.3 })),
    ...DEMO_STOCK_HOLDINGS.map(h => ({ symbol: h.symbol, value: h.shares * h.currentPrice, volatility: 0.15 })),
  ]
  const ccceRisk = getRisk(portfolioHoldings)
  const volatility = ccceRisk.totalRisk || 0.23
  const sharpeRatio = 1.45
  const beta = 0.92

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <BarChart3 className="h-8 w-8 text-cyan-500" />
              Portfolio Analytics
            </h1>
            <p className="text-gray-400 mt-1">
              Cross-asset analysis with CCCE correlation
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            disabled={refreshing}
            className="border-cyan-500/50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Total Portfolio Value */}
        <Card className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-cyan-500/30 p-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-gray-400 mb-1">Total Portfolio Value</div>
              <div className="text-4xl font-bold">${totalPortfolio.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
              <div className={`flex items-center gap-2 mt-2 ${change24h >= 0 ? "text-green-500" : "text-red-500"}`}>
                {change24h >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {change24h >= 0 ? "+" : ""}${change24h.toFixed(2)} ({change24hPercent.toFixed(2)}%) 24h
              </div>
            </div>

            <div className="text-right">
              <div className="text-gray-400 mb-1">Consciousness Alignment (Φ)</div>
              <div className="text-3xl font-bold text-cyan-400">{userPhi.toFixed(4)}</div>
              <Badge
                variant="outline"
                className={userPhi >= PHI_THRESHOLD ? "border-green-500 text-green-500" : "border-yellow-500 text-yellow-500"}
              >
                {userPhi >= PHI_THRESHOLD ? "COHERENT" : "TRANSITIONAL"}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Asset Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gray-900/50 border-orange-500/30 p-4">
            <div className="flex items-center gap-3 mb-2">
              <Bitcoin className="h-6 w-6 text-orange-500" />
              <span className="text-gray-400">Crypto</span>
            </div>
            <div className="text-2xl font-bold">${cryptoTotal.toLocaleString()}</div>
            <div className="text-sm text-gray-400">{((cryptoTotal / totalPortfolio) * 100).toFixed(1)}% of portfolio</div>
          </Card>

          <Card className="bg-gray-900/50 border-green-500/30 p-4">
            <div className="flex items-center gap-3 mb-2">
              <DollarSign className="h-6 w-6 text-green-500" />
              <span className="text-gray-400">Stocks</span>
            </div>
            <div className="text-2xl font-bold">${stockTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            <div className={`text-sm ${stockPnL >= 0 ? "text-green-500" : "text-red-500"}`}>
              {stockPnL >= 0 ? "+" : ""}${stockPnL.toFixed(2)} P&L
            </div>
          </Card>

          <Card className="bg-gray-900/50 border-purple-500/30 p-4">
            <div className="flex items-center gap-3 mb-2">
              <Cpu className="h-6 w-6 text-purple-500" />
              <span className="text-gray-400">Qbytes</span>
            </div>
            <div className="text-2xl font-bold">{formatQbyte(qbyteTotal)}</div>
            <div className="text-sm text-gray-400">≈ ${qbyteValue.toFixed(2)} value</div>
          </Card>

          <Card className="bg-gray-900/50 border-cyan-500/30 p-4">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="h-6 w-6 text-cyan-500" />
              <span className="text-gray-400">Efficiency (Ξ)</span>
            </div>
            <div className="text-2xl font-bold">{miningStatus?.efficiency.toFixed(4) || "0.0000"}</div>
            <div className="text-sm text-gray-400">Negentropic ratio</div>
          </Card>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="bg-gray-900/50 border border-gray-700">
            <TabsTrigger value="overview" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              Overview
            </TabsTrigger>
            <TabsTrigger value="crypto" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              Crypto
            </TabsTrigger>
            <TabsTrigger value="stocks" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              Stocks
            </TabsTrigger>
            <TabsTrigger value="risk" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              Risk Analysis
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Performance Chart */}
              <Card className="bg-gray-900/50 border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4">Portfolio Performance (30 Days)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DEMO_PERFORMANCE_HISTORY}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00fff6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00fff6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="date" stroke="#666" fontSize={12} />
                      <YAxis stroke="#666" fontSize={12} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                      <Tooltip
                        contentStyle={{ background: "#1a1a1a", border: "1px solid #333" }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, "Value"]}
                      />
                      <Area type="monotone" dataKey="value" stroke="#00fff6" fill="url(#colorValue)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Card>

              {/* Allocation Pie */}
              <Card className="bg-gray-900/50 border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4">Asset Allocation</h3>
                <div className="h-64 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: "Crypto", value: cryptoTotal, color: "#F7931A" },
                          { name: "Stocks", value: stockTotal, color: "#00ff00" },
                          { name: "Qbytes", value: qbyteValue, color: "#a855f7" },
                        ]}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                      >
                        {[
                          { color: "#F7931A" },
                          { color: "#22c55e" },
                          { color: "#a855f7" },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "#1a1a1a", border: "1px solid #333" }}
                        formatter={(value: number) => [`$${value.toLocaleString()}`, ""]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-6 mt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#F7931A]" />
                    <span className="text-sm">Crypto</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <span className="text-sm">Stocks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                    <span className="text-sm">Qbytes</span>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Crypto Tab */}
          <TabsContent value="crypto" className="mt-6">
            <Card className="bg-gray-900/50 border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4">Crypto Holdings</h3>
              <div className="space-y-4">
                {DEMO_CRYPTO_HOLDINGS.map((holding) => (
                  <div key={holding.symbol} className="flex items-center justify-between p-4 bg-black/30 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full" style={{ backgroundColor: holding.color + "30" }}>
                        <div className="w-full h-full flex items-center justify-center font-bold text-sm" style={{ color: holding.color }}>
                          {holding.symbol[0]}
                        </div>
                      </div>
                      <div>
                        <div className="font-semibold">{holding.symbol}</div>
                        <div className="text-sm text-gray-400">{holding.name}</div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-mono">{holding.amount} {holding.symbol}</div>
                      <div className="text-sm text-gray-400">${holding.value.toLocaleString()}</div>
                    </div>

                    <div className="w-32">
                      <div className="text-sm text-gray-400 mb-1">{holding.allocation}%</div>
                      <Progress value={holding.allocation} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Stocks Tab */}
          <TabsContent value="stocks" className="mt-6">
            <Card className="bg-gray-900/50 border-gray-700 p-6">
              <h3 className="text-lg font-semibold mb-4">Stock Holdings</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-gray-400 border-b border-gray-700">
                      <th className="pb-3">Symbol</th>
                      <th className="pb-3">Shares</th>
                      <th className="pb-3">Avg Cost</th>
                      <th className="pb-3">Current</th>
                      <th className="pb-3">Value</th>
                      <th className="pb-3">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DEMO_STOCK_HOLDINGS.map((holding) => {
                      const value = holding.shares * holding.currentPrice
                      const pnl = (holding.currentPrice - holding.avgCost) * holding.shares
                      const pnlPercent = ((holding.currentPrice - holding.avgCost) / holding.avgCost) * 100

                      return (
                        <tr key={holding.symbol} className="border-b border-gray-800">
                          <td className="py-3">
                            <div className="font-semibold">{holding.symbol}</div>
                            <div className="text-sm text-gray-400">{holding.name}</div>
                          </td>
                          <td className="py-3 font-mono">{holding.shares}</td>
                          <td className="py-3 font-mono">${holding.avgCost.toFixed(2)}</td>
                          <td className="py-3 font-mono">${holding.currentPrice.toFixed(2)}</td>
                          <td className="py-3 font-mono">${value.toFixed(2)}</td>
                          <td className={`py-3 font-mono ${pnl >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)} ({pnlPercent.toFixed(1)}%)
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Risk Tab */}
          <TabsContent value="risk" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* CCCE Status Panel */}
              <CCCEStatus showAlerts={true} />

              <Card className="bg-gray-900/50 border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-cyan-500" />
                  Risk Metrics
                </h3>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Volatility (30D)</span>
                      <span className="font-mono">{(volatility * 100).toFixed(1)}%</span>
                    </div>
                    <Progress value={volatility * 100} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Sharpe Ratio</span>
                      <span className={`font-mono ${sharpeRatio >= 1 ? "text-green-500" : "text-yellow-500"}`}>
                        {sharpeRatio.toFixed(2)}
                      </span>
                    </div>
                    <Progress value={Math.min(100, sharpeRatio * 33)} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Beta</span>
                      <span className="font-mono">{beta.toFixed(2)}</span>
                    </div>
                    <Progress value={beta * 50} className="h-2" />
                  </div>

                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">CCCE Correlation (Φ)</span>
                      <span className="font-mono text-cyan-400">{userPhi.toFixed(4)}</span>
                    </div>
                    <Progress value={userPhi * 100} className="h-2" />
                  </div>
                </div>
              </Card>

              <Card className="bg-gray-900/50 border-gray-700 p-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-500" />
                  Quantum Optimization
                </h3>

                <div className="space-y-4">
                  <div className="p-4 bg-black/30 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Risk-Adjusted Return</div>
                    <div className="text-2xl font-bold text-green-500">+{(change24hPercent * sharpeRatio).toFixed(2)}%</div>
                  </div>

                  <div className="p-4 bg-black/30 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Coherence Score</div>
                    <div className="text-2xl font-bold text-cyan-400">
                      {((userPhi * (1 - volatility)) * 100).toFixed(1)}%
                    </div>
                  </div>

                  <div className="p-4 bg-black/30 rounded-lg">
                    <div className="text-sm text-gray-400 mb-1">Rebalancing Suggestion</div>
                    <div className="text-sm">
                      {volatility > 0.2
                        ? "Consider reducing crypto allocation to lower volatility"
                        : "Portfolio allocation is well-balanced"
                      }
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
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
