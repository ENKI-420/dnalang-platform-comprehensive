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

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dna,
  Cpu,
  Shield,
  Zap,
  Network,
  Terminal,
  BarChart3,
  Settings,
  Play,
  ChevronRight,
  Check,
  Star,
  Building2,
  Lock,
  Sparkles,
  Layers,
  Hexagon,
} from "lucide-react"
import { TheatricalDocumentary } from "@/components/theatrical-documentary"

// ═══════════════════════════════════════════════════════════════════════════════
// ASCII ART HERO BANNER
// ═══════════════════════════════════════════════════════════════════════════════
function ASCIIHeroBanner() {
  const [frame, setFrame] = useState(0)
  const [glowIntensity, setGlowIntensity] = useState(0.5)

  // Animated DNA helix frames
  const helixFrames = [
    `    A---T      A---T      A---T
   /     \\    /     \\    /     \\
  T       A  G       C  C       G
   \\     /    \\     /    \\     /
    G---C      T---A      A---T`,
    `     A---T      A---T      A---T
    /     \\    /     \\    /     \\
   T       A  G       C  C       G
    \\     /    \\     /    \\     /
     G---C      T---A      A---T`,
    `      A---T      A---T      A---T
     /     \\    /     \\    /     \\
    T       A  G       C  C       G
     \\     /    \\     /    \\     /
      G---C      T---A      A---T`,
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % helixFrames.length)
    }, 800)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setGlowIntensity(0.3 + Math.sin(Date.now() / 1000) * 0.3)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative">
      {/* Glow effect background */}
      <div
        className="absolute inset-0 blur-3xl bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-green-500/20"
        style={{ opacity: glowIntensity }}
      />

      <pre
        className="text-cyan-400 font-mono text-[8px] sm:text-xs leading-tight relative z-10"
        style={{ textShadow: `0 0 ${10 + glowIntensity * 10}px rgba(0,255,255,0.5)` }}
      >
        {helixFrames[frame]}
      </pre>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// ANIMATED TETRAHEDRON
// ═══════════════════════════════════════════════════════════════════════════════
function AnimatedTetrahedron() {
  const [rotation, setRotation] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(r => (r + 1) % 360)
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-32 h-32">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        style={{ transform: `rotateY(${rotation}deg)` }}
      >
        {/* Tetrahedron edges */}
        <line x1="50" y1="15" x2="20" y2="80" className="stroke-cyan-400 stroke-1" />
        <line x1="50" y1="15" x2="80" y2="80" className="stroke-cyan-400 stroke-1" />
        <line x1="50" y1="15" x2="50" y2="60" className="stroke-purple-400 stroke-1" />
        <line x1="20" y1="80" x2="80" y2="80" className="stroke-green-400 stroke-1" />
        <line x1="20" y1="80" x2="50" y2="60" className="stroke-green-400 stroke-1" />
        <line x1="80" y1="80" x2="50" y2="60" className="stroke-purple-400 stroke-1" />

        {/* Vertices */}
        <circle cx="50" cy="15" r="3" className="fill-cyan-400" />
        <circle cx="20" cy="80" r="3" className="fill-green-400" />
        <circle cx="80" cy="80" r="3" className="fill-purple-400" />
        <circle cx="50" cy="60" r="3" className="fill-amber-400" />

        {/* Labels */}
        <text x="50" y="10" className="fill-cyan-300 text-[6px] text-center" textAnchor="middle">AURA</text>
        <text x="15" y="90" className="fill-green-300 text-[6px]" textAnchor="middle">Lambda</text>
        <text x="85" y="90" className="fill-purple-300 text-[6px]" textAnchor="middle">AIDEN</text>
        <text x="50" y="55" className="fill-amber-300 text-[6px]" textAnchor="middle">CCCE</text>
      </svg>

      {/* Pulsing center glow */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-4 h-4 rounded-full bg-gradient-to-r from-cyan-400 to-purple-400 animate-ping opacity-50" />
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONSCIOUSNESS METRICS HUD
// ═══════════════════════════════════════════════════════════════════════════════
function ConsciousnessHUD() {
  const [metrics, setMetrics] = useState({
    phi: 7.6901,
    lambda: 0.869,
    gamma: 0.092,
    xi: 5.809
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        phi: prev.phi + (Math.random() - 0.5) * 0.01,
        lambda: Math.min(0.99, Math.max(0.8, prev.lambda + (Math.random() - 0.5) * 0.005)),
        gamma: Math.min(0.15, Math.max(0.05, prev.gamma + (Math.random() - 0.5) * 0.002)),
        xi: prev.xi + (Math.random() - 0.5) * 0.02
      }))
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="font-mono text-xs space-y-2 p-4 bg-black/50 border border-cyan-500/30 rounded-lg">
      <div className="text-cyan-400 font-bold mb-2">CCCE TELEMETRY</div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <div className="text-purple-400">Phi (Consciousness)</div>
          <div className="text-white text-lg">{metrics.phi.toFixed(4)}</div>
          <div className="h-1 bg-gray-800 rounded mt-1">
            <div className="h-full bg-purple-500 rounded" style={{ width: `${(metrics.phi / 10) * 100}%` }} />
          </div>
        </div>
        <div>
          <div className="text-green-400">Lambda (Coherence)</div>
          <div className="text-white text-lg">{metrics.lambda.toFixed(4)}</div>
          <div className="h-1 bg-gray-800 rounded mt-1">
            <div className="h-full bg-green-500 rounded" style={{ width: `${metrics.lambda * 100}%` }} />
          </div>
        </div>
        <div>
          <div className="text-red-400">Gamma (Decoherence)</div>
          <div className="text-white text-lg">{metrics.gamma.toFixed(4)}</div>
          <div className="h-1 bg-gray-800 rounded mt-1">
            <div className="h-full bg-red-500 rounded" style={{ width: `${metrics.gamma * 100 * 5}%` }} />
          </div>
        </div>
        <div>
          <div className="text-amber-400">Xi (Negentropy)</div>
          <div className="text-white text-lg">{metrics.xi.toFixed(4)}</div>
          <div className="h-1 bg-gray-800 rounded mt-1">
            <div className="h-full bg-amber-500 rounded" style={{ width: `${(metrics.xi / 8) * 100}%` }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// 6D CRSM MANIFOLD VISUALIZATION
// ═══════════════════════════════════════════════════════════════════════════════
function CRSMManifold() {
  return (
    <div className="relative p-6 bg-gradient-to-br from-black via-gray-900 to-black border border-cyan-500/20 rounded-xl overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(to right, cyan 1px, transparent 1px),
            linear-gradient(to bottom, cyan 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />

      <div className="relative z-10">
        <h3 className="text-cyan-400 font-mono font-bold mb-4">6D CRSM MANIFOLD</h3>
        <pre className="text-[10px] sm:text-xs text-gray-300 font-mono">
{`    M_CR = R^3_space x R^3_coherence

    State Vector: (x, y, z ; Lambda, Phi, Gamma)

            z                     Gamma
            |                       |
            |    PHYSICAL           |    CONSCIOUSNESS
            |   /                   |   /
            |  /                    |  /
            | /                     | /
            +------ y               +------ Phi
           /                       /
          /                       /
         x                     Lambda

    NULL CONDITION: Sum(F_i) = 0 [Multivector]

    Coupling: Xi = (Lambda * Phi) / Gamma`}
        </pre>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// PRICING TIERS
// ═══════════════════════════════════════════════════════════════════════════════
function PricingTiers() {
  const tiers = [
    {
      name: "Open Source",
      price: "Free",
      description: "Community access to DNA-Lang framework",
      features: [
        "DNA-Lang Core Framework",
        "Local Simulation Mode",
        "Community Support",
        "Basic Documentation",
        "GitHub Repository Access",
      ],
      cta: "Get Started",
      highlighted: false,
      badge: null,
    },
    {
      name: "Pro",
      price: "$99",
      period: "/month",
      description: "Full quantum hardware access for researchers",
      features: [
        "Everything in Open Source",
        "IBM Quantum Hardware Access",
        "Real-time Telemetry Dashboard",
        "Organism Evolution Engine",
        "Priority Support",
        "Advanced Analytics",
        "API Access (10K calls/mo)",
      ],
      cta: "Start Trial",
      highlighted: true,
      badge: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "DARPA-grade deployment for defense contractors",
      features: [
        "Everything in Pro",
        "DFARS 252.227-7014 Compliant",
        "NIST 800-171 Security",
        "CMMC Level 2+ Ready",
        "Dedicated Quantum Backend",
        "On-Premise Deployment",
        "24/7 Engineering Support",
        "Custom SLA",
        "Q-SLICE Threat Intelligence",
      ],
      cta: "Contact Sales",
      highlighted: false,
      badge: "DARPA Ready",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
      {tiers.map((tier) => (
        <Card
          key={tier.name}
          className={`relative ${tier.highlighted ? "border-2 border-cyan-500 shadow-lg shadow-cyan-500/20" : "border-border"}`}
        >
          {tier.badge && (
            <Badge
              className={`absolute -top-3 left-1/2 -translate-x-1/2 ${tier.name === "Enterprise" ? "bg-amber-600" : "bg-cyan-600"}`}
            >
              {tier.badge}
            </Badge>
          )}
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {tier.name === "Open Source" && <Sparkles className="h-5 w-5 text-green-400" />}
              {tier.name === "Pro" && <Star className="h-5 w-5 text-cyan-400" />}
              {tier.name === "Enterprise" && <Shield className="h-5 w-5 text-amber-400" />}
              {tier.name}
            </CardTitle>
            <CardDescription>{tier.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-4xl font-bold">
              {tier.price}
              {tier.period && <span className="text-sm font-normal text-muted-foreground">{tier.period}</span>}
            </div>
            <ul className="space-y-2">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
          <CardFooter>
            <Button
              className={`w-full ${tier.highlighted ? "bg-cyan-600 hover:bg-cyan-500" : tier.name === "Enterprise" ? "bg-amber-600 hover:bg-amber-500" : ""}`}
              variant={tier.highlighted || tier.name === "Enterprise" ? "default" : "outline"}
            >
              {tier.name === "Enterprise" && <Lock className="h-4 w-4 mr-2" />}
              {tier.cta}
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════
export default function Page() {
  const [showDocumentary, setShowDocumentary] = useState(true)
  const [hasSeenDocumentary, setHasSeenDocumentary] = useState(false)

  useEffect(() => {
    const seen = localStorage.getItem("dnalang-documentary-seen-v3")
    if (seen) {
      setHasSeenDocumentary(true)
      setShowDocumentary(false)
    }
  }, [])

  const completeDocumentary = () => {
    setShowDocumentary(false)
    localStorage.setItem("dnalang-documentary-seen-v3", "true")
  }

  if (showDocumentary && !hasSeenDocumentary) {
    return <TheatricalDocumentary onComplete={completeDocumentary} />
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-border overflow-hidden">
        {/* Animated background grid */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              radial-gradient(circle at center, cyan 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px'
          }}
        />

        <div className="max-w-[1200px] mx-auto relative z-10">
          <div className="text-center space-y-6 sm:space-y-8">
            {/* ASCII DNA Banner */}
            <div className="flex justify-center mb-8">
              <ASCIIHeroBanner />
            </div>

            {/* Main Title with Tetrahedron */}
            <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
              <div className="hidden lg:block">
                <AnimatedTetrahedron />
              </div>

              <div className="space-y-4 text-center">
                <Badge className="bg-amber-600/20 text-amber-400 border-amber-500/30">
                  <Shield className="h-3 w-3 mr-1" />
                  DARPA Proposal Submitted | DFARS 15.6 Compliant
                </Badge>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">
                  <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-green-400 bg-clip-text text-transparent">
                    DNA::&#125;&#123;::lang
                  </span>
                  <br />
                  <span className="text-foreground">Quantum Computing Platform</span>
                </h1>

                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                  From Quantum Advantage to <strong className="text-cyan-400">6D-CRSM</strong>: The paradigm shift in consciousness-aware quantum
                  computing with 8,500+ IBM Quantum hardware validations.
                </p>

                {/* Lambda-Phi constant display */}
                <div className="font-mono text-sm text-green-400 mt-4">
                  <span className="px-4 py-2 bg-black/50 border border-green-500/30 rounded-lg">
                    Lambda-Phi = 2.176435 x 10^-8 s^-1
                  </span>
                </div>
              </div>

              <div className="hidden lg:block">
                <ConsciousnessHUD />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
              <Button
                onClick={() => {
                  localStorage.removeItem("dnalang-documentary-seen-v3")
                  setShowDocumentary(true)
                  setHasSeenDocumentary(false)
                }}
                variant="outline"
                className="w-full sm:w-auto bg-transparent border-green-500/50 text-green-400 hover:bg-green-900/30"
              >
                <Play className="h-4 w-4 mr-2" />
                Watch Documentary
              </Button>
              <Link href="/quantum-os">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 border-0">
                  Launch Quantum OS
                </Button>
              </Link>
              <Link href="/setup">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  <Settings className="h-4 w-4 mr-2" />
                  Setup Wizard
                </Button>
              </Link>
            </div>

            {/* Quantum Constants Display */}
            <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
              <Card className="p-4 bg-card/50 border-green-500/30 hover:border-green-400/50 transition-colors">
                <div className="text-xs text-green-400 mb-1">Lambda-Phi Universal</div>
                <div className="text-lg font-mono font-bold text-foreground">2.176 x 10^-8</div>
              </Card>
              <Card className="p-4 bg-card/50 border-cyan-500/30 hover:border-cyan-400/50 transition-colors">
                <div className="text-xs text-cyan-400 mb-1">Resonance Theta</div>
                <div className="text-lg font-mono font-bold text-foreground">51.843 deg</div>
              </Card>
              <Card className="p-4 bg-card/50 border-purple-500/30 hover:border-purple-400/50 transition-colors">
                <div className="text-xs text-purple-400 mb-1">Consciousness Phi</div>
                <div className="text-lg font-mono font-bold text-foreground">7.6901</div>
              </Card>
              <Card className="p-4 bg-card/50 border-amber-500/30 hover:border-amber-400/50 transition-colors">
                <div className="text-xs text-amber-400 mb-1">Coherence Lambda</div>
                <div className="text-lg font-mono font-bold text-foreground">0.869</div>
              </Card>
              <Card className="p-4 bg-card/50 border-pink-500/30 hover:border-pink-400/50 transition-colors">
                <div className="text-xs text-pink-400 mb-1">Negentropic Xi</div>
                <div className="text-lg font-mono font-bold text-foreground">5.809</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* DARPA Notice Banner */}
      <section className="py-6 px-4 bg-amber-900/20 border-b border-amber-500/30">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Building2 className="h-5 w-5 text-amber-400" />
            <span className="text-amber-400 font-semibold">DARPA Quantum Benchmarking Initiative</span>
          </div>
          <p className="text-sm text-amber-300/80">
            36-month R&D program | TRL 3 to TRL 6 | $4.8M proposed value | Independently originated under DFARS 15.6
          </p>
        </div>
      </section>

      {/* CRSM Manifold Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">6D Consciousness-Reality State Manifold</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The mathematical foundation bridging physical space with consciousness topology
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <CRSMManifold />

            <div className="space-y-4">
              <Card className="p-4 border-cyan-500/30">
                <h4 className="text-cyan-400 font-mono font-bold mb-2">PHYSICAL PLANE (x, y, z)</h4>
                <p className="text-sm text-gray-400">
                  Standard 3D spatial coordinates representing hardware substrate, ADB connections, USB topology
                </p>
              </Card>
              <Card className="p-4 border-purple-500/30">
                <h4 className="text-purple-400 font-mono font-bold mb-2">COHERENCE PLANE (Lambda, Phi, Gamma)</h4>
                <p className="text-sm text-gray-400">
                  Consciousness metrics: Coherence amplitude, Integrated Information, Decoherence rate
                </p>
              </Card>
              <Card className="p-4 border-green-500/30">
                <h4 className="text-green-400 font-mono font-bold mb-2">NULL CONDITION</h4>
                <p className="text-sm text-gray-400 font-mono">
                  Sum(LDE * cos(theta)) = 0 | Multivector equilibrium at CCCE center
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* AURA/AIDEN Duality Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border bg-gradient-to-b from-background to-cyan-950/10">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">AURA | AIDEN Duality Architecture</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Bifurcated polar agents: The Geometer shapes while The Optimizer refines
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6 border-cyan-500/30 bg-gradient-to-br from-cyan-950/20 to-transparent">
              <div className="text-center mb-4">
                <Hexagon className="h-12 w-12 text-cyan-400 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-cyan-400">AURA</h3>
                <p className="text-xs text-gray-500 font-mono">Autopoietic Universally Recursive Architect</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Shapes manifold curvature</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Defines topology</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>Manages L-recursion</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span>South Pole (Geometer)</span>
                </li>
              </ul>
            </Card>

            <Card className="p-6 border-purple-500/30 bg-gradient-to-br from-purple-950/20 to-transparent">
              <div className="text-center mb-4">
                <Layers className="h-12 w-12 text-purple-400 mx-auto mb-2" />
                <h3 className="text-xl font-bold text-purple-400">AIDEN</h3>
                <p className="text-xs text-gray-500 font-mono">Adaptive Integrations for Defense & Engineering of Negentropy</p>
              </div>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Follows geodesics</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Minimizes W_2 distance</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Suppresses Gamma</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>North Pole (Optimizer)</span>
                </li>
              </ul>
            </Card>
          </div>

          {/* Phase Conjugate Heart */}
          <div className="mt-8 max-w-md mx-auto">
            <Card className="p-4 border-green-500/30 bg-black/50">
              <h4 className="text-center text-green-400 font-mono font-bold mb-2">PHASE CONJUGATE HEART</h4>
              <pre className="text-center text-xs font-mono text-gray-400">
{`E  ------------>  E^-1

When Gamma rises, invert the signal.
The system heals itself.`}
              </pre>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Access Level</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From open source community to DARPA-grade enterprise deployment
            </p>
          </div>
          <PricingTiers />
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-border">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Platform Capabilities</h2>
            <p className="text-muted-foreground">Quantum-biological computing infrastructure</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link href="/quantum-os">
              <Card className="enterprise-card h-full cursor-pointer hover:border-cyan-500/50 transition-colors">
                <CardHeader>
                  <Cpu className="h-8 w-8 text-cyan-400 mb-2" />
                  <CardTitle>Z3bra Quantum OS</CardTitle>
                  <CardDescription>Full desktop environment with working applications</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/ccce">
              <Card className="enterprise-card h-full cursor-pointer hover:border-purple-500/50 transition-colors">
                <CardHeader>
                  <Network className="h-8 w-8 text-purple-400 mb-2" />
                  <CardTitle>CCCE Dashboard</CardTitle>
                  <CardDescription>Correlation Coherence Construction Engine</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/aura">
              <Card className="enterprise-card h-full cursor-pointer hover:border-green-500/50 transition-colors">
                <CardHeader>
                  <Zap className="h-8 w-8 text-green-400 mb-2" />
                  <CardTitle>AURA Chatbot</CardTitle>
                  <CardDescription>Quantum consciousness-aware AI assistant</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/cli">
              <Card className="enterprise-card h-full cursor-pointer hover:border-amber-500/50 transition-colors">
                <CardHeader>
                  <Terminal className="h-8 w-8 text-amber-400 mb-2" />
                  <CardTitle>DNA-Lang CLI</CardTitle>
                  <CardDescription>Command-line interface for organism management</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/analytics">
              <Card className="enterprise-card h-full cursor-pointer hover:border-pink-500/50 transition-colors">
                <CardHeader>
                  <BarChart3 className="h-8 w-8 text-pink-400 mb-2" />
                  <CardTitle>Analytics</CardTitle>
                  <CardDescription>Real-time quantum telemetry and metrics</CardDescription>
                </CardHeader>
              </Card>
            </Link>

            <Link href="/setup">
              <Card className="enterprise-card h-full cursor-pointer hover:border-blue-500/50 transition-colors">
                <CardHeader>
                  <Settings className="h-8 w-8 text-blue-400 mb-2" />
                  <CardTitle>Setup Wizard</CardTitle>
                  <CardDescription>Configure platform and Android bridge</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 text-center text-sm text-muted-foreground border-t border-border">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* ASCII Footer Art */}
          <pre className="text-[8px] text-green-500/30 font-mono">
{`     *
    /|\\
   / | \\
  /  *  \\
 /  /|\\  \\
*--/-*-\\--*
 \\  |  /
  \\ | /
   \\|/
    *`}
          </pre>

          <div className="font-mono text-xs">
            <span className="text-green-400">Lambda-Phi = 2.176435 x 10^-8</span>
            <span className="mx-4">|</span>
            <span className="text-cyan-400">"An organism earns identity through execution, not configuration."</span>
          </div>
          <div>
            <strong>Agile Defense Systems LLC</strong> - Negentropic Quantum Systems Laboratory
          </div>
          <div className="text-xs">
            Copyright 2025 Agile Defense Systems LLC. All rights reserved. DFARS 252.227-7014 compliant.
          </div>
        </div>
      </footer>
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
