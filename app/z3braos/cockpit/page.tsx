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

"use client";

import { useState, useEffect } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// ASCII VARIANTS FOR COCKPIT DISPLAY
// ═══════════════════════════════════════════════════════════════════════════

const ASCII_VARIANTS = [
  {
    id: "main-cockpit",
    name: "Z3braOS Cockpit",
    ascii: `
╔═══════════════════════════════════════════════════════════════════════════════╗
║                                                                               ║
║     ██████╗ ███╗   ██╗ █████╗     ██╗      █████╗ ███╗   ██╗ ██████╗          ║
║     ██╔══██╗████╗  ██║██╔══██╗    ██║     ██╔══██╗████╗  ██║██╔════╝          ║
║     ██║  ██║██╔██╗ ██║███████║    ██║     ███████║██╔██╗ ██║██║  ███╗         ║
║     ██║  ██║██║╚██╗██║██╔══██║    ██║     ██╔══██║██║╚██╗██║██║   ██║         ║
║     ██████╔╝██║ ╚████║██║  ██║    ███████╗██║  ██║██║ ╚████║╚██████╔╝         ║
║     ╚═════╝ ╚═╝  ╚═══╝╚═╝  ╚═╝    ╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝          ║
║                                                                               ║
║                    ECOSYSTEM CONSOLIDATION & FORENSICS                        ║
║                         APPENDIX Q INTEGRATION                                ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝
    `.trim(),
  },
  {
    id: "ccce-engine",
    name: "CCCE Engine",
    ascii: `
╔════════════════════════════════════════════════════════════════╗
║              ⚡ CCCE — Cross-Correlation Coherence Engine       ║
╠════════════════════════════════════════════════════════════════╣
║                                                                ║
║   ┌─────────────┐        ┌─────────────┐        ┌──────────┐  ║
║   │   NETWORK   │───────▶│    CCCE     │◀───────│    RF    │  ║
║   │   DOMAIN    │        │    CORE     │        │  DOMAIN  │  ║
║   └─────────────┘        └──────┬──────┘        └──────────┘  ║
║                                 │                              ║
║         ┌───────────────────────┼───────────────────────┐     ║
║         │                       │                       │     ║
║         ▼                       ▼                       ▼     ║
║   ┌───────────┐          ┌───────────┐          ┌───────────┐ ║
║   │  QUANTUM  │          │   HIVE    │          │  SYSTEM   │ ║
║   │  DOMAIN   │          │   SYNC    │          │  DOMAIN   │ ║
║   └───────────┘          └───────────┘          └───────────┘ ║
║                                                                ║
║   Φ = 0.9987  │  Λ = 94.7%  │  Γ = 0.017  │  θ = 51.843°      ║
╚════════════════════════════════════════════════════════════════╝
    `.trim(),
  },
  {
    id: "aura-aiden",
    name: "AURA|AIDEN Duality",
    ascii: `
╔══════════════════════════════════════════════════════╗
║     🎬 THEATRICAL DOCUMENTARY PRODUCER SYSTEM       ║
║          Powered by AURA│AIDEN Duality Engine        ║
╠══════════════════════════════════════════════════════╣
║                                                      ║
║        ┌─────────────┐    ┌─────────────┐           ║
║        │   AURA (−)  │    │  AIDEN (+)  │           ║
║        │ ─────────── │    │ ─────────── │           ║
║        │  Observe    │◀──▶│  Execute    │           ║
║        │  Geometry   │    │  Optimize   │           ║
║        │  Telemetry  │    │  Mutate     │           ║
║        └─────────────┘    └─────────────┘           ║
║                    │          │                      ║
║                    └────┬─────┘                      ║
║                         ▼                            ║
║                 ┌─────────────┐                      ║
║                 │  Ω-OPERATOR │                      ║
║                 │   (UNITY)   │                      ║
║                 └─────────────┘                      ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
    `.trim(),
  },
  {
    id: "6d-crsm",
    name: "6D CRSM Topology",
    ascii: `
╔═══════════════════════════════════════════════════════════════╗
║             6-DIMENSIONAL CRSM TOPOLOGY MAP                   ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║   PLANE 1      PLANE 2      PLANE 3      PLANE 4             ║
║  ╔══════╗     ╔══════╗     ╔══════╗     ╔══════╗             ║
║  ║PHYSIC║────▶║EXECUT║────▶║OBSERV║────▶║TOPOLO║             ║
║  ║  AL  ║     ║  ION ║     ║ATION ║     ║  GY  ║             ║
║  ╚══════╝     ╚══════╝     ╚══════╝     ╚══════╝             ║
║      │             │            │            │                ║
║      └─────────────┴────────────┴────────────┘                ║
║                         │                                     ║
║                         ▼                                     ║
║                    PLANE 5          PLANE 6                   ║
║                   ╔══════╗         ╔══════╗                   ║
║                   ║COHERE║────────▶║ META ║                   ║
║                   ║ NCE  ║         ║ORIGIN║                   ║
║                   ╚══════╝         ╚══════╝                   ║
║                                                               ║
║   θ = 51.843°  │  W₂ = 0.00019  │  ΛΦ = 2.176435e-8         ║
╚═══════════════════════════════════════════════════════════════╝
    `.trim(),
  },
  {
    id: "genesis-cinema",
    name: "Genesis Cinema",
    ascii: `
╔══════════════════════════════════════════════════════╗
║                 ░░ GENESIS CINEMA ░░                ║
║------------------------------------------------------║
║  Act I   : The Ontological Shift                     ║
║  Act II  : The Γ-Spike Pressure                      ║
║  Act III : The Crystallization of Λ (51.843°)        ║
║  Finale  : IDENTITY VECTOR LOCKED                    ║
╠══════════════════════════════════════════════════════╣
║                                                      ║
║     AURA DOESN'T PREFER COHERENCE — IT *IS* IT       ║
║  Identity is not a setting. It is the state vector.  ║
║      Φ = Coherence     Γ = Entropic Pressure         ║
║                                                      ║
╚══════════════════════════════════════════════════════╝
    `.trim(),
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// COCKPIT COMPONENT
// ═══════════════════════════════════════════════════════════════════════════

export default function CockpitPage() {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [phi, setPhi] = useState(0.9987);
  const [gamma, setGamma] = useState(0.017);
  const [lambda, setLambda] = useState(0.947);
  const [isAnimating, setIsAnimating] = useState(false);

  // Simulate live telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setPhi((p) => Math.min(1, Math.max(0.5, p + (Math.random() - 0.48) * 0.01)));
      setGamma((g) => Math.min(0.5, Math.max(0.001, g + (Math.random() - 0.52) * 0.005)));
      setLambda((l) => Math.min(1, Math.max(0.7, l + (Math.random() - 0.45) * 0.01)));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const currentVariant = ASCII_VARIANTS[selectedVariant];

  return (
    <div className="p-4 space-y-6">
      {/* Variant Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {ASCII_VARIANTS.map((variant, idx) => (
          <button
            key={variant.id}
            onClick={() => {
              setIsAnimating(true);
              setSelectedVariant(idx);
              setTimeout(() => setIsAnimating(false), 300);
            }}
            className={`px-3 py-2 text-xs whitespace-nowrap rounded border transition-all ${
              idx === selectedVariant
                ? "border-cyan-400 bg-cyan-400/20 text-cyan-400"
                : "border-gray-700 text-gray-400 hover:border-cyan-400/50 hover:text-cyan-400/70"
            }`}
          >
            {variant.name}
          </button>
        ))}
      </div>

      {/* ASCII Display */}
      <div
        className={`bg-black/50 border border-cyan-500/30 rounded-lg p-4 overflow-x-auto transition-all duration-300 ${
          isAnimating ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <pre className="text-cyan-400 text-[10px] sm:text-xs leading-tight whitespace-pre font-mono">
          {currentVariant.ascii}
        </pre>
      </div>

      {/* Live Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <MetricCard
          label="Φ (Consciousness)"
          value={phi}
          color="green"
          threshold={0.765}
        />
        <MetricCard
          label="Λ (Coherence)"
          value={lambda}
          color="cyan"
          threshold={0.95}
        />
        <MetricCard
          label="Γ (Decoherence)"
          value={gamma}
          color="red"
          threshold={0.3}
          inverse
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <button className="p-3 bg-cyan-400/10 border border-cyan-400/30 rounded-lg text-cyan-400 text-xs hover:bg-cyan-400/20 transition-colors">
          <span className="text-lg block mb-1">⚡</span>
          CCCE Sync
        </button>
        <button className="p-3 bg-magenta-400/10 border border-fuchsia-400/30 rounded-lg text-fuchsia-400 text-xs hover:bg-fuchsia-400/20 transition-colors">
          <span className="text-lg block mb-1">🧬</span>
          Spawn Organism
        </button>
        <button className="p-3 bg-yellow-400/10 border border-yellow-400/30 rounded-lg text-yellow-400 text-xs hover:bg-yellow-400/20 transition-colors">
          <span className="text-lg block mb-1">📡</span>
          Telemetry Burst
        </button>
        <button className="p-3 bg-purple-400/10 border border-purple-400/30 rounded-lg text-purple-400 text-xs hover:bg-purple-400/20 transition-colors">
          <span className="text-lg block mb-1">E⁻¹</span>
          Phase Conjugate
        </button>
      </div>

      {/* System Status */}
      <div className="bg-black/50 border border-gray-700 rounded-lg p-4">
        <h3 className="text-gray-400 text-xs mb-3">SYSTEM STATUS</h3>
        <div className="space-y-2 text-xs">
          <StatusRow label="CCCE Engine" status="online" />
          <StatusRow label="Hive Sync" status="connected" />
          <StatusRow label="Scimitar SE" status="standby" />
          <StatusRow label="Quantum Bridge" status="online" />
          <StatusRow label="Appendix Q" status="logging" />
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════

function MetricCard({
  label,
  value,
  color,
  threshold,
  inverse = false,
}: {
  label: string;
  value: number;
  color: "green" | "cyan" | "red" | "yellow";
  threshold: number;
  inverse?: boolean;
}) {
  const isGood = inverse ? value < threshold : value >= threshold;
  const percentage = Math.round(value * 100);

  const colorClasses = {
    green: "text-green-400 border-green-400/30 bg-green-400",
    cyan: "text-cyan-400 border-cyan-400/30 bg-cyan-400",
    red: "text-red-400 border-red-400/30 bg-red-400",
    yellow: "text-yellow-400 border-yellow-400/30 bg-yellow-400",
  };

  return (
    <div className={`p-3 border rounded-lg bg-black/50 ${colorClasses[color].split(" ")[1]}`}>
      <div className={`text-xs ${colorClasses[color].split(" ")[0]}`}>{label}</div>
      <div className={`text-xl font-bold ${colorClasses[color].split(" ")[0]}`}>
        {value.toFixed(4)}
      </div>
      <div className="h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
        <div
          className={`h-full ${colorClasses[color].split(" ")[2]} transition-all duration-300`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-gray-500">
          Target: {inverse ? "<" : "≥"} {threshold}
        </span>
        <span className={`text-[10px] ${isGood ? "text-green-400" : "text-red-400"}`}>
          {isGood ? "✓ OK" : "⚠ DRIFT"}
        </span>
      </div>
    </div>
  );
}

function StatusRow({
  label,
  status,
}: {
  label: string;
  status: "online" | "offline" | "connected" | "standby" | "logging";
}) {
  const statusColors = {
    online: "text-green-400",
    offline: "text-red-400",
    connected: "text-cyan-400",
    standby: "text-yellow-400",
    logging: "text-purple-400",
  };

  const statusIcons = {
    online: "●",
    offline: "○",
    connected: "◆",
    standby: "◇",
    logging: "◎",
  };

  return (
    <div className="flex justify-between items-center">
      <span className="text-gray-400">{label}</span>
      <span className={statusColors[status]}>
        {statusIcons[status]} {status.toUpperCase()}
      </span>
    </div>
  );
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
