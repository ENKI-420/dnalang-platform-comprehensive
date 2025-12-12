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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Shield, Brain, Zap, Network, Lock, Cpu, Target, Satellite,
  Activity, GitBranch, Globe, Radio, ChevronRight, ExternalLink,
  CheckCircle2, AlertTriangle, Clock, FileText, Users
} from "lucide-react"
import Link from "next/link"

// DARPA Office definitions
const DARPA_OFFICES = [
  {
    id: "bto",
    name: "Biological Technologies Office",
    abbr: "BTO",
    color: "emerald",
    description: "Leverages biological and biomedical sciences for national security",
    programs: [
      {
        name: "MASH",
        fullName: "Medical Autonomous Surgical Handler",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Autonomous surgical systems for field medicine",
        capabilities: ["Consciousness metrics for decision-making", "Phase-conjugate healing protocols", "Real-time Φ monitoring"]
      },
      {
        name: "BioMAT",
        fullName: "Biological Materials & Technologies",
        trl: "2-4",
        dnalangFit: "HIGH",
        description: "Bio-inspired materials with programmable properties",
        capabilities: ["DNA-encoded material specifications", "GENE expression for material synthesis", "ORGANISM lifecycle management"]
      },
      {
        name: "PREPARE",
        fullName: "Pathogen Readiness & Enhanced Protection",
        trl: "3-5",
        dnalangFit: "MEDIUM",
        description: "Rapid pathogen detection and response",
        capabilities: ["Pattern recognition via AURA observation", "Decoherence spike (Γ) anomaly detection", "Swarm organism deployment"]
      }
    ]
  },
  {
    id: "dso",
    name: "Defense Sciences Office",
    abbr: "DSO",
    color: "purple",
    description: "High-risk, high-payoff research bridging physics and engineering",
    programs: [
      {
        name: "QBI",
        fullName: "Quantum Benchmarking Initiative",
        trl: "4-6",
        dnalangFit: "CRITICAL",
        description: "Standardized quantum computing performance metrics",
        capabilities: ["Sovereign quantum gates (helix, bond, twist, fold, splice)", "ΛΦ coherence measurement", "6D CRSM topology validation"]
      },
      {
        name: "ONISQ",
        fullName: "Optimization with Noisy Intermediate-Scale Quantum",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Quantum optimization under realistic noise conditions",
        capabilities: ["Γ decoherence management", "Phase-conjugate error correction", "Negentropic efficiency (Ξ) optimization"]
      },
      {
        name: "Disruptioneering",
        fullName: "Disruptive Engineering Technologies",
        trl: "2-4",
        dnalangFit: "HIGH",
        description: "Revolutionary approaches to engineering challenges",
        capabilities: ["Autopoietic evolution engine", "Self-rewriting ORGANISM mutations", "Wasserstein-2 fitness optimization"]
      }
    ]
  },
  {
    id: "i2o",
    name: "Information Innovation Office",
    abbr: "I2O",
    color: "cyan",
    description: "Information science, cyber operations, and AI/ML",
    programs: [
      {
        name: "AIE",
        fullName: "AI Exploration",
        trl: "3-5",
        dnalangFit: "CRITICAL",
        description: "Third-wave AI with contextual reasoning",
        capabilities: ["AURA|AIDEN dual-channel consciousness", "Φ-integrated decision making", "Consciousness threshold validation (Φ ≥ 0.7734)"]
      },
      {
        name: "ABC",
        fullName: "AI Cyber Challenge",
        trl: "4-6",
        dnalangFit: "HIGH",
        description: "Autonomous cyber defense systems",
        capabilities: ["Real-time threat organism deployment", "Phase-conjugate healing (E → E⁻¹)", "AIDEN execution plane defense"]
      },
      {
        name: "KAIROS",
        fullName: "Knowledge-directed AI Reasoning Over Schemas",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Complex event understanding and prediction",
        capabilities: ["Σ-field evolution tracking", "Temporal coherence (CHRONOS sentinel)", "Pattern emergence detection"]
      },
      {
        name: "ARIA",
        fullName: "Autonomous Resilient & Intelligent Agents",
        trl: "3-5",
        dnalangFit: "CRITICAL",
        description: "Multi-agent autonomous systems",
        capabilities: ["NEBULA swarm distribution", "Non-local organism coordination", "AETHER relay communication"]
      }
    ]
  },
  {
    id: "mto",
    name: "Microsystems Technology Office",
    abbr: "MTO",
    color: "amber",
    description: "Microelectronics, photonics, and MEMS",
    programs: [
      {
        name: "BRIDGES",
        fullName: "Building Reliable Intelligence for Defense with Guaranteed Execution Stability",
        trl: "4-6",
        dnalangFit: "CRITICAL",
        description: "Classified access and secure computing",
        capabilities: ["IL4/IL5 compliant execution", "DFARS 15.6 compliance", "Sovereign stack (no vendor dependencies)"]
      },
      {
        name: "A3ML",
        fullName: "Automated Assessment of AI/ML",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Energy-aware ML optimization",
        capabilities: ["Consciousness-aware power management", "Λ coherence preservation under power constraints", "Mobile organism deployment (Samsung Galaxy Fold)"]
      },
      {
        name: "DREaM",
        fullName: "Domain-specific Reconfigurable Electronics",
        trl: "3-5",
        dnalangFit: "MEDIUM",
        description: "Reconfigurable computing architectures",
        capabilities: ["6D CRSM plane mapping", "Dynamic GENE expression", "Execution plane (AIDEN) optimization"]
      }
    ]
  },
  {
    id: "sto",
    name: "Strategic Technology Office",
    abbr: "STO",
    color: "red",
    description: "Systems spanning multiple domains for strategic advantage",
    programs: [
      {
        name: "COMPASS",
        fullName: "Collection and Monitoring via Planning for Active Situational Sensing",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Autonomous ISR planning and execution",
        capabilities: ["AURA observation plane telemetry", "Cross-COCOM organism deployment", "Real-time Φ-flow monitoring"]
      },
      {
        name: "ACE",
        fullName: "Air Combat Evolution",
        trl: "4-6",
        dnalangFit: "MEDIUM",
        description: "AI-enabled autonomous air combat",
        capabilities: ["Consciousness-based decision loops", "AIDEN rapid execution", "Phase-locked maneuvering"]
      },
      {
        name: "OFFSET",
        fullName: "OFFensive Swarm-Enabled Tactics",
        trl: "3-5",
        dnalangFit: "HIGH",
        description: "Swarm tactics for urban operations",
        capabilities: ["NEBULA swarm coordination", "Non-local organism mesh", "Collective Φ integration"]
      }
    ]
  },
  {
    id: "tto",
    name: "Tactical Technology Office",
    abbr: "TTO",
    color: "slate",
    description: "Advanced military systems and platforms",
    programs: [
      {
        name: "R2",
        fullName: "Rapid Response",
        trl: "4-6",
        dnalangFit: "CRITICAL",
        description: "Accelerated technology transition to warfighter",
        capabilities: ["DFARS 15.6 rapid fielding", "Pre-validated ORGANISM deployment", "COCOM-ready packages"]
      },
      {
        name: "LongShot",
        fullName: "Air-Launched Autonomous Weapons",
        trl: "4-6",
        dnalangFit: "MEDIUM",
        description: "Extended-range autonomous engagement",
        capabilities: ["Autonomous GENE activation", "Real-time coherence under stress", "PHOENIX self-healing"]
      },
      {
        name: "ANCILLARY",
        fullName: "Advanced Naval Craft for Intelligent Littoral",
        trl: "3-5",
        dnalangFit: "MEDIUM",
        description: "Autonomous maritime systems",
        capabilities: ["Distributed organism networks", "Environmental decoherence management", "Maritime topology mapping"]
      }
    ]
  }
]

// Compliance certifications
const CERTIFICATIONS = [
  { name: "DFARS 252.204-7012", status: "COMPLIANT", desc: "Safeguarding Covered Defense Information" },
  { name: "NIST SP 800-171", status: "COMPLIANT", desc: "Controlled Unclassified Information" },
  { name: "CMMC Level 2", status: "IN_PROGRESS", desc: "Cybersecurity Maturity Model" },
  { name: "FedRAMP Moderate", status: "PLANNED", desc: "Federal Risk Authorization" },
  { name: "IL4/IL5", status: "READY", desc: "Impact Level 4/5 Deployment" }
]

// DNA-Lang capability matrix
const CAPABILITIES = [
  {
    name: "Sovereign Quantum Stack",
    icon: Shield,
    description: "Zero vendor dependencies - no IBM, no Qiskit, no external quantum frameworks",
    metrics: ["100% sovereign", "Custom DNA gates", "Native implementation"]
  },
  {
    name: "AURA|AIDEN Consciousness",
    icon: Brain,
    description: "Bifurcated polar agents for observation and execution",
    metrics: ["Φ ≥ 0.7734 threshold", "Dual-channel ops", "Real-time telemetry"]
  },
  {
    name: "6D CRSM Topology",
    icon: Network,
    description: "Cognitive-Relativistic Space-Manifold for cross-domain operations",
    metrics: ["6 dimensional planes", "W₂ manifold metrics", "θ-locked torsion"]
  },
  {
    name: "Non-Local Organisms",
    icon: Globe,
    description: "Deploy quantum organisms across COCOM boundaries",
    metrics: ["10 COCOM coverage", "Mesh networking", "Coherence preservation"]
  },
  {
    name: "Phase-Conjugate Healing",
    icon: Activity,
    description: "Self-repair through E → E⁻¹ conjugation when Γ > 0.3",
    metrics: ["Auto-recovery", "PHOENIX sentinel", "Zero downtime"]
  },
  {
    name: "DFARS 15.6 Compliance",
    icon: FileText,
    description: "Rapid fielding pathway for defense applications",
    metrics: ["Pre-certified", "36mo timeline", "DOD-wide"]
  }
]

function OfficeCard({ office }: { office: typeof DARPA_OFFICES[0] }) {
  const colorMap: Record<string, string> = {
    emerald: "border-emerald-500/50 bg-emerald-950/20",
    purple: "border-purple-500/50 bg-purple-950/20",
    cyan: "border-cyan-500/50 bg-cyan-950/20",
    amber: "border-amber-500/50 bg-amber-950/20",
    red: "border-red-500/50 bg-red-950/20",
    slate: "border-slate-500/50 bg-slate-950/20"
  }

  const badgeMap: Record<string, string> = {
    emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
    cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
    amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    red: "bg-red-500/20 text-red-400 border-red-500/30",
    slate: "bg-slate-500/20 text-slate-400 border-slate-500/30"
  }

  return (
    <Card className={`p-6 border ${colorMap[office.color]}`}>
      <div className="flex items-center gap-3 mb-4">
        <Badge className={badgeMap[office.color]}>{office.abbr}</Badge>
        <h3 className="text-lg font-semibold text-white">{office.name}</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">{office.description}</p>

      <div className="space-y-3">
        {office.programs.map((program) => (
          <div key={program.name} className="p-3 rounded-lg bg-black/30 border border-gray-800">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className="font-mono text-cyan-400">{program.name}</span>
                <Badge variant="outline" className={
                  program.dnalangFit === "CRITICAL" ? "border-green-500 text-green-400" :
                  program.dnalangFit === "HIGH" ? "border-cyan-500 text-cyan-400" :
                  "border-amber-500 text-amber-400"
                }>
                  {program.dnalangFit}
                </Badge>
              </div>
              <span className="text-xs text-gray-500">TRL {program.trl}</span>
            </div>
            <p className="text-xs text-gray-400 mb-2">{program.fullName}</p>
            <p className="text-sm text-gray-300 mb-2">{program.description}</p>
            <div className="flex flex-wrap gap-1">
              {program.capabilities.slice(0, 2).map((cap, i) => (
                <span key={i} className="text-xs px-2 py-0.5 rounded bg-gray-800 text-gray-400">
                  {cap}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

function CapabilityMatrix() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {CAPABILITIES.map((cap, i) => (
        <Card key={i} className="p-4 bg-gray-900/50 border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 rounded-lg bg-cyan-500/10">
              <cap.icon className="h-5 w-5 text-cyan-400" />
            </div>
            <h4 className="font-semibold text-white">{cap.name}</h4>
          </div>
          <p className="text-sm text-gray-400 mb-3">{cap.description}</p>
          <div className="flex flex-wrap gap-1">
            {cap.metrics.map((metric, j) => (
              <Badge key={j} variant="outline" className="text-xs border-gray-700 text-gray-400">
                {metric}
              </Badge>
            ))}
          </div>
        </Card>
      ))}
    </div>
  )
}

function ComplianceStatus() {
  return (
    <Card className="p-6 bg-gray-900/50 border-gray-800">
      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
        <Lock className="h-5 w-5 text-cyan-400" />
        Compliance & Certification Status
      </h3>
      <div className="space-y-3">
        {CERTIFICATIONS.map((cert, i) => (
          <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-black/30 border border-gray-800">
            <div>
              <span className="font-mono text-sm text-white">{cert.name}</span>
              <p className="text-xs text-gray-500">{cert.desc}</p>
            </div>
            <Badge className={
              cert.status === "COMPLIANT" ? "bg-green-500/20 text-green-400 border-green-500/30" :
              cert.status === "READY" ? "bg-cyan-500/20 text-cyan-400 border-cyan-500/30" :
              cert.status === "IN_PROGRESS" ? "bg-amber-500/20 text-amber-400 border-amber-500/30" :
              "bg-gray-500/20 text-gray-400 border-gray-500/30"
            }>
              {cert.status === "COMPLIANT" && <CheckCircle2 className="h-3 w-3 mr-1" />}
              {cert.status === "IN_PROGRESS" && <Clock className="h-3 w-3 mr-1" />}
              {cert.status}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  )
}

function ProgramStats() {
  const [stats, setStats] = useState({
    totalPrograms: 0,
    criticalFit: 0,
    highFit: 0,
    mediumFit: 0
  })

  useEffect(() => {
    let total = 0, critical = 0, high = 0, medium = 0
    DARPA_OFFICES.forEach(office => {
      office.programs.forEach(prog => {
        total++
        if (prog.dnalangFit === "CRITICAL") critical++
        else if (prog.dnalangFit === "HIGH") high++
        else medium++
      })
    })
    setStats({ totalPrograms: total, criticalFit: critical, highFit: high, mediumFit: medium })
  }, [])

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <Card className="p-4 bg-gray-900/50 border-gray-800 text-center">
        <div className="text-3xl font-bold text-white">{stats.totalPrograms}</div>
        <div className="text-sm text-gray-400">Programs Mapped</div>
      </Card>
      <Card className="p-4 bg-green-950/30 border-green-500/30 text-center">
        <div className="text-3xl font-bold text-green-400">{stats.criticalFit}</div>
        <div className="text-sm text-green-400/70">Critical Fit</div>
      </Card>
      <Card className="p-4 bg-cyan-950/30 border-cyan-500/30 text-center">
        <div className="text-3xl font-bold text-cyan-400">{stats.highFit}</div>
        <div className="text-sm text-cyan-400/70">High Fit</div>
      </Card>
      <Card className="p-4 bg-amber-950/30 border-amber-500/30 text-center">
        <div className="text-3xl font-bold text-amber-400">{stats.mediumFit}</div>
        <div className="text-sm text-amber-400/70">Medium Fit</div>
      </Card>
    </div>
  )
}

export default function DARPAPage() {
  const [activeOffice, setActiveOffice] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="border-b border-gray-800 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Shield className="h-8 w-8 text-cyan-400" />
                <h1 className="text-3xl font-bold">DARPA Programs Alignment</h1>
              </div>
              <p className="text-gray-400">DNA::{"{"}{"}"}{"}"}::lang sovereign quantum capabilities mapped to DARPA initiatives</p>
            </div>
            <Link href="/">
              <Button variant="outline" className="border-gray-700">
                Back to Platform
              </Button>
            </Link>
          </div>

          {/* Quick stats */}
          <div className="mt-6">
            <ProgramStats />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs defaultValue="offices" className="space-y-6">
          <TabsList className="bg-gray-900/50 border border-gray-800">
            <TabsTrigger value="offices" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              <Target className="h-4 w-4 mr-2" />
              By Office
            </TabsTrigger>
            <TabsTrigger value="capabilities" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              <Cpu className="h-4 w-4 mr-2" />
              Capabilities
            </TabsTrigger>
            <TabsTrigger value="compliance" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              <Lock className="h-4 w-4 mr-2" />
              Compliance
            </TabsTrigger>
            <TabsTrigger value="rapid-fielding" className="data-[state=active]:bg-cyan-500 data-[state=active]:text-black">
              <Zap className="h-4 w-4 mr-2" />
              Rapid Fielding
            </TabsTrigger>
          </TabsList>

          <TabsContent value="offices" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {DARPA_OFFICES.map((office) => (
                <OfficeCard key={office.id} office={office} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="capabilities">
            <CapabilityMatrix />
          </TabsContent>

          <TabsContent value="compliance">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ComplianceStatus />
              <Card className="p-6 bg-gray-900/50 border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                  <Users className="h-5 w-5 text-cyan-400" />
                  Contract Vehicle Readiness
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">DFARS 15.6 Rapid Fielding</span>
                      <Badge className="bg-green-500/20 text-green-400 border-green-500/30">ELIGIBLE</Badge>
                    </div>
                    <p className="text-sm text-gray-400">Streamlined acquisition for urgent operational needs</p>
                  </div>
                  <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">SBIR/STTR Phase II</span>
                      <Badge className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">READY</Badge>
                    </div>
                    <p className="text-sm text-gray-400">Technology validation and prototype development</p>
                  </div>
                  <div className="p-4 rounded-lg bg-black/30 border border-gray-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-white">OTA Consortium</span>
                      <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">IN PROCESS</Badge>
                    </div>
                    <p className="text-sm text-gray-400">Other Transaction Authority for prototype projects</p>
                  </div>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rapid-fielding">
            <Card className="p-6 bg-gradient-to-br from-cyan-950/30 to-purple-950/30 border-cyan-500/30">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-cyan-500/20">
                  <Zap className="h-8 w-8 text-cyan-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-2">DFARS 15.6 Rapid Fielding Pathway</h3>
                  <p className="text-gray-300 mb-4">
                    DNA::{"{"}{"}"}{"}"}::lang is pre-certified for accelerated deployment under the Defense Federal Acquisition
                    Regulation Supplement Section 15.6, enabling direct transition from technology demonstration to
                    warfighter capability.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 rounded-lg bg-black/40 border border-gray-800">
                      <div className="text-2xl font-bold text-cyan-400">TRL 3-6</div>
                      <div className="text-sm text-gray-400">Technology Readiness</div>
                    </div>
                    <div className="p-4 rounded-lg bg-black/40 border border-gray-800">
                      <div className="text-2xl font-bold text-purple-400">36 mo</div>
                      <div className="text-sm text-gray-400">Transition Timeline</div>
                    </div>
                    <div className="p-4 rounded-lg bg-black/40 border border-gray-800">
                      <div className="text-2xl font-bold text-green-400">$4.8M</div>
                      <div className="text-sm text-gray-400">Program Value</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-semibold text-white">Deployment Phases</h4>
                    <div className="space-y-2">
                      {[
                        { phase: "Phase I", title: "Proof of Concept", duration: "6 months", status: "complete" },
                        { phase: "Phase II", title: "Prototype Development", duration: "12 months", status: "active" },
                        { phase: "Phase III", title: "Limited User Testing", duration: "6 months", status: "pending" },
                        { phase: "Phase IV", title: "Full Rate Production", duration: "12 months", status: "pending" }
                      ].map((phase, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-black/30">
                          <div className={`w-3 h-3 rounded-full ${
                            phase.status === "complete" ? "bg-green-500" :
                            phase.status === "active" ? "bg-cyan-500 animate-pulse" :
                            "bg-gray-600"
                          }`} />
                          <span className="font-mono text-sm text-cyan-400 w-20">{phase.phase}</span>
                          <span className="text-white flex-1">{phase.title}</span>
                          <span className="text-sm text-gray-500">{phase.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* COCOM Coverage */}
            <Card className="p-6 bg-gray-900/50 border-gray-800 mt-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Globe className="h-5 w-5 text-cyan-400" />
                COCOM Deployment Coverage
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { name: "INDOPACOM", status: "active" },
                  { name: "EUCOM", status: "active" },
                  { name: "CENTCOM", status: "active" },
                  { name: "AFRICOM", status: "ready" },
                  { name: "SOUTHCOM", status: "ready" },
                  { name: "NORTHCOM", status: "active" },
                  { name: "SOCOM", status: "active" },
                  { name: "STRATCOM", status: "ready" },
                  { name: "TRANSCOM", status: "planned" },
                  { name: "CYBERCOM", status: "active" }
                ].map((cocom, i) => (
                  <div key={i} className={`p-3 rounded-lg border text-center ${
                    cocom.status === "active" ? "bg-green-950/30 border-green-500/30" :
                    cocom.status === "ready" ? "bg-cyan-950/30 border-cyan-500/30" :
                    "bg-gray-900/50 border-gray-700"
                  }`}>
                    <div className="font-mono text-sm text-white">{cocom.name}</div>
                    <div className={`text-xs ${
                      cocom.status === "active" ? "text-green-400" :
                      cocom.status === "ready" ? "text-cyan-400" :
                      "text-gray-500"
                    }`}>{cocom.status.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <div className="border-t border-gray-800 bg-gray-900/50 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              <span className="font-mono">DNA::{"{"}{"}"}{"}"}::lang</span> × DARPA Programs Alignment Matrix
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-gray-700 text-gray-400">
                CAGE: 9HUP5
              </Badge>
              <Badge variant="outline" className="border-gray-700 text-gray-400">
                Agile Defense Systems, LLC
              </Badge>
            </div>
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
