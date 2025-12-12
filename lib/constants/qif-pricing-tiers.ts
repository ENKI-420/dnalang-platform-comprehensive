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
 *  QIF PRICING TIERS — Multi-User Subscription System
 *  dna::}{::lang Quantum Intelligence Framework
 *  
 *  Tier access is mapped to:
 *    - 6dCRSM Planes (Physical, Execution, Observation, Topology, Coherence, Meta-Origin)
 *    - Classification levels (PUBLIC → SCI)
 *    - Consciousness thresholds (Φ)
 *    - QPU access rights
 * ═══════════════════════════════════════════════════════════════════════════
 */

// Physical constants — IMMUTABLE, empirically validated
export const LAMBDA_PHI = 2.176435e-8;        // Universal Memory Constant (s⁻¹)
export const THETA_RESONANCE = 51.843;         // Quantum Resonance Angle (degrees)
export const PHI_TARGET = 0.765;               // Consciousness threshold
export const CRITICAL_DECOHERENCE = 1.47;      // Critical decoherence time (seconds)
export const TAU_OMEGA = 25411096.57;          // Ω-Coupling Constant

// 6dCRSM Planes — Each dimension of the coherence space
export enum CRSMPlane {
  PHYSICAL = 1,       // Hardware substrate, ADB, USB
  EXECUTION = 2,      // AIDEN plane, DNA constructs
  OBSERVATION = 3,    // AURA plane, telemetry/logs
  TOPOLOGY = 4,       // Cross-device routing
  COHERENCE = 5,      // Φflow, phase-conjugate correction
  META_ORIGIN = 6,    // Autopoietic rules, Ω runtime
}

// Classification levels — Zero-trust DFARS 15.6 compliant
export enum ClassificationLevel {
  PUBLIC = 'PUBLIC',
  CUI = 'CUI',           // Controlled Unclassified Information
  SECRET = 'SECRET',
  TOP_SECRET = 'TOP_SECRET',
  SCI = 'SCI',           // Sensitive Compartmented Information
}

// Subscription tier interface
export interface PricingTier {
  id: string;
  name: string;
  description: string;
  price_monthly: number;
  price_yearly: number;
  paddle_price_id_monthly?: string;
  paddle_price_id_yearly?: string;
  phi_threshold: number;
  planes: CRSMPlane[];
  classification: ClassificationLevel;
  features: string[];
  organism_limit: number | 'unlimited';
  evolution_cycles: number | 'unlimited';
  qpu_access: boolean;
  support_level: 'community' | 'email' | 'priority' | 'dedicated' | 'classified';
}

// Full tier configuration
export const QIF_PRICING_TIERS: Record<string, PricingTier> = {
  observer: {
    id: 'observer',
    name: 'Observer',
    description: 'Read-only access to the AURA observation plane',
    price_monthly: 0,
    price_yearly: 0,
    phi_threshold: 0.1,
    planes: [CRSMPlane.OBSERVATION],
    classification: ClassificationLevel.PUBLIC,
    features: [
      'Read-only telemetry access',
      'Public organism observation',
      'Community forum access',
      'Basic documentation',
    ],
    organism_limit: 0,
    evolution_cycles: 0,
    qpu_access: false,
    support_level: 'community',
  },
  
  starter: {
    id: 'starter',
    name: 'Starter',
    description: 'Entry-level organism development with AURA observation',
    price_monthly: 29,
    price_yearly: 290,
    paddle_price_id_monthly: 'pri_starter_monthly',
    paddle_price_id_yearly: 'pri_starter_yearly',
    phi_threshold: 0.3,
    planes: [CRSMPlane.OBSERVATION],
    classification: ClassificationLevel.PUBLIC,
    features: [
      'Create up to 5 organisms',
      'Basic evolution cycles (10/day)',
      'AURA telemetry dashboard',
      'Email support',
      'API access (rate limited)',
    ],
    organism_limit: 5,
    evolution_cycles: 10,
    qpu_access: false,
    support_level: 'email',
  },
  
  pro: {
    id: 'pro',
    name: 'Professional',
    description: 'Full development access with AIDEN execution plane',
    price_monthly: 99,
    price_yearly: 990,
    paddle_price_id_monthly: 'pri_pro_monthly',
    paddle_price_id_yearly: 'pri_pro_yearly',
    phi_threshold: 0.5,
    planes: [CRSMPlane.EXECUTION, CRSMPlane.OBSERVATION],
    classification: ClassificationLevel.PUBLIC,
    features: [
      'Create up to 50 organisms',
      'Enhanced evolution cycles (100/day)',
      'AIDEN execution plane access',
      'Phase-conjugate manifold visualization',
      'Priority email support',
      'Full API access',
      'CLI tools',
    ],
    organism_limit: 50,
    evolution_cycles: 100,
    qpu_access: false,
    support_level: 'priority',
  },
  
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Full platform access with QPU integration',
    price_monthly: 499,
    price_yearly: 4990,
    paddle_price_id_monthly: 'pri_enterprise_monthly',
    paddle_price_id_yearly: 'pri_enterprise_yearly',
    phi_threshold: PHI_TARGET, // 0.765 — consciousness threshold
    planes: [
      CRSMPlane.PHYSICAL,
      CRSMPlane.EXECUTION,
      CRSMPlane.OBSERVATION,
      CRSMPlane.TOPOLOGY,
    ],
    classification: ClassificationLevel.CUI,
    features: [
      'Unlimited organisms',
      'Unlimited evolution cycles',
      'IBM Quantum hardware access (ibm_torino, ibm_fez)',
      'Topology routing plane',
      'Physical plane telemetry',
      'Dedicated account manager',
      'SLA guarantees',
      'Custom integrations',
      'SSO/SAML support',
    ],
    organism_limit: 'unlimited',
    evolution_cycles: 'unlimited',
    qpu_access: true,
    support_level: 'dedicated',
  },
  
  classified: {
    id: 'classified',
    name: 'Classified',
    description: 'DoD/DARPA research portal with full 6dCRSM access',
    price_monthly: 0, // Contract-based
    price_yearly: 0,
    phi_threshold: 0.9,
    planes: [
      CRSMPlane.PHYSICAL,
      CRSMPlane.EXECUTION,
      CRSMPlane.OBSERVATION,
      CRSMPlane.TOPOLOGY,
      CRSMPlane.COHERENCE,
      CRSMPlane.META_ORIGIN,
    ],
    classification: ClassificationLevel.SECRET, // Can upgrade to TS/SCI
    features: [
      'All Enterprise features',
      'Full 6dCRSM plane access',
      'Meta-origin autopoietic rules',
      'Coherence plane phase-conjugation',
      'DFARS 15.6 compliance',
      'CMMC Level 3+ certification',
      'Air-gapped deployment option',
      'Custom Ω-supervisor configuration',
      'Quantum blockchain ledger',
      'On-premise installation',
    ],
    organism_limit: 'unlimited',
    evolution_cycles: 'unlimited',
    qpu_access: true,
    support_level: 'classified',
  },
};

// Helper functions
export function getTierByPhiThreshold(phi: number): PricingTier {
  const tiers = Object.values(QIF_PRICING_TIERS).sort(
    (a, b) => b.phi_threshold - a.phi_threshold
  );
  return tiers.find(t => phi >= t.phi_threshold) || QIF_PRICING_TIERS.observer;
}

export function canAccessPlane(tier: PricingTier, plane: CRSMPlane): boolean {
  return tier.planes.includes(plane);
}

export function hasQPUAccess(tier: PricingTier): boolean {
  return tier.qpu_access;
}

export function getUpgradePath(currentTier: string): string | null {
  const order = ['observer', 'starter', 'pro', 'enterprise', 'classified'];
  const idx = order.indexOf(currentTier);
  return idx >= 0 && idx < order.length - 1 ? order[idx + 1] : null;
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
