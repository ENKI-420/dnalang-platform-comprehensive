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

import { useState, useCallback } from "react"
import { DNALangVisualizer } from "@/components/dna-helix-background"
import { BackgroundControls } from "@/components/background-controls"

export function EnhancedDNABackground() {
  const [config, setConfig] = useState({
    animationSpeed: 1,
    particleCount: 2000,
    rotationSpeed: 0.2,
    animationEnabled: true,
    particlesEnabled: true,
    helixEnabled: true,
  })

  const handleAnimationSpeedChange = useCallback((speed: number) => {
    setConfig((prev) => ({ ...prev, animationSpeed: speed }))
  }, [])

  const handleParticleCountChange = useCallback((count: number) => {
    setConfig((prev) => ({ ...prev, particleCount: count }))
  }, [])

  const handleToggleAnimation = useCallback((enabled: boolean) => {
    setConfig((prev) => ({ ...prev, animationEnabled: enabled }))
  }, [])

  const handleToggleParticles = useCallback((enabled: boolean) => {
    setConfig((prev) => ({ ...prev, particlesEnabled: enabled }))
  }, [])

  const handleToggleHelix = useCallback((enabled: boolean) => {
    setConfig((prev) => ({ ...prev, helixEnabled: enabled }))
  }, [])

  const handleRotationSpeedChange = useCallback((speed: number) => {
    setConfig((prev) => ({ ...prev, rotationSpeed: speed }))
  }, [])

  const handleReset = useCallback(() => {
    setConfig({
      animationSpeed: 1,
      particleCount: 2000,
      rotationSpeed: 0.2,
      animationEnabled: true,
      particlesEnabled: true,
      helixEnabled: true,
    })
  }, [])

  return (
    <>
      <DNALangVisualizer />
      <BackgroundControls
        onAnimationSpeedChange={handleAnimationSpeedChange}
        onParticleCountChange={handleParticleCountChange}
        onToggleAnimation={handleToggleAnimation}
        onToggleParticles={handleToggleParticles}
        onToggleHelix={handleToggleHelix}
        onRotationSpeedChange={handleRotationSpeedChange}
        onReset={handleReset}
      />
    </>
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
