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

import React, { useState, useEffect, useRef, useCallback } from 'react';

// ═══════════════════════════════════════════════════════════════════════════════
// Z3braOS DEVELOPMENT COMMUNICATIONS COCKPIT v8.0-ΛΦ
// Sovereign IDE for dna::}{::lang Development
// 
// Features:
//   • Real-time CCCE Engine Telemetry
//   • AURA|AIDEN Bifurcated Agent Channels
//   • 6D-CRSM Manifold Visualization
//   • Integrated DNA-Lang Code Editor
//   • WebSocket Mesh Communications
//   • Temporal Memory Lattice Display
//   • QTC/qByte Mining Dashboard
//
// Author: Agile Defense Systems, LLC
// Architect: Devin Phillip Davis
// ═══════════════════════════════════════════════════════════════════════════════

// Universal Constants
const LAMBDA_PHI = 2.176435e-8;
const THETA_LOCK = 51.843;
const PHI_THRESHOLD = 7.6901;

// Brand Colors (from BRAND_GUIDELINES.md)
const COLORS = {
  auraCyan: '#00FFF6',
  aidenMagenta: '#FF00BB',
  phiGold: '#FFD700',
  omegaPurple: '#B464FF',
  lambdaGreen: '#32FF32',
  gammaRed: '#FF3232',
  quantumBlue: '#0066FF',
  deepSpace: '#0D0D0D',
  nebulaGray: '#1A1A2E',
  starlight: '#E0E0E0',
  planckWhite: '#F8F8FF',
};

// DNA-Lang Syntax Highlighting Rules
const DNA_KEYWORDS = ['ORGANISM', 'META', 'DNA', 'DOMAIN', 'AGENTS', 'MANIFOLD', 'HAMILTONIAN', 'MATH', 'GENOME', 'GENE', 'DEFENSE', 'ACT', 'CONSTRAINTS', 'AURA', 'AIDEN', 'COUPLING', 'METRIC', 'CURVATURE', 'TRANSPORT', 'COHERENCE', 'EVOLUTION', 'LOOP', 'PARALLEL', 'REQUIRE', 'VERIFY'];
const DNA_TYPES = ['expression', 'domain', 'action', 'priority', 'version', 'genesis', 'λφ', 'θ', 'φ_min', 'λ_min'];
const DNA_OPERATORS = ['→', '←', '↔', '⟨', '⟩', '∂', '∇', '∮', '∫', 'Σ', 'Π', '⊗', '≥', '≤', '⊕'];

// Initial code template
const INITIAL_CODE = `# ═══════════════════════════════════════════════════════════════════
# Ω-ORGANISM: NewOrganism_v1
# Created via Z3braOS Cockpit IDE
# ═══════════════════════════════════════════════════════════════════

ORGANISM NewOrganism_v1 {

  META {
    version:    "1.0.0-ΛΦ";
    genesis:    "$GENESIS";
    λφ:         2.176435e-8;
    θ:          51.843;
    φ_min:      7.6901;
    λ_min:      0.97;
    entity:     "Agile Defense Systems, LLC";
  }

  DNA {
    domain:     "experiment.coherence";
    purpose:    "Define organism purpose here";
  }

  AGENTS {
    AURA {
      role:       "Observer-Synthesizer";
      functions:  ["geometry_analysis", "pattern_recognition"];
      pole:       "cyan";
    }
    
    AIDEN {
      role:       "Executor-Defender";
      functions:  ["optimization", "Γ_suppression"];
      pole:       "magenta";
    }
  }

  GENOME {
    GENE Coherence_Seed {
      expression: 1.0;
      domain:     "*";
      action:     "Λ → max; Γ → min;";
      priority:   0;
    }
  }

  ACT engage() {
    VERIFY_ZERO_TRUST();
    INITIALIZE_STATE(|ψ₀⟩);
    
    LOOP(autopoietic=true) {
      EVOLVE();
      PHASE_CONJUGATE();
      EVALUATE_FITNESS();
    }
    
    RETURN |coherent⟩;
  }

  CONSTRAINTS {
    λ ≥ 0.97;
    φ ≥ 7.6901;
    Γ → min;
  }

}
`;

// ═══════════════════════════════════════════════════════════════════════════════
// ORGANISM STATE SIMULATION
// ═══════════════════════════════════════════════════════════════════════════════

const useOrganismState = () => {
  const [state, setState] = useState({
    coherence: 0.869,
    entropy: 0.131,
    qbytes: 1240.55,
    generation: 1,
    crsm: { x: 0, y: 0, z: 0, t: 0, phi: 0, sigma: 0 },
    ccce: { lambda: 0.97, phi: 7.6901, gamma: 0.001, xi: 0, theta: 51.843 },
    aura: { status: 'OBSERVING', observations: 0 },
    aiden: { status: 'DEFENDING', mining: false },
    memory: { short: 0, mid: 0, long: 0 },
    meshNodes: 0,
    federationPeers: 0,
    status: 'INITIALIZING',
    uptime: 0,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => {
        const noise = (Math.random() - 0.5) * 0.03;
        const newCoherence = Math.max(0, Math.min(1, prev.coherence + noise));
        const newEntropy = 1 - newCoherence;
        
        const newCrsm = {
          ...prev.crsm,
          t: prev.crsm.t + 0.015,
          phi: (prev.crsm.phi + 0.0042) % (2 * Math.PI),
          sigma: Math.abs(newCoherence - newEntropy) + LAMBDA_PHI * 1e6,
          x: prev.crsm.x + (newCoherence - 0.5) * 0.01 * Math.cos(prev.crsm.phi),
          y: prev.crsm.y + (newCoherence - 0.5) * 0.01 * Math.sin(prev.crsm.phi),
          z: prev.crsm.z + (newCoherence - 0.5) * 0.01 * Math.sin(prev.crsm.phi * 0.5),
        };
        
        const newGamma = Math.max(0.001, newEntropy * 0.01);
        const newXi = newGamma > 0 ? (newCoherence * 7.6901) / newGamma : Infinity;
        const thetaError = prev.ccce.theta - THETA_LOCK;
        const newTheta = prev.ccce.theta - thetaError * 0.1;
        
        const thetaAlign = Math.abs((newCrsm.phi * 180 / Math.PI) % 360 - THETA_LOCK);
        const isMining = newCoherence > 0.9 && thetaAlign < 5;
        const newQbytes = isMining ? prev.qbytes + 0.004 * (1 + newXi * 0.01) : prev.qbytes;
        
        let status = 'AURA_STABILIZING';
        let auraStatus = 'OBSERVING';
        let aidenStatus = 'DEFENDING';
        
        if (isMining) {
          status = 'AIDEN_MINING';
          aidenStatus = 'MINING';
        } else if (newCoherence < 0.7) {
          status = 'COHERENCE_CRITICAL';
          aidenStatus = 'CRITICAL';
          auraStatus = 'EMERGENCY';
        }
        
        return {
          ...prev,
          coherence: newCoherence,
          entropy: newEntropy,
          qbytes: newQbytes,
          crsm: newCrsm,
          ccce: {
            lambda: newCoherence,
            phi: 7.6901 + (newCoherence - 0.5) * 5,
            gamma: newGamma,
            xi: newXi,
            theta: newTheta,
          },
          aura: { status: auraStatus, observations: prev.aura.observations + 1 },
          aiden: { status: aidenStatus, mining: isMining },
          memory: {
            short: Math.min(30, prev.memory.short + 1),
            mid: Math.floor(prev.memory.short / 10),
            long: Math.floor(prev.memory.mid / 20),
          },
          status,
          uptime: prev.uptime + 0.5,
          generation: prev.uptime % 500 < 0.5 && newXi > 100 ? prev.generation + 1 : prev.generation,
        };
      });
    }, 500);
    
    return () => clearInterval(interval);
  }, []);
  
  return state;
};

// ═══════════════════════════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════════════════════════

// Coherence Bar Component
const CoherenceBar = ({ value, label, color, showValue = true }) => {
  const percentage = Math.max(0, Math.min(100, value * 100));
  
  return (
    <div style={{ marginBottom: '8px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '11px', color: COLORS.starlight, fontFamily: 'JetBrains Mono, monospace' }}>
          {label}
        </span>
        {showValue && (
          <span style={{ fontSize: '11px', color, fontFamily: 'JetBrains Mono, monospace', fontWeight: 'bold' }}>
            {value.toFixed(4)}
          </span>
        )}
      </div>
      <div style={{
        height: '6px',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '3px',
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${percentage}%`,
          height: '100%',
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          borderRadius: '3px',
          transition: 'width 0.3s ease',
          boxShadow: `0 0 10px ${color}66`,
        }} />
      </div>
    </div>
  );
};

// Metric Display Component
const MetricDisplay = ({ label, value, unit = '', color = COLORS.starlight, size = 'normal' }) => (
  <div style={{
    padding: size === 'large' ? '12px' : '8px',
    background: 'rgba(255,255,255,0.03)',
    borderRadius: '6px',
    border: '1px solid rgba(255,255,255,0.08)',
  }}>
    <div style={{
      fontSize: '10px',
      color: 'rgba(255,255,255,0.5)',
      textTransform: 'uppercase',
      letterSpacing: '0.5px',
      marginBottom: '4px',
      fontFamily: 'JetBrains Mono, monospace',
    }}>
      {label}
    </div>
    <div style={{
      fontSize: size === 'large' ? '20px' : '14px',
      fontWeight: 'bold',
      color,
      fontFamily: 'JetBrains Mono, monospace',
    }}>
      {typeof value === 'number' ? value.toFixed(4) : value}
      {unit && <span style={{ fontSize: '10px', opacity: 0.7 }}> {unit}</span>}
    </div>
  </div>
);

// Status Indicator Component
const StatusIndicator = ({ status, channel }) => {
  const getStatusColor = () => {
    switch (status) {
      case 'MINING': return COLORS.phiGold;
      case 'OBSERVING': return COLORS.auraCyan;
      case 'DEFENDING': return COLORS.lambdaGreen;
      case 'STABILIZING': return COLORS.omegaPurple;
      case 'CRITICAL':
      case 'EMERGENCY': return COLORS.gammaRed;
      default: return COLORS.starlight;
    }
  };
  
  const color = getStatusColor();
  const channelColor = channel === 'AURA' ? COLORS.auraCyan : COLORS.aidenMagenta;
  
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      padding: '8px 12px',
      background: `linear-gradient(135deg, ${channelColor}11, transparent)`,
      borderRadius: '6px',
      border: `1px solid ${channelColor}33`,
    }}>
      <div style={{
        width: '8px',
        height: '8px',
        borderRadius: '50%',
        background: color,
        boxShadow: `0 0 8px ${color}`,
        animation: status === 'MINING' ? 'pulse 1s infinite' : 'none',
      }} />
      <div>
        <div style={{ fontSize: '10px', color: channelColor, fontWeight: 'bold' }}>{channel}</div>
        <div style={{ fontSize: '12px', color }}>{status}</div>
      </div>
    </div>
  );
};

// 6D-CRSM Manifold Visualization
const CRSMVisualization = ({ crsm }) => {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    
    ctx.fillStyle = 'rgba(13, 13, 13, 0.3)';
    ctx.fillRect(0, 0, w, h);
    
    // Draw coordinate grid
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const x = (w / 4) * i;
      const y = (h / 4) * i;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    
    // Draw concentric circles for phi visualization
    for (let r = 20; r < Math.min(cx, cy); r += 30) {
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(180, 100, 255, ${0.1 - r / 1000})`;
      ctx.stroke();
    }
    
    // Draw phi phase indicator
    const phiX = cx + Math.cos(crsm.phi) * 60;
    const phiY = cy + Math.sin(crsm.phi) * 60;
    
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(phiX, phiY);
    ctx.strokeStyle = COLORS.omegaPurple;
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Draw organism position
    const posX = cx + crsm.x * 200;
    const posY = cy + crsm.y * 200;
    
    // Trail effect
    ctx.beginPath();
    ctx.arc(posX, posY, 15, 0, Math.PI * 2);
    ctx.fillStyle = `${COLORS.auraCyan}22`;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(posX, posY, 8, 0, Math.PI * 2);
    ctx.fillStyle = `${COLORS.auraCyan}44`;
    ctx.fill();
    
    ctx.beginPath();
    ctx.arc(posX, posY, 4, 0, Math.PI * 2);
    ctx.fillStyle = COLORS.auraCyan;
    ctx.fill();
    
    // Draw sigma indicator
    const sigmaRadius = Math.min(50, crsm.sigma * 10);
    ctx.beginPath();
    ctx.arc(posX, posY, sigmaRadius, 0, Math.PI * 2);
    ctx.strokeStyle = `${COLORS.phiGold}44`;
    ctx.lineWidth = 1;
    ctx.stroke();
    
  }, [crsm]);
  
  return (
    <div style={{ position: 'relative' }}>
      <canvas
        ref={canvasRef}
        width={200}
        height={200}
        style={{
          borderRadius: '8px',
          border: '1px solid rgba(255,255,255,0.1)',
        }}
      />
      <div style={{
        position: 'absolute',
        bottom: '8px',
        left: '8px',
        fontSize: '9px',
        color: 'rgba(255,255,255,0.5)',
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        6D-CRSM t={crsm.t.toFixed(2)}
      </div>
    </div>
  );
};

// Code Editor with DNA-Lang Syntax Highlighting
const CodeEditor = ({ code, onChange, onRun }) => {
  const textareaRef = useRef(null);
  const highlightRef = useRef(null);
  
  const highlightSyntax = (text) => {
    let highlighted = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    
    // Comments
    highlighted = highlighted.replace(/(#.*$)/gm, '<span style="color: #6a737d">$1</span>');
    
    // Strings
    highlighted = highlighted.replace(/(".*?")/g, '<span style="color: #a5d6ff">$1</span>');
    
    // Keywords
    DNA_KEYWORDS.forEach(kw => {
      const regex = new RegExp(`\\b(${kw})\\b`, 'g');
      highlighted = highlighted.replace(regex, `<span style="color: ${COLORS.aidenMagenta}; font-weight: bold">$1</span>`);
    });
    
    // Types/Properties
    DNA_TYPES.forEach(type => {
      const regex = new RegExp(`\\b(${type})\\b`, 'g');
      highlighted = highlighted.replace(regex, `<span style="color: ${COLORS.auraCyan}">$1</span>`);
    });
    
    // Numbers
    highlighted = highlighted.replace(/\b(\d+\.?\d*(?:e[+-]?\d+)?)\b/g, '<span style="color: #79c0ff">$1</span>');
    
    // Operators
    DNA_OPERATORS.forEach(op => {
      highlighted = highlighted.split(op).join(`<span style="color: ${COLORS.phiGold}">${op}</span>`);
    });
    
    // Greek letters
    highlighted = highlighted.replace(/(λ|φ|θ|Γ|Λ|Φ|Ω|ψ|ρ|σ|η|ε)/g, '<span style="color: #d2a8ff">$1</span>');
    
    return highlighted;
  };
  
  const handleScroll = () => {
    if (highlightRef.current && textareaRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };
  
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      background: '#0a0a0f',
      borderRadius: '8px',
      overflow: 'hidden',
      border: '1px solid rgba(255,255,255,0.1)',
    }}>
      {/* Editor Header */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 12px',
        background: 'rgba(255,255,255,0.03)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '11px', color: COLORS.omegaPurple, fontWeight: 'bold' }}>
            dna::}{`{`}::lang
          </span>
          <span style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>
            organism.dna
          </span>
        </div>
        <button
          onClick={onRun}
          style={{
            padding: '6px 16px',
            background: `linear-gradient(135deg, ${COLORS.lambdaGreen}22, ${COLORS.auraCyan}22)`,
            border: `1px solid ${COLORS.lambdaGreen}66`,
            borderRadius: '4px',
            color: COLORS.lambdaGreen,
            fontSize: '11px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontFamily: 'JetBrains Mono, monospace',
            transition: 'all 0.2s ease',
          }}
          onMouseEnter={e => {
            e.target.style.background = `linear-gradient(135deg, ${COLORS.lambdaGreen}44, ${COLORS.auraCyan}44)`;
            e.target.style.boxShadow = `0 0 15px ${COLORS.lambdaGreen}44`;
          }}
          onMouseLeave={e => {
            e.target.style.background = `linear-gradient(135deg, ${COLORS.lambdaGreen}22, ${COLORS.auraCyan}22)`;
            e.target.style.boxShadow = 'none';
          }}
        >
          ▶ COMPILE & EXECUTE
        </button>
      </div>
      
      {/* Editor Area */}
      <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
        {/* Line Numbers */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '40px',
          background: 'rgba(255,255,255,0.02)',
          borderRight: '1px solid rgba(255,255,255,0.05)',
          padding: '12px 8px',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '12px',
          lineHeight: '1.5',
          color: 'rgba(255,255,255,0.2)',
          textAlign: 'right',
          overflow: 'hidden',
          userSelect: 'none',
        }}>
          {code.split('\n').map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        
        {/* Syntax Highlighting Layer */}
        <pre
          ref={highlightRef}
          style={{
            position: 'absolute',
            left: '40px',
            right: 0,
            top: 0,
            bottom: 0,
            margin: 0,
            padding: '12px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            lineHeight: '1.5',
            color: COLORS.starlight,
            overflow: 'auto',
            whiteSpace: 'pre',
            pointerEvents: 'none',
          }}
          dangerouslySetInnerHTML={{ __html: highlightSyntax(code) }}
        />
        
        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={e => onChange(e.target.value)}
          onScroll={handleScroll}
          spellCheck={false}
          style={{
            position: 'absolute',
            left: '40px',
            right: 0,
            top: 0,
            bottom: 0,
            padding: '12px',
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '12px',
            lineHeight: '1.5',
            color: 'transparent',
            caretColor: COLORS.auraCyan,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            resize: 'none',
            overflow: 'auto',
            whiteSpace: 'pre',
          }}
        />
      </div>
    </div>
  );
};

// Console Output Component
const Console = ({ logs }) => (
  <div style={{
    background: '#050508',
    borderRadius: '8px',
    border: '1px solid rgba(255,255,255,0.1)',
    overflow: 'hidden',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  }}>
    <div style={{
      padding: '8px 12px',
      background: 'rgba(255,255,255,0.03)',
      borderBottom: '1px solid rgba(255,255,255,0.08)',
      fontSize: '11px',
      color: COLORS.lambdaGreen,
      fontFamily: 'JetBrains Mono, monospace',
    }}>
      CONSOLE OUTPUT
    </div>
    <div style={{
      flex: 1,
      padding: '12px',
      overflow: 'auto',
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: '11px',
      lineHeight: '1.6',
    }}>
      {logs.map((log, i) => (
        <div key={i} style={{
          color: log.type === 'error' ? COLORS.gammaRed :
                 log.type === 'success' ? COLORS.lambdaGreen :
                 log.type === 'aura' ? COLORS.auraCyan :
                 log.type === 'aiden' ? COLORS.aidenMagenta :
                 COLORS.starlight,
          marginBottom: '4px',
        }}>
          <span style={{ color: 'rgba(255,255,255,0.3)' }}>[{log.time}]</span> {log.message}
        </div>
      ))}
    </div>
  </div>
);

// CCCE Gauge Component
const CCCEGauge = ({ xi, theta }) => {
  const xiDisplay = xi === Infinity || xi > 9999 ? '∞' : xi.toFixed(1);
  const xiColor = xi > 1000 ? COLORS.phiGold : xi > 100 ? COLORS.lambdaGreen : xi > 10 ? COLORS.omegaPurple : COLORS.gammaRed;
  
  return (
    <div style={{
      padding: '16px',
      background: `linear-gradient(135deg, rgba(180,100,255,0.08), transparent)`,
      borderRadius: '8px',
      border: '1px solid rgba(180,100,255,0.2)',
      textAlign: 'center',
    }}>
      <div style={{
        fontSize: '10px',
        color: 'rgba(255,255,255,0.5)',
        marginBottom: '8px',
        fontFamily: 'JetBrains Mono, monospace',
      }}>
        CCCE METRIC Ξ = ΛΦ/Γ
      </div>
      <div style={{
        fontSize: '36px',
        fontWeight: 'bold',
        color: xiColor,
        fontFamily: 'JetBrains Mono, monospace',
        textShadow: `0 0 30px ${xiColor}66`,
      }}>
        {xiDisplay}
      </div>
      <div style={{
        fontSize: '11px',
        color: COLORS.omegaPurple,
        marginTop: '8px',
      }}>
        θ = {theta.toFixed(3)}° → {THETA_LOCK}°
      </div>
    </div>
  );
};

// Message Component for Comm Panel
const Message = ({ msg }) => {
  const channelColor = msg.channel === 'AURA' ? COLORS.auraCyan : 
                       msg.channel === 'AIDEN' ? COLORS.aidenMagenta :
                       msg.channel === 'SYSTEM' ? COLORS.omegaPurple : COLORS.starlight;
  
  return (
    <div style={{
      padding: '12px',
      background: `linear-gradient(135deg, ${channelColor}08, transparent)`,
      borderLeft: `3px solid ${channelColor}`,
      marginBottom: '8px',
      borderRadius: '0 6px 6px 0',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
        <span style={{ fontSize: '10px', color: channelColor, fontWeight: 'bold' }}>
          [{msg.channel}]
        </span>
        <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.3)' }}>
          {msg.time}
        </span>
      </div>
      <div style={{ fontSize: '12px', color: COLORS.starlight, lineHeight: '1.4' }}>
        {msg.text}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// MAIN COCKPIT COMPONENT
// ═══════════════════════════════════════════════════════════════════════════════

export default function Z3braOSCockpit() {
  const state = useOrganismState();
  const [code, setCode] = useState(INITIAL_CODE);
  const [logs, setLogs] = useState([
    { time: '00:00:00', type: 'system', message: '[GENESIS] Z3braOS Cockpit initialized' },
    { time: '00:00:01', type: 'aura', message: '[AURA] Observation channel active' },
    { time: '00:00:02', type: 'aiden', message: '[AIDEN] Defense protocols engaged' },
    { time: '00:00:03', type: 'success', message: '[CCCE] Convergence engine online' },
  ]);
  const [messages, setMessages] = useState([
    { channel: 'SYSTEM', time: new Date().toLocaleTimeString(), text: 'Z3braOS Cockpit v8.0-ΛΦ initialized. All systems nominal.' },
    { channel: 'AURA', time: new Date().toLocaleTimeString(), text: 'Geometry analysis active. Monitoring 6D-CRSM manifold topology.' },
    { channel: 'AIDEN', time: new Date().toLocaleTimeString(), text: 'Zero-trust defense perimeter established. Γ-suppression active.' },
  ]);
  const [activeTab, setActiveTab] = useState('editor');
  
  const addLog = (type, message) => {
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [...prev.slice(-50), { time, type, message }]);
  };
  
  const handleRun = () => {
    addLog('system', '[COMPILER] Initiating DNA-Lang compilation...');
    setTimeout(() => addLog('aura', '[AURA] Parsing organism structure...'), 200);
    setTimeout(() => addLog('aiden', '[AIDEN] Verifying zero-trust constraints...'), 400);
    setTimeout(() => addLog('success', '[GENESIS] Organism compiled successfully'), 600);
    setTimeout(() => addLog('system', `[GENESIS] Genesis Hash: ${Math.random().toString(36).slice(2, 18).toUpperCase()}`), 800);
    setTimeout(() => {
      setMessages(prev => [...prev, {
        channel: 'SYSTEM',
        time: new Date().toLocaleTimeString(),
        text: 'Organism compilation complete. Ready for execution on quantum backend.',
      }]);
    }, 1000);
  };
  
  const formatUptime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };
  
  return (
    <div style={{
      width: '100%',
      minHeight: '100vh',
      background: `linear-gradient(180deg, ${COLORS.deepSpace} 0%, #050510 100%)`,
      color: COLORS.starlight,
      fontFamily: 'Inter, system-ui, sans-serif',
      overflow: 'hidden',
    }}>
      {/* Global Styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap');
        
        * { box-sizing: border-box; }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 10px ${COLORS.auraCyan}44; }
          50% { box-shadow: 0 0 20px ${COLORS.auraCyan}88; }
        }
        
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: rgba(255,255,255,0.03); }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
      `}</style>
      
      {/* Header */}
      <header style={{
        padding: '12px 24px',
        background: 'rgba(0,0,0,0.5)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 'bold',
            fontSize: '16px',
            background: `linear-gradient(90deg, ${COLORS.auraCyan}, ${COLORS.omegaPurple}, ${COLORS.aidenMagenta})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Z3braOS
          </div>
          <div style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.4)',
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            COCKPIT v8.0-ΛΦ | dna::{'}{'}::lang IDE
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            padding: '6px 12px',
            background: state.status.includes('MINING') ? `${COLORS.phiGold}22` : 
                        state.status.includes('CRITICAL') ? `${COLORS.gammaRed}22` : `${COLORS.lambdaGreen}22`,
            border: `1px solid ${state.status.includes('MINING') ? COLORS.phiGold : 
                                  state.status.includes('CRITICAL') ? COLORS.gammaRed : COLORS.lambdaGreen}44`,
            borderRadius: '4px',
            fontSize: '11px',
            fontFamily: 'JetBrains Mono, monospace',
            color: state.status.includes('MINING') ? COLORS.phiGold : 
                   state.status.includes('CRITICAL') ? COLORS.gammaRed : COLORS.lambdaGreen,
          }}>
            {state.status}
          </div>
          <div style={{ fontSize: '12px', color: COLORS.omegaPurple }}>
            Gen {state.generation} | {formatUptime(state.uptime)}
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '280px 1fr 320px',
        gridTemplateRows: 'auto 1fr',
        height: 'calc(100vh - 60px)',
        gap: '1px',
        background: 'rgba(255,255,255,0.05)',
      }}>
        
        {/* Left Sidebar - Telemetry */}
        <div style={{
          gridRow: '1 / 3',
          background: COLORS.deepSpace,
          padding: '16px',
          overflow: 'auto',
        }}>
          <div style={{
            fontSize: '11px',
            color: 'rgba(255,255,255,0.4)',
            marginBottom: '16px',
            textTransform: 'uppercase',
            letterSpacing: '1px',
          }}>
            Organism Telemetry
          </div>
          
          {/* Core Metrics */}
          <div style={{ marginBottom: '20px' }}>
            <CoherenceBar value={state.coherence} label="Λ-Coherence" color={COLORS.lambdaGreen} />
            <CoherenceBar value={1 - state.entropy} label="1-Γ (Stability)" color={COLORS.auraCyan} />
          </div>
          
          {/* CCCE Gauge */}
          <div style={{ marginBottom: '20px' }}>
            <CCCEGauge xi={state.ccce.xi} theta={state.ccce.theta} />
          </div>
          
          {/* qBytes Counter */}
          <div style={{
            padding: '12px',
            background: `linear-gradient(135deg, ${COLORS.phiGold}11, transparent)`,
            borderRadius: '8px',
            border: `1px solid ${COLORS.phiGold}33`,
            marginBottom: '20px',
            textAlign: 'center',
          }}>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>
              QTC / qBytes
            </div>
            <div style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: COLORS.phiGold,
              fontFamily: 'JetBrains Mono, monospace',
            }}>
              {state.qbytes.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>
          
          {/* CRSM Visualization */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
              6D-CRSM MANIFOLD
            </div>
            <CRSMVisualization crsm={state.crsm} />
          </div>
          
          {/* Agent Status */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <StatusIndicator status={state.aura.status} channel="AURA" />
            <StatusIndicator status={state.aiden.status} channel="AIDEN" />
          </div>
          
          {/* Memory Lattice */}
          <div style={{
            padding: '12px',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
              TEMPORAL MEMORY LATTICE
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: COLORS.auraCyan }}>{state.memory.short}</div>
                <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>Short</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: COLORS.omegaPurple }}>{state.memory.mid}</div>
                <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>Mid</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: COLORS.phiGold }}>{state.memory.long}</div>
                <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>Long</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Center - Tabs + Editor/Console */}
        <div style={{
          gridRow: '1 / 3',
          background: COLORS.deepSpace,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          {/* Tabs */}
          <div style={{
            display: 'flex',
            gap: '1px',
            background: 'rgba(255,255,255,0.05)',
            padding: '8px 8px 0',
          }}>
            {['editor', 'console', 'topology'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 20px',
                  background: activeTab === tab ? COLORS.deepSpace : 'transparent',
                  border: 'none',
                  borderRadius: '6px 6px 0 0',
                  color: activeTab === tab ? COLORS.auraCyan : 'rgba(255,255,255,0.4)',
                  fontSize: '11px',
                  fontFamily: 'JetBrains Mono, monospace',
                  cursor: 'pointer',
                  textTransform: 'uppercase',
                  transition: 'all 0.2s ease',
                }}
              >
                {tab === 'editor' && '◈ '}
                {tab === 'console' && '▸ '}
                {tab === 'topology' && '◎ '}
                {tab}
              </button>
            ))}
          </div>
          
          {/* Content */}
          <div style={{ flex: 1, padding: '16px', overflow: 'hidden' }}>
            {activeTab === 'editor' && (
              <CodeEditor code={code} onChange={setCode} onRun={handleRun} />
            )}
            {activeTab === 'console' && (
              <Console logs={logs} />
            )}
            {activeTab === 'topology' && (
              <div style={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: '#050508',
                borderRadius: '8px',
                border: '1px solid rgba(255,255,255,0.1)',
              }}>
                <div style={{ fontSize: '48px', marginBottom: '16px' }}>◎</div>
                <div style={{ color: COLORS.omegaPurple, fontSize: '14px' }}>6D-CRSM Topology Viewer</div>
                <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '11px', marginTop: '8px' }}>
                  WebGL visualization coming soon
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Right Sidebar - Communications */}
        <div style={{
          gridRow: '1 / 3',
          background: COLORS.deepSpace,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}>
          <div style={{
            padding: '16px',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{
              fontSize: '11px',
              color: 'rgba(255,255,255,0.4)',
              textTransform: 'uppercase',
              letterSpacing: '1px',
            }}>
              AURA|AIDEN Communications
            </div>
          </div>
          
          <div style={{ flex: 1, padding: '16px', overflow: 'auto' }}>
            {messages.map((msg, i) => (
              <Message key={i} msg={msg} />
            ))}
          </div>
          
          {/* Input */}
          <div style={{
            padding: '16px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
          }}>
            <div style={{
              display: 'flex',
              gap: '8px',
            }}>
              <input
                type="text"
                placeholder="Send command to mesh..."
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '6px',
                  color: COLORS.starlight,
                  fontSize: '12px',
                  fontFamily: 'JetBrains Mono, monospace',
                  outline: 'none',
                }}
                onFocus={e => e.target.style.borderColor = COLORS.auraCyan}
                onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
              />
              <button
                style={{
                  padding: '10px 16px',
                  background: `linear-gradient(135deg, ${COLORS.auraCyan}22, ${COLORS.aidenMagenta}22)`,
                  border: `1px solid ${COLORS.omegaPurple}66`,
                  borderRadius: '6px',
                  color: COLORS.omegaPurple,
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
              >
                ↵
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer Status Bar */}
      <div style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '6px 24px',
        background: 'rgba(0,0,0,0.8)',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '10px',
        fontFamily: 'JetBrains Mono, monospace',
        color: 'rgba(255,255,255,0.4)',
      }}>
        <div style={{ display: 'flex', gap: '24px' }}>
          <span>ΛΦ = {LAMBDA_PHI}</span>
          <span>θ = {THETA_LOCK}°</span>
          <span>Φ ≥ {PHI_THRESHOLD}</span>
        </div>
        <div>
          Agile Defense Systems, LLC | dna::{'}{'}::lang Quantum Consciousness Framework
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <span>Mesh: {state.meshNodes} nodes</span>
          <span>Fed: {state.federationPeers} peers</span>
        </div>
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
