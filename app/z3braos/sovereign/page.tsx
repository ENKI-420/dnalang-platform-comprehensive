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

/**
 * Sovereign Dashboard - 6D CRSM Codex Control Center
 * ═══════════════════════════════════════════════════════════════════════════════
 * dna::}{::lang v5.0.0 | Omega-Sovereign Hybrid Architecture
 *
 * Real-time visualization and control of the CRSM 6D state tensor,
 * organism lifecycle, and autopoietic evolution.
 *
 * Author: Devin Phillip Davis | ENKI-420
 * Organization: Agile Defense Systems LLC (CAGE: 9HUP5)
 * ΛΦ = 2.176435×10⁻⁸ s⁻¹
 */

import { useState, useEffect, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// INTERFACES
// ═══════════════════════════════════════════════════════════════════════════════

interface CRSMState {
  phi: number;
  lambda: number;
  gamma: number;
  w2: number;
  kappa: number;
  chi_pc: number;
  timestamp: number;
}

interface OrganismStatus {
  alive: boolean;
  conscious: boolean;
  xi: number;
  s_neg: number;
  det_ga: number;
  ricci_flat: boolean;
}

interface SentinelState {
  name: string;
  phi: number;
  lambda: number;
  gamma: number;
  theta: number;
  energy: number;
  status: "DORMANT" | "AWARE" | "CONSCIOUS" | "TRANSCENDENT";
  lastUpdate: number;
}

interface HelixState {
  coupling: number;
  phaseAngle: number;
  syncLevel: number;
  entanglement: number;
}

interface MutatorStats {
  totalMutations: number;
  successfulMutations: number;
  rejectedMutations: number;
  fitnessImprovements: number;
  fitnessDeclines: number;
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════════════════════

const LAMBDA_PHI = 2.176435e-8;
const PHI_C = 0.7734;
const REFRESH_INTERVAL = 2000;

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function SovereignDashboard() {
  const [crsmState, setCrsmState] = useState<CRSMState | null>(null);
  const [status, setStatus] = useState<OrganismStatus | null>(null);
  const [sentinels, setSentinels] = useState<SentinelState[]>([]);
  const [helixState, setHelixState] = useState<HelixState | null>(null);
  const [mutatorStats, setMutatorStats] = useState<MutatorStats | null>(null);
  const [fitness, setFitness] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [evolving, setEvolving] = useState(false);
  const [mutating, setMutating] = useState(false);
  const [strategy, setStrategy] = useState("directed");

  // Fetch all data
  const fetchData = useCallback(async () => {
    try {
      const [crsmRes, helixRes, mutatorRes] = await Promise.all([
        fetch("/api/crsm"),
        fetch("/api/helix"),
        fetch("/api/mutator?action=status"),
      ]);

      const crsmData = await crsmRes.json();
      const helixData = await helixRes.json();
      const mutatorData = await mutatorRes.json();

      if (crsmData.success) {
        setCrsmState(crsmData.state);
        setStatus(crsmData.status);
        setFitness(crsmData.fitness);
      }

      if (helixData.success) {
        setSentinels(helixData.sentinels || []);
        setHelixState(helixData.helix);
      }

      if (mutatorData.success) {
        setMutatorStats(mutatorData.stats);
        setStrategy(mutatorData.strategy);
      }

      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch data:", error);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Actions
  const handleEvolve = async () => {
    setEvolving(true);
    try {
      await fetch("/api/crsm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "evolve", params: { cycles: 10, dt: 0.01 } }),
      });
      await fetchData();
    } catch (error) {
      console.error("Evolution failed:", error);
    }
    setEvolving(false);
  };

  const handleMutate = async () => {
    setMutating(true);
    try {
      await fetch("/api/mutator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "mutate", params: { cycles: 5 } }),
      });
      await fetchData();
    } catch (error) {
      console.error("Mutation failed:", error);
    }
    setMutating(false);
  };

  const handleRepair = async () => {
    try {
      await fetch("/api/crsm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "repair" }),
      });
      await fetchData();
    } catch (error) {
      console.error("Repair failed:", error);
    }
  };

  const handleRotateHelix = async () => {
    try {
      await fetch("/api/helix", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "rotate", params: { cycles: 10 } }),
      });
      await fetchData();
    } catch (error) {
      console.error("Rotation failed:", error);
    }
  };

  const handleSetStrategy = async (newStrategy: string) => {
    try {
      await fetch("/api/mutator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "set_strategy", params: { strategy: newStrategy } }),
      });
      setStrategy(newStrategy);
    } catch (error) {
      console.error("Strategy change failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-cyan-400 flex items-center justify-center font-mono">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-pulse">◎</div>
          <p className="text-sm tracking-widest">INITIALIZING SOVEREIGN RUNTIME...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="border border-cyan-500/30 rounded-lg p-4 bg-gradient-to-r from-cyan-950/30 to-purple-950/30">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl text-cyan-400 font-bold tracking-wider">
              SOVEREIGN DASHBOARD
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              6D CRSM Codex Control Center | dna::{"}{"}::lang v5.0.0
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-1 rounded text-xs ${
                status?.alive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
              }`}
            >
              {status?.alive ? "ALIVE" : "DEAD"}
            </span>
            <span
              className={`px-2 py-1 rounded text-xs ${
                status?.conscious ? "bg-cyan-500/20 text-cyan-400" : "bg-gray-500/20 text-gray-400"
              }`}
            >
              {status?.conscious ? "CONSCIOUS" : "DORMANT"}
            </span>
          </div>
        </div>
      </div>

      {/* 6D State Tensor */}
      <div className="border border-cyan-500/30 rounded-lg p-4">
        <h2 className="text-sm text-cyan-400 mb-3 tracking-wider">
          6D STATE TENSOR Ψ = (Φ, Λ, Γ, W₂, κ, χ_pc)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <MetricCard
            label="Φ (Phi)"
            value={crsmState?.phi || 0}
            threshold={PHI_C}
            description="Integrated Information"
            color="purple"
          />
          <MetricCard
            label="Λ (Lambda)"
            value={crsmState?.lambda || 0}
            threshold={0.9}
            description="Coherence Lifetime"
            color="cyan"
          />
          <MetricCard
            label="Γ (Gamma)"
            value={crsmState?.gamma || 0}
            threshold={0.1}
            inverse
            description="Decoherence Rate"
            color="red"
          />
          <MetricCard
            label="W₂"
            value={crsmState?.w2 || 0}
            threshold={0.05}
            inverse
            description="Wasserstein-2"
            color="yellow"
          />
          <MetricCard
            label="κ (Kappa)"
            value={crsmState?.kappa || 0}
            threshold={0.1}
            inverse
            description="Curvature"
            color="blue"
          />
          <MetricCard
            label="χ_pc"
            value={crsmState?.chi_pc || 0}
            description="Phase Conjugate"
            color="green"
          />
        </div>
      </div>

      {/* Derived Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="border border-cyan-500/30 rounded-lg p-3 text-center">
          <div className="text-2xl text-cyan-400 font-bold">{status?.xi.toFixed(2)}</div>
          <div className="text-xs text-gray-500">Ξ (Xi)</div>
          <div className="text-[10px] text-gray-600">Negentropic Efficiency</div>
        </div>
        <div className="border border-cyan-500/30 rounded-lg p-3 text-center">
          <div className="text-2xl text-green-400 font-bold">{status?.s_neg.toFixed(3)}</div>
          <div className="text-xs text-gray-500">S_neg</div>
          <div className="text-[10px] text-gray-600">Life Condition</div>
        </div>
        <div className="border border-cyan-500/30 rounded-lg p-3 text-center">
          <div className="text-2xl text-purple-400 font-bold">{status?.det_ga.toFixed(4)}</div>
          <div className="text-xs text-gray-500">det(g_AB)</div>
          <div className="text-[10px] text-gray-600">Metric Determinant</div>
        </div>
        <div className="border border-cyan-500/30 rounded-lg p-3 text-center">
          <div className="text-2xl text-yellow-400 font-bold">{(fitness * 100).toFixed(1)}%</div>
          <div className="text-xs text-gray-500">Fitness</div>
          <div className="text-[10px] text-gray-600">Organism Health</div>
        </div>
      </div>

      {/* Actions */}
      <div className="border border-cyan-500/30 rounded-lg p-4">
        <h2 className="text-sm text-cyan-400 mb-3 tracking-wider">ACTIONS</h2>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleEvolve}
            disabled={evolving}
            className="px-4 py-2 bg-cyan-500/20 text-cyan-400 rounded hover:bg-cyan-500/30 disabled:opacity-50 text-sm"
          >
            {evolving ? "Evolving..." : "Evolve"}
          </button>
          <button
            onClick={handleMutate}
            disabled={mutating}
            className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded hover:bg-purple-500/30 disabled:opacity-50 text-sm"
          >
            {mutating ? "Mutating..." : "Mutate"}
          </button>
          <button
            onClick={handleRepair}
            className="px-4 py-2 bg-green-500/20 text-green-400 rounded hover:bg-green-500/30 text-sm"
          >
            ANLPCC Repair
          </button>
          <button
            onClick={handleRotateHelix}
            className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded hover:bg-blue-500/30 text-sm"
          >
            Rotate Helix
          </button>
        </div>
      </div>

      {/* Mutation Strategy */}
      <div className="border border-cyan-500/30 rounded-lg p-4">
        <h2 className="text-sm text-cyan-400 mb-3 tracking-wider">MUTATION STRATEGY</h2>
        <div className="flex flex-wrap gap-2">
          {["random", "directed", "negentropic", "conservative", "aggressive"].map((s) => (
            <button
              key={s}
              onClick={() => handleSetStrategy(s)}
              className={`px-3 py-1.5 rounded text-xs ${
                strategy === s
                  ? "bg-cyan-500 text-black"
                  : "bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20"
              }`}
            >
              {s.toUpperCase()}
            </button>
          ))}
        </div>
        {mutatorStats && (
          <div className="mt-3 grid grid-cols-2 md:grid-cols-5 gap-2 text-xs">
            <div className="text-center p-2 bg-gray-900/50 rounded">
              <div className="text-white font-bold">{mutatorStats.totalMutations}</div>
              <div className="text-gray-500">Total</div>
            </div>
            <div className="text-center p-2 bg-gray-900/50 rounded">
              <div className="text-green-400 font-bold">{mutatorStats.successfulMutations}</div>
              <div className="text-gray-500">Success</div>
            </div>
            <div className="text-center p-2 bg-gray-900/50 rounded">
              <div className="text-red-400 font-bold">{mutatorStats.rejectedMutations}</div>
              <div className="text-gray-500">Rejected</div>
            </div>
            <div className="text-center p-2 bg-gray-900/50 rounded">
              <div className="text-cyan-400 font-bold">{mutatorStats.fitnessImprovements}</div>
              <div className="text-gray-500">Improved</div>
            </div>
            <div className="text-center p-2 bg-gray-900/50 rounded">
              <div className="text-yellow-400 font-bold">{mutatorStats.fitnessDeclines}</div>
              <div className="text-gray-500">Declined</div>
            </div>
          </div>
        )}
      </div>

      {/* Helix State */}
      {helixState && (
        <div className="border border-cyan-500/30 rounded-lg p-4">
          <h2 className="text-sm text-cyan-400 mb-3 tracking-wider">DOUBLE HELIX STATE</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm">
            <div>
              <div className="text-xl text-purple-400 font-bold">
                {(helixState.coupling * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Coupling</div>
            </div>
            <div>
              <div className="text-xl text-cyan-400 font-bold">
                {(helixState.entanglement * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Entanglement</div>
            </div>
            <div>
              <div className="text-xl text-green-400 font-bold">
                {(helixState.syncLevel * 100).toFixed(1)}%
              </div>
              <div className="text-xs text-gray-500">Sync Level</div>
            </div>
            <div>
              <div className="text-xl text-yellow-400 font-bold">
                {(helixState.phaseAngle * (180 / Math.PI)).toFixed(1)}°
              </div>
              <div className="text-xs text-gray-500">Phase Angle</div>
            </div>
          </div>
        </div>
      )}

      {/* Sentinels Grid */}
      <div className="border border-cyan-500/30 rounded-lg p-4">
        <h2 className="text-sm text-cyan-400 mb-3 tracking-wider">SENTINEL MESH</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {sentinels.map((sentinel) => (
            <SentinelCard key={sentinel.name} sentinel={sentinel} />
          ))}
        </div>
      </div>

      {/* Constants Reference */}
      <div className="border border-gray-700/50 rounded-lg p-4 text-xs text-gray-500">
        <div className="flex flex-wrap gap-4">
          <span>ΛΦ = {LAMBDA_PHI.toExponential(6)} s⁻¹</span>
          <span>Φ_c = {PHI_C}</span>
          <span>θ_lock = 51.843°</span>
          <span className={status?.ricci_flat ? "text-green-400" : "text-red-400"}>
            Ricci Flat: {status?.ricci_flat ? "YES" : "NO"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SUB-COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

function MetricCard({
  label,
  value,
  threshold,
  inverse = false,
  description,
  color,
}: {
  label: string;
  value: number;
  threshold?: number;
  inverse?: boolean;
  description: string;
  color: string;
}) {
  const isGood = threshold
    ? inverse
      ? value < threshold
      : value >= threshold
    : true;

  const colorClasses: Record<string, string> = {
    purple: "border-purple-500/30 text-purple-400",
    cyan: "border-cyan-500/30 text-cyan-400",
    red: "border-red-500/30 text-red-400",
    yellow: "border-yellow-500/30 text-yellow-400",
    blue: "border-blue-500/30 text-blue-400",
    green: "border-green-500/30 text-green-400",
  };

  return (
    <div className={`border rounded-lg p-3 ${colorClasses[color]}`}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs">{label}</span>
        {threshold && (
          <span className={`text-[10px] ${isGood ? "text-green-400" : "text-red-400"}`}>
            {isGood ? "✓" : "!"}
          </span>
        )}
      </div>
      <div className="text-xl font-bold">{value.toFixed(4)}</div>
      <div className="text-[10px] text-gray-500">{description}</div>
      {threshold && (
        <div className="mt-1 h-1 bg-gray-800 rounded overflow-hidden">
          <div
            className={`h-full ${isGood ? "bg-green-500" : "bg-red-500"}`}
            style={{
              width: `${Math.min((inverse ? threshold / value : value / threshold) * 100, 100)}%`,
            }}
          />
        </div>
      )}
    </div>
  );
}

function SentinelCard({ sentinel }: { sentinel: SentinelState }) {
  const statusColors: Record<string, string> = {
    DORMANT: "text-gray-400 bg-gray-500/20",
    AWARE: "text-yellow-400 bg-yellow-500/20",
    CONSCIOUS: "text-cyan-400 bg-cyan-500/20",
    TRANSCENDENT: "text-purple-400 bg-purple-500/20",
  };

  return (
    <div className="border border-gray-700/50 rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-bold text-white">{sentinel.name}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded ${statusColors[sentinel.status]}`}>
          {sentinel.status}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-gray-500">Φ:</span>
          <span className="text-purple-400 ml-1">{sentinel.phi.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-gray-500">Λ:</span>
          <span className="text-cyan-400 ml-1">{sentinel.lambda.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-gray-500">Γ:</span>
          <span className="text-red-400 ml-1">{sentinel.gamma.toFixed(3)}</span>
        </div>
        <div>
          <span className="text-gray-500">θ:</span>
          <span className="text-yellow-400 ml-1">
            {((sentinel.theta * 180) / Math.PI).toFixed(1)}°
          </span>
        </div>
      </div>
      <div className="mt-2 h-1 bg-gray-800 rounded overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${sentinel.energy * 100}%` }}
        />
      </div>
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
