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
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  TrendingUp,
  TrendingDown,
  Search,
  Star,
  StarOff,
  RefreshCw,
  BarChart3,
  DollarSign,
  Activity,
  Target,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import {
  getStockQuotes,
  getStockAnalysis,
  getMajorIndices,
  formatMarketCap,
  getRecommendationColor,
  type StockQuote,
  type StockAnalysis,
} from "@/lib/financial/stocks"

const DEFAULT_WATCHLIST = ["AAPL", "GOOGL", "MSFT", "NVDA", "TSLA", "AMZN", "META", "AMD"]

export default function StocksPage() {
  const [stocks, setStocks] = useState<StockQuote[]>([])
  const [indices, setIndices] = useState<{ name: string; value: number; change: number; changePercent: number }[]>([])
  const [watchlist, setWatchlist] = useState<string[]>(DEFAULT_WATCHLIST)
  const [selectedStock, setSelectedStock] = useState<StockQuote | null>(null)
  const [analysis, setAnalysis] = useState<StockAnalysis | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    loadData()
    const interval = setInterval(loadData, 30000)
    return () => clearInterval(interval)
  }, [watchlist])

  const loadData = async () => {
    setRefreshing(true)
    try {
      const [quotesData, indicesData] = await Promise.all([
        getStockQuotes(watchlist),
        getMajorIndices(),
      ])
      setStocks(quotesData)
      setIndices(indicesData)

      if (!selectedStock && quotesData.length > 0) {
        setSelectedStock(quotesData[0])
        loadAnalysis(quotesData[0].symbol)
      }
    } finally {
      setRefreshing(false)
    }
  }

  const loadAnalysis = async (symbol: string) => {
    const analysisData = await getStockAnalysis(symbol)
    setAnalysis(analysisData)
  }

  const selectStock = (stock: StockQuote) => {
    setSelectedStock(stock)
    loadAnalysis(stock.symbol)
  }

  const toggleWatchlist = (symbol: string) => {
    setWatchlist((prev) =>
      prev.includes(symbol)
        ? prev.filter((s) => s !== symbol)
        : [...prev, symbol]
    )
  }

  const filteredStocks = searchQuery
    ? stocks.filter(
        (s) =>
          s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : stocks

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-500" />
              Stock Trading Dashboard
            </h1>
            <p className="text-gray-400 mt-1">
              Real-time equity market analysis
            </p>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={loadData}
            disabled={refreshing}
            className="border-green-500/50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>

        {/* Market Indices */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {indices.map((index) => (
            <Card key={index.name} className="bg-gray-900/50 border-gray-700 p-4">
              <div className="text-sm text-gray-400 mb-1">{index.name}</div>
              <div className="text-xl font-bold">{index.value.toLocaleString()}</div>
              <div className={`text-sm flex items-center gap-1 ${index.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                {index.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                {index.change >= 0 ? "+" : ""}{index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Watchlist */}
          <Card className="bg-gray-900/50 border-gray-700 p-6 lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <Star className="h-5 w-5 text-yellow-500" />
                Watchlist
              </h3>
            </div>

            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search stocks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-black/50 border-gray-700"
              />
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {filteredStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedStock?.symbol === stock.symbol
                      ? "bg-green-500/20 border border-green-500/50"
                      : "bg-black/30 hover:bg-gray-800/50"
                  }`}
                  onClick={() => selectStock(stock)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold">{stock.symbol}</div>
                      <div className="text-xs text-gray-400 truncate max-w-[150px]">
                        {stock.name}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono">${stock.price.toFixed(2)}</div>
                      <div className={`text-xs ${stock.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                        {stock.change >= 0 ? "+" : ""}{stock.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Stock Detail */}
          <Card className="bg-gray-900/50 border-gray-700 p-6 lg:col-span-2">
            {selectedStock ? (
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <h2 className="text-2xl font-bold">{selectedStock.symbol}</h2>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => toggleWatchlist(selectedStock.symbol)}
                      >
                        {watchlist.includes(selectedStock.symbol) ? (
                          <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                        ) : (
                          <StarOff className="h-5 w-5 text-gray-500" />
                        )}
                      </Button>
                    </div>
                    <div className="text-gray-400">{selectedStock.name}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-3xl font-bold">${selectedStock.price.toFixed(2)}</div>
                    <div className={`flex items-center justify-end gap-1 ${selectedStock.change >= 0 ? "text-green-500" : "text-red-500"}`}>
                      {selectedStock.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {selectedStock.change >= 0 ? "+" : ""}{selectedStock.change.toFixed(2)} ({selectedStock.changePercent.toFixed(2)}%)
                    </div>
                  </div>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Open</div>
                    <div className="font-mono">${selectedStock.open.toFixed(2)}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">High</div>
                    <div className="font-mono text-green-500">${selectedStock.high.toFixed(2)}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Low</div>
                    <div className="font-mono text-red-500">${selectedStock.low.toFixed(2)}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Volume</div>
                    <div className="font-mono">{(selectedStock.volume / 1e6).toFixed(2)}M</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Prev Close</div>
                    <div className="font-mono">${selectedStock.previousClose.toFixed(2)}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Market Cap</div>
                    <div className="font-mono">{selectedStock.marketCap ? formatMarketCap(selectedStock.marketCap) : "N/A"}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">P/E Ratio</div>
                    <div className="font-mono">{selectedStock.pe?.toFixed(2) || "N/A"}</div>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <div className="text-xs text-gray-400">Dividend</div>
                    <div className="font-mono">{selectedStock.dividend ? `$${selectedStock.dividend.toFixed(2)}` : "N/A"}</div>
                  </div>
                </div>

                {/* Analysis */}
                {analysis && (
                  <div className="border-t border-gray-700 pt-6">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <BarChart3 className="h-5 w-5 text-cyan-500" />
                      AI Analysis
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Recommendation</span>
                          <Badge className={`${getRecommendationColor(analysis.recommendation)} bg-transparent border`}>
                            {analysis.recommendation.toUpperCase().replace("_", " ")}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Confidence</span>
                          <span className="font-mono">{(analysis.confidence * 100).toFixed(0)}%</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Price Target</span>
                          <span className="font-mono text-cyan-400">${analysis.priceTarget.toFixed(2)}</span>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Technical</span>
                            <span>{analysis.technicalScore.toFixed(0)}/100</span>
                          </div>
                          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-blue-500"
                              style={{ width: `${analysis.technicalScore}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Fundamental</span>
                            <span>{analysis.fundamentalScore.toFixed(0)}/100</span>
                          </div>
                          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-green-500"
                              style={{ width: `${analysis.fundamentalScore}%` }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-400">Sentiment</span>
                            <span>{analysis.sentimentScore.toFixed(0)}/100</span>
                          </div>
                          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-purple-500"
                              style={{ width: `${analysis.sentimentScore}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {analysis.reasoning.length > 0 && (
                      <div className="mt-4 p-4 bg-black/30 rounded-lg">
                        <div className="text-sm text-gray-400 mb-2">Key Insights</div>
                        <ul className="space-y-1">
                          {analysis.reasoning.map((r, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4 border-t border-gray-700">
                  <Button className="flex-1 bg-green-500 hover:bg-green-600 text-black">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Buy
                  </Button>
                  <Button className="flex-1 bg-red-500 hover:bg-red-600 text-white">
                    <Activity className="h-4 w-4 mr-2" />
                    Sell
                  </Button>
                  <Button variant="outline" className="border-cyan-500/50">
                    <Target className="h-4 w-4 mr-2" />
                    Set Alert
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                Select a stock to view details
              </div>
            )}
          </Card>
        </div>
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
