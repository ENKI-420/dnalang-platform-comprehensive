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
 *  DNALang Device Calibration System
 *  Hardware detection and performance benchmarking
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import { DeviceCalibration, LAMBDA_PHI, THETA_LOCK } from './preferences';

/**
 * Detect device input methods
 */
function detectInputMethods(): ('touch' | 'keyboard' | 'mouse' | 'voice')[] {
  if (typeof window === 'undefined') return ['keyboard', 'mouse'];

  const methods: ('touch' | 'keyboard' | 'mouse' | 'voice')[] = [];

  // Touch detection
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
    methods.push('touch');
  }

  // Keyboard is generally available
  methods.push('keyboard');

  // Mouse detection (if not primarily touch)
  if (window.matchMedia('(pointer: fine)').matches) {
    methods.push('mouse');
  }

  // Voice detection
  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    methods.push('voice');
  }

  return methods;
}

/**
 * Detect network speed category
 */
async function detectNetworkSpeed(): Promise<'slow' | 'medium' | 'fast'> {
  if (typeof navigator === 'undefined') return 'medium';

  // Use Network Information API if available
  const connection = (navigator as Navigator & { connection?: {
    effectiveType?: string;
    downlink?: number;
  } }).connection;

  if (connection) {
    if (connection.effectiveType === '4g' || (connection.downlink && connection.downlink > 5)) {
      return 'fast';
    } else if (connection.effectiveType === '3g' || (connection.downlink && connection.downlink > 1)) {
      return 'medium';
    } else {
      return 'slow';
    }
  }

  // Fallback: measure actual speed
  try {
    const start = performance.now();
    const response = await fetch('/api/ping', { method: 'HEAD', cache: 'no-store' });
    const end = performance.now();
    const latency = end - start;

    if (latency < 100) return 'fast';
    if (latency < 500) return 'medium';
    return 'slow';
  } catch {
    return 'medium';
  }
}

/**
 * Run performance benchmark
 */
async function runBenchmark(): Promise<number> {
  if (typeof window === 'undefined') return 50;

  const scores: number[] = [];

  // CPU benchmark: array operations
  const cpuStart = performance.now();
  const arr = new Array(100000).fill(0).map((_, i) => Math.sin(i) * Math.cos(i));
  arr.sort((a, b) => a - b);
  const cpuTime = performance.now() - cpuStart;
  const cpuScore = Math.min(100, Math.max(0, 100 - (cpuTime / 10)));
  scores.push(cpuScore);

  // Memory benchmark: allocation speed
  const memStart = performance.now();
  const chunks: ArrayBuffer[] = [];
  try {
    for (let i = 0; i < 10; i++) {
      chunks.push(new ArrayBuffer(1024 * 1024)); // 1MB each
    }
  } catch {
    // Memory limited device
    scores.push(30);
  }
  const memTime = performance.now() - memStart;
  const memScore = Math.min(100, Math.max(0, 100 - (memTime / 5)));
  scores.push(memScore);

  // Canvas benchmark: rendering speed
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const canvasStart = performance.now();
      for (let i = 0; i < 1000; i++) {
        ctx.fillStyle = `hsl(${i % 360}, 50%, 50%)`;
        ctx.fillRect(Math.random() * 256, Math.random() * 256, 10, 10);
      }
      const canvasTime = performance.now() - canvasStart;
      const canvasScore = Math.min(100, Math.max(0, 100 - (canvasTime / 5)));
      scores.push(canvasScore);
    }
  } catch {
    scores.push(50);
  }

  // Average all scores
  const avgScore = scores.reduce((a, b) => a + b, 0) / scores.length;
  return Math.round(avgScore);
}

/**
 * Detect battery optimization mode
 */
async function detectBatteryOptimized(): Promise<boolean> {
  if (typeof navigator === 'undefined') return false;

  try {
    const battery = await (navigator as Navigator & {
      getBattery?: () => Promise<{ charging: boolean; level: number }>;
    }).getBattery?.();

    if (battery) {
      // Consider optimized if not charging and battery < 20%
      return !battery.charging && battery.level < 0.2;
    }
  } catch {
    // Battery API not available
  }

  return false;
}

/**
 * Compute device coherence (Φ metric)
 */
function computeDeviceCoherence(calibration: Omit<DeviceCalibration, 'deviceCoherence' | 'calibratedAt'>): number {
  // Weight factors
  const performanceWeight = 0.4;
  const networkWeight = 0.3;
  const inputWeight = 0.2;
  const resolutionWeight = 0.1;

  // Performance contribution
  const perfContrib = (calibration.performanceScore / 100) * performanceWeight;

  // Network contribution
  const networkMap = { fast: 1.0, medium: 0.6, slow: 0.3 };
  const networkContrib = networkMap[calibration.networkSpeed] * networkWeight;

  // Input method contribution (more methods = higher coherence)
  const inputContrib = (calibration.inputMethods.length / 4) * inputWeight;

  // Resolution contribution (higher DPR = better quality)
  const dprNorm = Math.min(1.0, calibration.devicePixelRatio / 3);
  const resContrib = dprNorm * resolutionWeight;

  // Apply THETA_LOCK resonance factor
  const thetaRad = THETA_LOCK * Math.PI / 180;
  const resonanceFactor = Math.cos(thetaRad);

  const rawCoherence = perfContrib + networkContrib + inputContrib + resContrib;
  const coherence = rawCoherence * resonanceFactor;

  return Math.min(1.0, Math.max(0.0, coherence));
}

/**
 * Run full device calibration
 */
export async function runDeviceCalibration(): Promise<DeviceCalibration> {
  // Basic screen metrics
  const screenWidth = typeof window !== 'undefined' ? window.screen.width : 1920;
  const screenHeight = typeof window !== 'undefined' ? window.screen.height : 1080;
  const devicePixelRatio = typeof window !== 'undefined' ? window.devicePixelRatio : 1;

  // Input methods
  const inputMethods = detectInputMethods();

  // Network speed
  const networkSpeed = await detectNetworkSpeed();

  // Performance benchmark
  const performanceScore = await runBenchmark();

  // Battery status
  const batteryOptimized = await detectBatteryOptimized();

  // Build partial calibration
  const partial: Omit<DeviceCalibration, 'deviceCoherence' | 'calibratedAt'> = {
    screenWidth,
    screenHeight,
    devicePixelRatio,
    performanceScore,
    inputMethods,
    batteryOptimized,
    networkSpeed,
  };

  // Compute device coherence
  const deviceCoherence = computeDeviceCoherence(partial);

  return {
    ...partial,
    deviceCoherence,
    calibratedAt: new Date().toISOString(),
  };
}

/**
 * Get recommended settings based on calibration
 */
export function getRecommendedSettings(calibration: DeviceCalibration): {
  animationLevel: 'full' | 'reduced' | 'minimal';
  dataRefreshRate: number;  // ms
  chartResolution: 'high' | 'medium' | 'low';
  particleCount: number;
} {
  const score = calibration.performanceScore;

  if (score >= 80) {
    return {
      animationLevel: 'full',
      dataRefreshRate: 1000,
      chartResolution: 'high',
      particleCount: 500,
    };
  } else if (score >= 50) {
    return {
      animationLevel: 'reduced',
      dataRefreshRate: 5000,
      chartResolution: 'medium',
      particleCount: 200,
    };
  } else {
    return {
      animationLevel: 'minimal',
      dataRefreshRate: 10000,
      chartResolution: 'low',
      particleCount: 50,
    };
  }
}

/**
 * Format calibration for display
 */
export function formatCalibrationSummary(calibration: DeviceCalibration): string {
  const lines = [
    `Screen: ${calibration.screenWidth}x${calibration.screenHeight} @${calibration.devicePixelRatio}x`,
    `Performance: ${calibration.performanceScore}/100`,
    `Network: ${calibration.networkSpeed}`,
    `Input: ${calibration.inputMethods.join(', ')}`,
    `Device Coherence (Φ): ${calibration.deviceCoherence.toFixed(4)}`,
  ];

  if (calibration.batteryOptimized) {
    lines.push('Battery Saver: Active');
  }

  return lines.join('\n');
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
