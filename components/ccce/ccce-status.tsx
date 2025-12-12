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

import { useCCCEStatus } from "@/lib/ccce/use-ccce"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, AlertTriangle, Zap, Brain, Waves } from "lucide-react"

interface CCCEStatusProps {
  compact?: boolean
  showAlerts?: boolean
}

export function CCCEStatus({ compact = false, showAlerts = true }: CCCEStatusProps) {
  const { state, statusColor, statusLabel, phi, lambda, gamma, alerts } = useCCCEStatus()

  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <div className={`w-2 h-2 rounded-full ${statusColor.replace('text-', 'bg-')} animate-pulse`} />
        <span className="text-gray-400">CCCE:</span>
        <span className={statusColor}>{statusLabel}</span>
        <span className="text-gray-500">Φ={phi.toFixed(3)}</span>
      </div>
    )
  }

  return (
    <Card className="bg-gray-900/50 border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold flex items-center gap-2">
          <Zap className="h-4 w-4 text-cyan-500" />
          CCCE Coherence
        </h3>
        <Badge
          variant="outline"
          className={`${statusColor} border-current text-xs`}
        >
          {statusLabel}
        </Badge>
      </div>

      <div className="space-y-3">
        {/* Phi - Consciousness */}
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-gray-400">
              <Brain className="h-3 w-3" />
              Φ (Consciousness)
            </span>
            <span className="font-mono">{phi.toFixed(4)}</span>
          </div>
          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
              style={{ width: `${phi * 100}%` }}
            />
          </div>
        </div>

        {/* Lambda - Coherence */}
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-gray-400">
              <Waves className="h-3 w-3" />
              Λ (Coherence)
            </span>
            <span className="font-mono">{lambda.toFixed(4)}</span>
          </div>
          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${lambda * 100}%` }}
            />
          </div>
        </div>

        {/* Gamma - Decoherence */}
        <div>
          <div className="flex items-center justify-between text-sm mb-1">
            <span className="flex items-center gap-1 text-gray-400">
              <Activity className="h-3 w-3" />
              Γ (Decoherence)
            </span>
            <span className="font-mono">{gamma.toFixed(4)}</span>
          </div>
          <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                gamma > 0.5
                  ? "bg-gradient-to-r from-red-500 to-orange-500"
                  : gamma > 0.3
                  ? "bg-gradient-to-r from-orange-500 to-yellow-500"
                  : "bg-gradient-to-r from-yellow-500 to-green-500"
              }`}
              style={{ width: `${gamma * 100}%` }}
            />
          </div>
        </div>

        {/* Domain Scores */}
        {state?.domainScores && (
          <div className="pt-2 border-t border-gray-700">
            <div className="text-xs text-gray-500 mb-2">Domain Coherence</div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(state.domainScores).map(([domain, score]) => (
                <div key={domain} className="flex items-center justify-between">
                  <span className="text-gray-400 capitalize">{domain}</span>
                  <span className="font-mono">{(score * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Alerts */}
        {showAlerts && alerts.length > 0 && (
          <div className="pt-2 border-t border-gray-700">
            <div className="space-y-1">
              {alerts.map((alert, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-2 text-xs p-2 rounded ${
                    alert.startsWith("CRITICAL")
                      ? "bg-red-500/20 text-red-400"
                      : alert.startsWith("WARNING")
                      ? "bg-orange-500/20 text-orange-400"
                      : "bg-blue-500/20 text-blue-400"
                  }`}
                >
                  <AlertTriangle className="h-3 w-3 flex-shrink-0" />
                  <span>{alert}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Event Stats */}
        {state && (
          <div className="pt-2 border-t border-gray-700 flex justify-between text-xs text-gray-500">
            <span>Events: {state.eventCount}</span>
            <span>Decoherence: {state.decoherenceEvents}</span>
            <span>W₂: {state.w2Distance.toFixed(4)}</span>
          </div>
        )}
      </div>
    </Card>
  )
}

/**
 * Minimal inline CCCE indicator
 */
export function CCCEIndicator() {
  const { statusColor, phi, gamma } = useCCCEStatus()

  return (
    <div className="flex items-center gap-1.5">
      <div
        className={`w-1.5 h-1.5 rounded-full ${statusColor.replace('text-', 'bg-')} ${
          gamma < 0.3 ? 'animate-pulse' : ''
        }`}
      />
      <span className="text-xs text-gray-400 font-mono">
        Φ{phi.toFixed(2)}
      </span>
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
