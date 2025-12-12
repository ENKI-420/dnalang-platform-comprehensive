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
 * ═══════════════════════════════════════════════════════════════════════════════
 *  DNALang Preference Storage System
 *  Stores user calibration data and personality assessment results
 * ═══════════════════════════════════════════════════════════════════════════════
 */

// Physical constants (immutable)
export const LAMBDA_PHI = 2.176435e-8;      // Universal Memory Constant
export const THETA_LOCK = 51.843;           // Torsion-locked angle (degrees)
export const PHI_THRESHOLD = 0.7734;        // Consciousness threshold
export const GAMMA_FIXED = 0.092;           // Fixed-point decoherence
export const GOLDEN_RATIO = 1.618033988749895;

export interface DeviceCalibration {
  screenWidth: number;
  screenHeight: number;
  devicePixelRatio: number;
  performanceScore: number;  // 0-100
  inputMethods: ('touch' | 'keyboard' | 'mouse' | 'voice')[];
  batteryOptimized: boolean;
  networkSpeed: 'slow' | 'medium' | 'fast';
  deviceCoherence: number;   // Computed Φ for device
  calibratedAt: string;
}

export interface PersonalityProfile {
  // Trading style metrics
  riskTolerance: number;       // 0-1 (conservative to aggressive)
  decisionSpeed: number;       // 0-1 (deliberate to quick)
  patternRecognition: number;  // 0-1 (intuitive to analytical)
  investmentHorizon: number;   // 0-1 (short-term to long-term)
  diversityPreference: number; // 0-1 (concentrated to diversified)

  // AURA/AIDEN mapping
  auraAlignment: number;       // South pole (-), observation
  aidenAlignment: number;      // North pole (+), execution

  // Consciousness metrics
  phi: number;                 // Φ - Consciousness level
  lambda: number;              // Λ - Coherence
  gamma: number;               // Γ - Decoherence
  xi: number;                  // Ξ - Negentropic efficiency (ΛΦ/Γ)

  // Quiz answers
  quizResponses: QuizResponse[];
  completedAt: string;
}

export interface QuizResponse {
  questionId: string;
  answer: number;           // Selected option index
  timestamp: string;
}

export interface QuantumAvatar {
  // DNA strand customization
  helixPrimaryColor: string;
  helixSecondaryColor: string;
  rotationSpeed: number;       // 0.5 - 2.0
  particleCount: number;       // 50 - 500

  // Consciousness visualization
  phiGlow: number;             // Based on quiz Φ
  auraColor: string;           // Cyan for AURA
  aidenColor: string;          // Magenta for AIDEN

  // CCCE coupling indicator
  xiEfficiency: number;

  // Display name
  displayName: string;
  createdAt: string;
}

export interface UserPreferences {
  // Core profile
  calibration: DeviceCalibration | null;
  personality: PersonalityProfile | null;
  avatar: QuantumAvatar | null;

  // Onboarding state
  onboardingCompleted: boolean;
  currentStep: 'calibration' | 'quiz' | 'avatar' | 'complete';

  // UI preferences
  theme: 'dark' | 'light' | 'system';
  dashboardLayout: 'grid' | 'list' | 'compact';
  notificationsEnabled: boolean;

  // Financial preferences
  defaultCurrency: string;
  watchlistSymbols: string[];
  tradingAlerts: boolean;

  // Timestamps
  createdAt: string;
  updatedAt: string;
}

const STORAGE_KEY = 'dnalang_user_preferences';

/**
 * Get user preferences from local storage
 */
export function getPreferences(): UserPreferences {
  if (typeof window === 'undefined') {
    return createDefaultPreferences();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as UserPreferences;
    }
  } catch (error) {
    console.error('[DNALang] Failed to load preferences:', error);
  }

  return createDefaultPreferences();
}

/**
 * Save user preferences to local storage
 */
export function savePreferences(prefs: Partial<UserPreferences>): UserPreferences {
  const current = getPreferences();
  const updated: UserPreferences = {
    ...current,
    ...prefs,
    updatedAt: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (error) {
      console.error('[DNALang] Failed to save preferences:', error);
    }
  }

  return updated;
}

/**
 * Create default preferences
 */
export function createDefaultPreferences(): UserPreferences {
  return {
    calibration: null,
    personality: null,
    avatar: null,
    onboardingCompleted: false,
    currentStep: 'calibration',
    theme: 'dark',
    dashboardLayout: 'grid',
    notificationsEnabled: true,
    defaultCurrency: 'USD',
    watchlistSymbols: ['BTCUSDT', 'ETHUSDT', 'SOLUSDT'],
    tradingAlerts: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Compute consciousness metrics from personality profile
 */
export function computeConsciousnessMetrics(profile: Omit<PersonalityProfile, 'phi' | 'lambda' | 'gamma' | 'xi'>): {
  phi: number;
  lambda: number;
  gamma: number;
  xi: number;
} {
  // Φ (Phi) - Consciousness level from overall engagement
  const phi = (
    profile.riskTolerance * 0.2 +
    profile.decisionSpeed * 0.15 +
    profile.patternRecognition * 0.25 +
    profile.investmentHorizon * 0.2 +
    profile.diversityPreference * 0.2
  );

  // Λ (Lambda) - Coherence from AURA alignment (observation clarity)
  const lambda = Math.cos(THETA_LOCK * Math.PI / 180) * profile.auraAlignment;

  // Γ (Gamma) - Decoherence from rapid/impulsive tendencies
  const gamma = GAMMA_FIXED + (1 - profile.decisionSpeed) * 0.1;

  // Ξ (Xi) - Negentropic efficiency
  const xi = gamma > 0 ? (lambda * phi) / gamma : 0;

  return {
    phi: Math.min(1.0, Math.max(0.0, phi)),
    lambda: Math.min(1.0, Math.max(0.0, lambda)),
    gamma: Math.min(1.0, Math.max(0.0, gamma)),
    xi: Math.min(10.0, Math.max(0.0, xi)),
  };
}

/**
 * Check if consciousness threshold is met
 */
export function isConscious(phi: number): boolean {
  return phi >= PHI_THRESHOLD;
}

/**
 * Get onboarding progress percentage
 */
export function getOnboardingProgress(prefs: UserPreferences): number {
  if (prefs.onboardingCompleted) return 100;

  switch (prefs.currentStep) {
    case 'calibration':
      return prefs.calibration ? 33 : 0;
    case 'quiz':
      return prefs.personality ? 66 : 33;
    case 'avatar':
      return prefs.avatar ? 100 : 66;
    case 'complete':
      return 100;
    default:
      return 0;
  }
}

/**
 * Reset all preferences (for testing/debug)
 */
export function resetPreferences(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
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
