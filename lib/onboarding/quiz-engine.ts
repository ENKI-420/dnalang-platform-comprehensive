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
 *  DNALang Personality Quiz Engine
 *  10-question quantum personality assessment for trading style mapping
 * ═══════════════════════════════════════════════════════════════════════════════
 */

import {
  PersonalityProfile,
  QuizResponse,
  computeConsciousnessMetrics,
  THETA_LOCK,
} from './preferences';

export interface QuizQuestion {
  id: string;
  question: string;
  description: string;
  options: {
    label: string;
    value: number;  // 0.0 to 1.0
  }[];
  category: 'risk' | 'speed' | 'pattern' | 'horizon' | 'diversity' | 'aura' | 'aiden';
}

/**
 * The 10 quantum personality assessment questions
 */
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'risk-1',
    question: 'How do you react to market volatility?',
    description: 'Measures your risk tolerance and emotional stability during market swings',
    category: 'risk',
    options: [
      { label: 'I prefer stable, predictable returns', value: 0.2 },
      { label: 'Some volatility is acceptable for growth', value: 0.4 },
      { label: 'I embrace volatility as opportunity', value: 0.7 },
      { label: 'High volatility excites me', value: 1.0 },
    ],
  },
  {
    id: 'risk-2',
    question: 'What percentage of your portfolio would you allocate to high-risk assets?',
    description: 'Determines your risk allocation preferences',
    category: 'risk',
    options: [
      { label: 'Less than 10%', value: 0.1 },
      { label: '10-25%', value: 0.35 },
      { label: '25-50%', value: 0.6 },
      { label: 'More than 50%', value: 0.9 },
    ],
  },
  {
    id: 'speed-1',
    question: 'How quickly do you make trading decisions?',
    description: 'Measures your decision-making speed (maps to Λ coherence)',
    category: 'speed',
    options: [
      { label: 'I research for days/weeks', value: 0.2 },
      { label: 'I take a few hours to decide', value: 0.4 },
      { label: 'I can decide within minutes', value: 0.7 },
      { label: 'I trade on instinct', value: 0.95 },
    ],
  },
  {
    id: 'speed-2',
    question: 'When a market opportunity appears, you:',
    description: 'Evaluates reaction time to opportunities',
    category: 'speed',
    options: [
      { label: 'Wait and analyze thoroughly', value: 0.2 },
      { label: 'Do quick research first', value: 0.45 },
      { label: 'Act quickly with basic checks', value: 0.7 },
      { label: 'Jump in immediately', value: 0.95 },
    ],
  },
  {
    id: 'pattern-1',
    question: 'How do you prefer to analyze investments?',
    description: 'Determines analytical style (intuitive vs systematic)',
    category: 'pattern',
    options: [
      { label: 'Pure intuition and gut feeling', value: 0.2 },
      { label: 'Mix of intuition and data', value: 0.45 },
      { label: 'Primarily technical analysis', value: 0.7 },
      { label: 'Quantitative models only', value: 0.95 },
    ],
  },
  {
    id: 'pattern-2',
    question: 'Which data do you value most?',
    description: 'Identifies preferred information sources',
    category: 'pattern',
    options: [
      { label: 'News and social sentiment', value: 0.3 },
      { label: 'Fundamental metrics (P/E, revenue)', value: 0.5 },
      { label: 'Chart patterns and indicators', value: 0.7 },
      { label: 'On-chain data and algorithms', value: 0.9 },
    ],
  },
  {
    id: 'horizon-1',
    question: 'What is your typical investment horizon?',
    description: 'Measures time preference (maps to temporal dimension τ)',
    category: 'horizon',
    options: [
      { label: 'Intraday (hours)', value: 0.15 },
      { label: 'Short-term (days to weeks)', value: 0.4 },
      { label: 'Medium-term (months)', value: 0.65 },
      { label: 'Long-term (years)', value: 0.95 },
    ],
  },
  {
    id: 'diversity-1',
    question: 'How many different assets do you typically hold?',
    description: 'Determines portfolio diversification preference',
    category: 'diversity',
    options: [
      { label: '1-3 focused positions', value: 0.2 },
      { label: '4-8 core holdings', value: 0.45 },
      { label: '9-20 diversified', value: 0.7 },
      { label: '20+ highly diversified', value: 0.95 },
    ],
  },
  {
    id: 'aura-1',
    question: 'Do you prefer to observe and analyze before acting?',
    description: 'AURA alignment: observation and consciousness integration',
    category: 'aura',
    options: [
      { label: 'I act first, analyze later', value: 0.15 },
      { label: 'Brief observation, then action', value: 0.4 },
      { label: 'Thorough observation before action', value: 0.7 },
      { label: 'Deep analysis is essential', value: 0.95 },
    ],
  },
  {
    id: 'aiden-1',
    question: 'How comfortable are you with automated execution?',
    description: 'AIDEN alignment: execution and optimization',
    category: 'aiden',
    options: [
      { label: 'I always execute manually', value: 0.2 },
      { label: 'Some automation with oversight', value: 0.45 },
      { label: 'Automated with manual overrides', value: 0.7 },
      { label: 'Fully automated trading', value: 0.95 },
    ],
  },
];

/**
 * Score a single category from responses
 */
function scoreCateogry(
  responses: QuizResponse[],
  category: QuizQuestion['category']
): number {
  const categoryQuestions = QUIZ_QUESTIONS.filter(q => q.category === category);
  const categoryResponses = responses.filter(r =>
    categoryQuestions.some(q => q.id === r.questionId)
  );

  if (categoryResponses.length === 0) return 0.5;

  const scores = categoryResponses.map(r => {
    const question = QUIZ_QUESTIONS.find(q => q.id === r.questionId);
    if (!question) return 0.5;
    return question.options[r.answer]?.value ?? 0.5;
  });

  return scores.reduce((a, b) => a + b, 0) / scores.length;
}

/**
 * Compute full personality profile from quiz responses
 */
export function computePersonalityProfile(responses: QuizResponse[]): PersonalityProfile {
  // Score each category
  const riskTolerance = scoreCateogry(responses, 'risk');
  const decisionSpeed = scoreCateogry(responses, 'speed');
  const patternRecognition = scoreCateogry(responses, 'pattern');
  const investmentHorizon = scoreCateogry(responses, 'horizon');
  const diversityPreference = scoreCateogry(responses, 'diversity');
  const auraAlignment = scoreCateogry(responses, 'aura');
  const aidenAlignment = scoreCateogry(responses, 'aiden');

  // Build partial profile
  const partial = {
    riskTolerance,
    decisionSpeed,
    patternRecognition,
    investmentHorizon,
    diversityPreference,
    auraAlignment,
    aidenAlignment,
    quizResponses: responses,
    completedAt: new Date().toISOString(),
  };

  // Compute consciousness metrics
  const consciousness = computeConsciousnessMetrics(partial);

  return {
    ...partial,
    ...consciousness,
  };
}

/**
 * Get trading style description from profile
 */
export function getTradingStyleDescription(profile: PersonalityProfile): {
  style: string;
  description: string;
  strengths: string[];
  recommendations: string[];
} {
  const { riskTolerance, decisionSpeed, patternRecognition, investmentHorizon } = profile;

  // Determine primary style
  let style = '';
  let description = '';
  const strengths: string[] = [];
  const recommendations: string[] = [];

  // Style determination
  if (riskTolerance > 0.7 && decisionSpeed > 0.7) {
    style = 'Aggressive Trader';
    description = 'You thrive in fast-paced markets and embrace volatility.';
    strengths.push('Quick decision-making', 'Opportunity recognition');
    recommendations.push('Set strict stop-losses', 'Use position sizing');
  } else if (riskTolerance < 0.4 && investmentHorizon > 0.7) {
    style = 'Conservative Investor';
    description = 'You prefer steady growth and long-term holdings.';
    strengths.push('Patience', 'Research discipline');
    recommendations.push('Consider dollar-cost averaging', 'Focus on fundamentals');
  } else if (patternRecognition > 0.7) {
    style = 'Technical Analyst';
    description = 'You rely on patterns and data-driven decisions.';
    strengths.push('Pattern recognition', 'Systematic approach');
    recommendations.push('Combine with fundamental analysis', 'Backtest strategies');
  } else if (profile.auraAlignment > 0.7) {
    style = 'Observant Strategist';
    description = 'You excel at market observation and timing.';
    strengths.push('Market awareness', 'Timing discipline');
    recommendations.push('Trust your analysis', 'Document your observations');
  } else if (profile.aidenAlignment > 0.7) {
    style = 'Automated Executor';
    description = 'You leverage automation for consistent execution.';
    strengths.push('Emotional discipline', 'Consistency');
    recommendations.push('Monitor automated systems', 'Regular strategy review');
  } else {
    style = 'Balanced Trader';
    description = 'You maintain a balanced approach across styles.';
    strengths.push('Adaptability', 'Balanced risk');
    recommendations.push('Develop specialty areas', 'Track performance by style');
  }

  return { style, description, strengths, recommendations };
}

/**
 * Get quantum avatar colors based on profile
 */
export function getAvatarColors(profile: PersonalityProfile): {
  primary: string;
  secondary: string;
  auraGlow: string;
  aidenGlow: string;
} {
  // Base colors
  const cyan = [0, 255, 246];    // AURA
  const magenta = [255, 0, 187]; // AIDEN

  // Blend based on alignment
  const auraWeight = profile.auraAlignment;
  const aidenWeight = profile.aidenAlignment;

  // Primary color: blend based on phi
  const phiFactor = profile.phi;
  const primary = `rgb(${Math.round(cyan[0] * phiFactor + magenta[0] * (1 - phiFactor))}, ${Math.round(cyan[1] * phiFactor + magenta[1] * (1 - phiFactor))}, ${Math.round(cyan[2] * phiFactor + magenta[2] * (1 - phiFactor))})`;

  // Secondary: inverse blend
  const secondary = `rgb(${Math.round(magenta[0] * phiFactor + cyan[0] * (1 - phiFactor))}, ${Math.round(magenta[1] * phiFactor + cyan[1] * (1 - phiFactor))}, ${Math.round(magenta[2] * phiFactor + cyan[2] * (1 - phiFactor))})`;

  // Glow intensities based on alignment
  const auraGlow = `rgba(0, 255, 246, ${auraWeight.toFixed(2)})`;
  const aidenGlow = `rgba(255, 0, 187, ${aidenWeight.toFixed(2)})`;

  return { primary, secondary, auraGlow, aidenGlow };
}

/**
 * Get quiz progress
 */
export function getQuizProgress(responses: QuizResponse[]): {
  completed: number;
  total: number;
  percentage: number;
} {
  const total = QUIZ_QUESTIONS.length;
  const completed = responses.length;
  const percentage = Math.round((completed / total) * 100);

  return { completed, total, percentage };
}

/**
 * Validate that all required questions are answered
 */
export function isQuizComplete(responses: QuizResponse[]): boolean {
  const answeredIds = new Set(responses.map(r => r.questionId));
  return QUIZ_QUESTIONS.every(q => answeredIds.has(q.id));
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
