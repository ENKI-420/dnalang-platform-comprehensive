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

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  DNA ORGANISM ANIMATION ENGINE
 *  dna::}{::lang v5 Transformation Pipeline
 *  
 *  Animated organism birth visualization (Q → Λ → Ω)
 * ═══════════════════════════════════════════════════════════════════════════
 */

// Types for framer-motion compatibility
// Install: pnpm add framer-motion

export interface Variants {
  [key: string]: {
    [key: string]: any;
    transition?: Transition;
  };
}

export interface Transition {
  duration?: number;
  delay?: number;
  ease?: string | number[];
  staggerChildren?: number;
  delayChildren?: number;
  repeat?: number | typeof Infinity;
  repeatDelay?: number;
  yoyo?: boolean | typeof Infinity;
}

// Physical constants for animation timing
const LAMBDA_PHI = 2.176435e-8;
const THETA_RESONANCE = 51.843;

/**
 * Organism birth animation variants
 * Simulates quantum state collapse to coherent organism
 */
export const organismBirthVariants: Variants = {
  // Initial quantum superposition state
  hidden: {
    opacity: 0,
    scale: 0.8,
    rotateX: -20,
    rotateY: 10,
    filter: 'blur(8px)',
    y: 20,
  },
  
  // Coherent organism state
  visible: {
    opacity: 1,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    filter: 'blur(0px)',
    y: 0,
  },
  
  // Decoherence state (error/exit)
  decoherent: {
    opacity: 0.3,
    scale: 0.95,
    filter: 'blur(4px) saturate(0.5)',
    transition: { duration: 0.3 },
  },
};

/**
 * Birth animation transition
 */
export const birthTransition: Transition = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1], // Custom easing for organic feel
  delay: 0.1,
};

/**
 * Full organism birth animation config
 */
export const animateOrganismBirth = {
  initial: 'hidden',
  animate: 'visible',
  exit: 'decoherent',
  variants: organismBirthVariants,
  transition: birthTransition,
};

/**
 * Gene activation animation
 */
export const geneActivationVariants: Variants = {
  inactive: {
    opacity: 0.4,
    scale: 0.9,
    backgroundColor: 'rgba(0, 255, 255, 0.1)',
  },
  activating: {
    opacity: 0.7,
    scale: 1.05,
    backgroundColor: 'rgba(255, 0, 187, 0.3)',
    transition: {
      duration: 0.3,
      yoyo: Infinity,
      repeatDelay: 0.2,
    },
  },
  active: {
    opacity: 1,
    scale: 1,
    backgroundColor: 'rgba(0, 255, 255, 0.2)',
  },
};

/**
 * Coherence pulse animation (Φ indicator)
 */
export const coherencePulseVariants: Variants = {
  low: {
    boxShadow: '0 0 10px rgba(255, 100, 100, 0.5)',
    scale: 0.98,
  },
  medium: {
    boxShadow: '0 0 15px rgba(255, 200, 100, 0.5)',
    scale: 1,
  },
  high: {
    boxShadow: '0 0 20px rgba(100, 255, 200, 0.7)',
    scale: 1.02,
  },
  coherent: {
    boxShadow: '0 0 30px rgba(0, 255, 255, 0.8)',
    scale: 1.05,
  },
};

/**
 * Telemetry capsule emission animation
 */
export const capsuleEmitVariants: Variants = {
  ready: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
  emitting: {
    opacity: [1, 0.8, 0],
    y: [0, -20, -50],
    scale: [1, 1.2, 0.8],
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

/**
 * Matrix character animation for ASCII display
 */
export const matrixCharVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.002, // Stagger by character index
      duration: 0.1,
    },
  }),
};

/**
 * Phase conjugation animation (E → E⁻¹)
 */
export const phaseConjugateVariants: Variants = {
  normal: {
    filter: 'hue-rotate(0deg) brightness(1)',
    transform: 'rotateY(0deg)',
  },
  inverting: {
    filter: [
      'hue-rotate(0deg) brightness(1)',
      'hue-rotate(180deg) brightness(1.5)',
      'hue-rotate(360deg) brightness(1)',
    ],
    transform: [
      'rotateY(0deg)',
      'rotateY(90deg)',
      'rotateY(0deg)',
    ],
    transition: {
      duration: 0.8,
      ease: 'easeInOut',
    },
  },
};

/**
 * Decoherence spike animation (Γ indicator)
 */
export const decoherenceSpikeVariants: Variants = {
  stable: {
    scaleY: 1,
    backgroundColor: 'rgba(0, 255, 100, 0.5)',
  },
  spiking: {
    scaleY: [1, 2, 1.5, 3, 1],
    backgroundColor: [
      'rgba(0, 255, 100, 0.5)',
      'rgba(255, 200, 0, 0.7)',
      'rgba(255, 100, 0, 0.8)',
      'rgba(255, 0, 0, 0.9)',
      'rgba(0, 255, 100, 0.5)',
    ],
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

/**
 * Calculate animation timing based on complexity
 */
export function getComplexityBasedTiming(complexity: number): Transition {
  // Higher complexity = slower, more deliberate animation
  const baseDuration = 0.8 + complexity * 0.6;
  
  return {
    duration: baseDuration,
    ease: [0.16, 1, 0.3, 1],
    staggerChildren: 0.05 + complexity * 0.03,
  };
}

/**
 * Get coherence state for animation
 */
export function getCoherenceAnimationState(phi: number): string {
  if (phi >= 0.765) return 'coherent';
  if (phi >= 0.6) return 'high';
  if (phi >= 0.4) return 'medium';
  return 'low';
}

/**
 * Container animation for staggered children
 */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

/**
 * Line-by-line reveal animation
 */
export const lineRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    x: -10,
    filter: 'blur(4px)',
  },
  visible: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.3,
    },
  },
};

/**
 * Glow effect for active elements
 */
export const glowVariants: Variants = {
  off: {
    boxShadow: '0 0 0 rgba(0, 255, 246, 0)',
  },
  on: {
    boxShadow: [
      '0 0 10px rgba(0, 255, 246, 0.5)',
      '0 0 20px rgba(0, 255, 246, 0.7)',
      '0 0 10px rgba(0, 255, 246, 0.5)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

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
