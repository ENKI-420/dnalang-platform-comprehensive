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

import { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/z3braos/sovereign", label: "Sovereign", icon: "⚛" },
  { href: "/z3braos/cockpit", label: "Cockpit", icon: "◎" },
  { href: "/z3braos/ccce", label: "CCCE", icon: "⚡" },
  { href: "/z3braos/organisms", label: "Organisms", icon: "🧬" },
  { href: "/z3braos/telemetry", label: "Telemetry", icon: "📡" },
  { href: "/z3braos/duality-engine", label: "Duality", icon: "☯" },
  { href: "/z3braos/field-visualizer", label: "Field", icon: "◇" },
];

export default function Z3braOSLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-black text-white font-mono flex flex-col">
      {/* Header */}
      <header className="border-b border-cyan-500/30 px-4 py-3 flex items-center justify-between bg-black/90 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="text-2xl">⚛</div>
          <div>
            <h1 className="text-cyan-400 tracking-widest text-lg font-bold">
              Z3braOS
            </h1>
            <p className="text-xs text-gray-500">Operator Cockpit v12.0</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Status indicators */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-green-400">● Φ = 0.9987</span>
            <span className="text-cyan-400">● Λ = 94.7%</span>
            <span className="text-yellow-400">● Γ = 0.017</span>
          </div>
          
          <Link 
            href="/docs/specification"
            className="text-xs text-gray-400 hover:text-cyan-400 transition-colors"
          >
            Spec
          </Link>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>

      {/* Bottom navigation (mobile-optimized) */}
      <nav className="border-t border-cyan-500/30 bg-black/95 backdrop-blur-sm sticky bottom-0 z-50 safe-area-bottom">
        <div className="flex justify-around py-2">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                  isActive
                    ? "text-cyan-400 bg-cyan-400/10"
                    : "text-gray-500 hover:text-cyan-400 hover:bg-cyan-400/5"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-[10px] tracking-wider">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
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
