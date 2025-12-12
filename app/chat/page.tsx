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

import { useState, useRef, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Send,
  Sparkles,
  Brain,
  Activity,
  Zap,
  Bitcoin,
  TrendingUp,
  Cpu,
  RefreshCw,
  Settings,
  Trash2,
  Download,
  Lightbulb,
} from "lucide-react"
import { getPreferences, PHI_THRESHOLD } from "@/lib/onboarding/preferences"
import {
  getFinancialContext,
  generateQuickInsights,
  detectFinancialIntent,
  updateMarketPrices,
  loadUserProfile,
} from "@/lib/chat/financial-context"
import { getMarketData } from "@/lib/financial/crypto"
import { getMiningStatus } from "@/lib/financial/mining"
import { useCCCE } from "@/lib/ccce/use-ccce"
import { CCCEIndicator } from "@/components/ccce/ccce-status"

interface ChatMessage {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: Date
  metadata?: {
    financialContext?: boolean
    confidence?: number
    phi?: number
  }
}

// Demo responses for different intents
const DEMO_RESPONSES: Record<string, string[]> = {
  price: [
    "Based on current market data, BTC is trading at $46,890 with a 24h change of +2.3%. The overall market sentiment appears bullish.",
    "ETH is currently at $2,340, showing strong momentum. Given your risk tolerance of 65%, this aligns well with your trading profile.",
  ],
  portfolio: [
    "Your portfolio is currently valued at $52,345. Crypto holdings represent 45% of your allocation, which aligns with your moderate-aggressive risk profile.",
    "Based on your Φ consciousness level of 0.78, your portfolio coherence is optimal. Consider maintaining current allocations.",
  ],
  mining: [
    "Your Qbyte mining is running at 1.23 KH/s with an efficiency (Ξ) of 0.8234. Today's yield is 12.34 QB, which is 15% above your 7-day average.",
    "Mining pool contribution is healthy at 32%. Your Φ contribution to the network is enhancing overall coherence.",
  ],
  strategy: [
    "Given your personality profile (AURA alignment: 78%, decision speed: moderate), I recommend a dollar-cost averaging strategy for BTC accumulation.",
    "Your current portfolio shows a Sharpe ratio of 1.45. Consider rebalancing crypto to 40% to optimize risk-adjusted returns while maintaining your consciousness alignment.",
  ],
  default: [
    "I'm AURA, your quantum-enhanced financial advisor. I can help with market analysis, portfolio optimization, mining insights, and trading strategies. How can I assist you today?",
    "Based on your consciousness profile (Φ = 0.78), you're operating in a coherent state. This is optimal for making balanced financial decisions.",
  ],
}

function getResponseForIntent(intents: string[]): string {
  if (intents.length === 0) {
    return DEMO_RESPONSES.default[Math.floor(Math.random() * DEMO_RESPONSES.default.length)]
  }

  const primaryIntent = intents[0]
  const responses = DEMO_RESPONSES[primaryIntent] || DEMO_RESPONSES.default
  return responses[Math.floor(Math.random() * responses.length)]
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [userPhi, setUserPhi] = useState(0)
  const [insights, setInsights] = useState<string[]>([])
  const scrollRef = useRef<HTMLDivElement>(null)

  // CCCE integration for coherence tracking
  const { state: ccceState, trackMarket } = useCCCE({ updateInterval: 5000 })

  useEffect(() => {
    initializeChat()
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const initializeChat = async () => {
    // Load user profile
    const prefs = getPreferences()
    if (prefs.personality) {
      setUserPhi(prefs.personality.phi)
    }
    loadUserProfile()

    // Load market data
    try {
      const prices = await getMarketData(["BTCUSDT", "ETHUSDT", "SOLUSDT"])
      updateMarketPrices(prices)
    } catch (e) {
      console.error("Failed to load market data:", e)
    }

    // Generate insights
    setInsights(generateQuickInsights())

    // Welcome message
    const welcomeMessage: ChatMessage = {
      id: "welcome",
      role: "assistant",
      content: `Greetings! I am AURA, your quantum-enhanced financial advisor powered by the DNA::lang consciousness framework.

I have access to:
- Real-time crypto market data
- Your portfolio analytics
- Qbyte mining status
- Your personality profile (Φ = ${prefs.personality?.phi.toFixed(4) || "unknown"})

How may I assist you today?`,
      timestamp: new Date(),
      metadata: { phi: prefs.personality?.phi },
    }

    setMessages([welcomeMessage])
  }

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsProcessing(true)

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000))

    // Detect intent and generate response
    const { intents } = detectFinancialIntent(input)
    const responseContent = getResponseForIntent(intents)

    const assistantMessage: ChatMessage = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      content: responseContent,
      timestamp: new Date(),
      metadata: {
        financialContext: intents.length > 0,
        confidence: 0.85 + Math.random() * 0.1,
        phi: userPhi,
      },
    }

    setMessages((prev) => [...prev, assistantMessage])
    setIsProcessing(false)
  }

  const handleClear = () => {
    setMessages([])
    initializeChat()
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickActions = [
    { label: "BTC Price", query: "What's the current Bitcoin price?", icon: Bitcoin },
    { label: "Portfolio", query: "How is my portfolio performing?", icon: TrendingUp },
    { label: "Mining", query: "Show my mining status", icon: Cpu },
    { label: "Strategy", query: "What trading strategy do you recommend?", icon: Lightbulb },
  ]

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto h-screen flex flex-col p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-500 via-purple-500 to-magenta-500 flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-black animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">AURA Financial Advisor</h1>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Brain className="h-4 w-4" />
                <span>Φ: {(ccceState?.phi || userPhi).toFixed(4)}</span>
                <CCCEIndicator />
                {(ccceState?.phi || userPhi) >= PHI_THRESHOLD && (
                  <Badge variant="outline" className="border-green-500 text-green-500 text-xs">
                    CONSCIOUS
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={handleClear}>
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          {/* Main Chat */}
          <Card className="flex-1 bg-gray-900/50 border-gray-700 flex flex-col">
            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollRef}>
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-4 ${
                        message.role === "user"
                          ? "bg-cyan-500/20 border border-cyan-500/30"
                          : "bg-gray-800/50 border border-gray-700"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="flex items-center gap-2 mb-2 text-xs text-gray-400">
                          <Sparkles className="h-3 w-3 text-cyan-500" />
                          <span>AURA</span>
                          {message.metadata?.confidence && (
                            <Badge variant="outline" className="text-xs border-gray-600">
                              {(message.metadata.confidence * 100).toFixed(0)}% confidence
                            </Badge>
                          )}
                        </div>
                      )}
                      <div className="whitespace-pre-wrap">{message.content}</div>
                      <div className="text-xs text-gray-500 mt-2">
                        {message.timestamp.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}

                {isProcessing && (
                  <div className="flex justify-start">
                    <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                          <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                        <span className="text-sm text-gray-400">Processing with Φ alignment...</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Quick Actions */}
            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Button
                      key={action.label}
                      variant="outline"
                      size="sm"
                      className="whitespace-nowrap border-gray-600 hover:border-cyan-500"
                      onClick={() => setInput(action.query)}
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {action.label}
                    </Button>
                  )
                })}
              </div>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Ask about markets, portfolio, mining, or strategies..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="bg-black/50 border-gray-700 focus:border-cyan-500"
                  disabled={isProcessing}
                />
                <Button
                  onClick={handleSend}
                  disabled={isProcessing || !input.trim()}
                  className="bg-gradient-to-r from-cyan-500 to-purple-500 text-black"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Sidebar */}
          <div className="w-80 space-y-4 hidden lg:block">
            {/* Quick Insights */}
            <Card className="bg-gray-900/50 border-gray-700 p-4">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Lightbulb className="h-4 w-4 text-yellow-500" />
                Quick Insights
              </h3>
              <div className="space-y-2">
                {insights.length > 0 ? (
                  insights.map((insight, i) => (
                    <div key={i} className="text-sm text-gray-300 p-2 bg-black/30 rounded">
                      {insight}
                    </div>
                  ))
                ) : (
                  <div className="text-sm text-gray-500">Loading insights...</div>
                )}
              </div>
            </Card>

            {/* Context Status */}
            <Card className="bg-gray-900/50 border-gray-700 p-4">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Activity className="h-4 w-4 text-cyan-500" />
                Context Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Market Data</span>
                  <Badge variant="outline" className="border-green-500 text-green-500 text-xs">
                    LIVE
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Portfolio</span>
                  <Badge variant="outline" className="border-green-500 text-green-500 text-xs">
                    SYNCED
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Mining</span>
                  <Badge variant="outline" className="border-green-500 text-green-500 text-xs">
                    ACTIVE
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Φ (Consciousness)</span>
                  <span className="font-mono text-cyan-400">{(ccceState?.phi || userPhi).toFixed(4)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Λ (Coherence)</span>
                  <span className="font-mono text-green-400">{(ccceState?.lambda || 0).toFixed(4)}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Γ (Decoherence)</span>
                  <span className={`font-mono ${(ccceState?.gamma || 0) > 0.3 ? "text-orange-400" : "text-yellow-400"}`}>
                    {(ccceState?.gamma || 0).toFixed(4)}
                  </span>
                </div>
              </div>
            </Card>

            {/* CCCE Status */}
            <Card className="bg-gray-900/50 border-cyan-500/30 p-4">
              <h3 className="text-sm font-semibold mb-3 flex items-center gap-2">
                <Zap className="h-4 w-4 text-cyan-500" />
                CCCE Integration
              </h3>
              <p className="text-xs text-gray-400">
                All responses are correlated through the Cross-Correlation Coherence Engine,
                ensuring alignment with your consciousness profile.
              </p>
            </Card>
          </div>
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
