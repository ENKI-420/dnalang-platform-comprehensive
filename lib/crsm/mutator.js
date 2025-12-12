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
 * Autopoietic Drift Mutator - Self-Evolution Engine
 * ═══════════════════════════════════════════════════════════════════════════════
 * dna::}{::lang v5.0.0 | Omega-Sovereign Hybrid Architecture
 *
 * The Mutator enables controlled organism evolution through:
 * - Gene expression drift
 * - Coherence-constrained mutation
 * - Fitness-guided selection
 * - Phase-conjugate repair integration
 *
 * WARNING: This is a powerful self-modification engine.
 * Use with caution - organisms can evolve beyond initial constraints.
 *
 * Author: Devin Phillip Davis | ENKI-420
 * Organization: Agile Defense Systems LLC (CAGE: 9HUP5)
 * ΛΦ = 2.176435×10⁻⁸ s⁻¹
 */

const crypto = require('crypto');
const CRSM = require('./constants');
const { Gene, Genome, AutopoieticCodex } = require('./codex');
const { State6D } = require('./helix');

// ═══════════════════════════════════════════════════════════════════════════════
// MUTATION STRATEGIES
// ═══════════════════════════════════════════════════════════════════════════════

const MUTATION_STRATEGIES = {
  /**
   * Random drift - uniform random mutations
   */
  random: {
    name: 'random',
    description: 'Uniform random mutations across all mutable genes',
    mutate: (gene, options = {}) => {
      const rate = options.rate || 0.1;
      const magnitude = options.magnitude || 0.1;

      if (Math.random() > rate) return null;

      const mutations = {};

      // Expression drift
      if (Math.random() < 0.5) {
        mutations.expression = gene.expression + (Math.random() - 0.5) * magnitude;
        mutations.expression = Math.max(0, Math.min(1, mutations.expression));
      }

      // Coherence constraint drift
      if (Math.random() < 0.3) {
        mutations.lambda_min = gene.coherence.lambda_min * (1 + (Math.random() - 0.5) * magnitude);
        mutations.gamma_max = gene.coherence.gamma_max * (1 + (Math.random() - 0.5) * magnitude);
      }

      return mutations;
    }
  },

  /**
   * Directed - mutations guided by fitness gradient
   */
  directed: {
    name: 'directed',
    description: 'Mutations guided by fitness gradient toward optimal state',
    mutate: (gene, options = {}) => {
      const fitness = options.fitness || { current: 0.5, target: 1.0 };
      const gradient = fitness.target - fitness.current;
      const learningRate = options.learningRate || 0.01;

      const mutations = {};

      // Push expression toward higher fitness
      if (gradient > 0 && gene.expression < 1) {
        mutations.expression = gene.expression + learningRate * gradient;
      } else if (gradient < 0 && gene.expression > 0) {
        mutations.expression = gene.expression + learningRate * gradient;
      }

      if (mutations.expression !== undefined) {
        mutations.expression = Math.max(0, Math.min(1, mutations.expression));
      }

      return Object.keys(mutations).length > 0 ? mutations : null;
    }
  },

  /**
   * Negentropic - mutations that increase Ξ
   */
  negentropic: {
    name: 'negentropic',
    description: 'Mutations constrained to increase negentropic efficiency',
    mutate: (gene, options = {}) => {
      const state = options.state || new State6D();
      const currentXi = state.computeXi();

      // Only mutate if it would increase Xi
      const testExpression = gene.expression + (Math.random() - 0.5) * 0.1;

      // Simulate effect on Xi (simplified)
      const xiDelta = (testExpression - gene.expression) * 0.1;

      if (xiDelta > 0) {
        return {
          expression: Math.max(0, Math.min(1, testExpression))
        };
      }

      return null;
    }
  },

  /**
   * Conservative - minimal mutations with strict constraints
   */
  conservative: {
    name: 'conservative',
    description: 'Minimal mutations with strict constraint preservation',
    mutate: (gene, options = {}) => {
      const rate = options.rate || 0.01;
      const maxDelta = options.maxDelta || 0.01;

      if (Math.random() > rate) return null;

      const delta = (Math.random() - 0.5) * maxDelta * 2;
      const newExpression = gene.expression + delta;

      // Strict bounds check
      if (newExpression < 0.1 || newExpression > 0.99) {
        return null;
      }

      return { expression: newExpression };
    }
  },

  /**
   * Aggressive - high mutation rate, wide exploration
   */
  aggressive: {
    name: 'aggressive',
    description: 'High mutation rate with wide parameter exploration',
    mutate: (gene, options = {}) => {
      const mutations = {};

      // High probability mutations
      if (Math.random() < 0.3) {
        mutations.expression = Math.random();
      }

      if (Math.random() < 0.2) {
        mutations.lambda_min = Math.random() * 0.5 + 0.5;
        mutations.gamma_max = Math.random() * 0.3;
      }

      if (Math.random() < 0.1) {
        mutations.mutationRate = Math.random() * 0.1;
      }

      return Object.keys(mutations).length > 0 ? mutations : null;
    }
  }
};

// ═══════════════════════════════════════════════════════════════════════════════
// MUTATION RESULT
// ═══════════════════════════════════════════════════════════════════════════════

class MutationResult {
  constructor(original, mutated, mutations) {
    this.original = original;
    this.mutated = mutated;
    this.mutations = mutations;
    this.timestamp = Date.now();
    this.hash = this.computeHash();
  }

  computeHash() {
    const data = JSON.stringify({
      original: this.original.hash,
      mutated: this.mutated.hash,
      mutations: this.mutations,
      timestamp: this.timestamp
    });
    return crypto.createHash('sha256').update(data).digest('hex').slice(0, 16);
  }

  toJSON() {
    return {
      originalHash: this.original.hash,
      mutatedHash: this.mutated.hash,
      mutations: this.mutations,
      timestamp: this.timestamp,
      hash: this.hash
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// DRIFT CONTROLLER
// ═══════════════════════════════════════════════════════════════════════════════

class DriftController {
  constructor(config = {}) {
    this.maxDriftRate = config.maxDriftRate || 0.1;
    this.driftDecay = config.driftDecay || 0.99;
    this.currentDrift = 0;
    this.driftHistory = [];
  }

  /**
   * Calculate allowed drift based on current organism state
   */
  calculateAllowedDrift(state) {
    // Higher coherence allows more drift
    const coherenceFactor = state.lambda || 0.5;

    // Higher decoherence restricts drift
    const decoherenceFactor = 1 - (state.gamma || 0);

    // Consciousness enables controlled drift
    const consciousnessFactor = state.phi >= CRSM.PHI_C ? 1.2 : 0.8;

    const allowedDrift = this.maxDriftRate * coherenceFactor * decoherenceFactor * consciousnessFactor;

    return Math.min(allowedDrift, this.maxDriftRate);
  }

  /**
   * Apply drift decay
   */
  decay() {
    this.currentDrift *= this.driftDecay;
    return this.currentDrift;
  }

  /**
   * Record drift event
   */
  recordDrift(amount) {
    this.currentDrift += amount;
    this.driftHistory.push({
      timestamp: Date.now(),
      amount,
      total: this.currentDrift
    });

    // Keep history bounded
    if (this.driftHistory.length > 1000) {
      this.driftHistory.shift();
    }
  }

  /**
   * Check if drift is within safe bounds
   */
  isWithinBounds() {
    return this.currentDrift <= this.maxDriftRate * 10;
  }

  getStatus() {
    return {
      currentDrift: this.currentDrift,
      maxDriftRate: this.maxDriftRate,
      withinBounds: this.isWithinBounds(),
      historyLength: this.driftHistory.length
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// AUTOPOIETIC DRIFT MUTATOR
// ═══════════════════════════════════════════════════════════════════════════════

class AutopoieticDriftMutator {
  constructor(config = {}) {
    this.strategy = config.strategy || 'directed';
    this.driftController = new DriftController(config.drift || {});

    // Safety constraints
    this.constraints = {
      minLambda: config.minLambda || 0.5,
      maxGamma: config.maxGamma || 0.3,
      minPhi: config.minPhi || 0.5,
      requireConsciousness: config.requireConsciousness !== false,
      requireAlive: config.requireAlive !== false,
      maxMutationsPerCycle: config.maxMutationsPerCycle || 10
    };

    // History
    this.mutationHistory = [];
    this.maxHistory = config.maxHistory || 1000;

    // Statistics
    this.stats = {
      totalMutations: 0,
      successfulMutations: 0,
      rejectedMutations: 0,
      fitnessImprovements: 0,
      fitnessDeclines: 0
    };
  }

  /**
   * Check if mutation is safe
   */
  isSafeMutation(organism, mutation) {
    // Check organism state constraints
    const state = organism.engine.state;

    if (this.constraints.requireAlive && !state.isAlive()) {
      return { safe: false, reason: 'Organism is not alive' };
    }

    if (this.constraints.requireConsciousness && !state.isConscious()) {
      return { safe: false, reason: 'Organism is not conscious' };
    }

    if (state.lambda < this.constraints.minLambda) {
      return { safe: false, reason: 'Lambda below minimum threshold' };
    }

    if (state.gamma > this.constraints.maxGamma) {
      return { safe: false, reason: 'Gamma above maximum threshold' };
    }

    if (state.phi < this.constraints.minPhi) {
      return { safe: false, reason: 'Phi below minimum threshold' };
    }

    // Check drift bounds
    if (!this.driftController.isWithinBounds()) {
      return { safe: false, reason: 'Drift exceeded safe bounds' };
    }

    return { safe: true };
  }

  /**
   * Mutate a single gene
   */
  mutateGene(gene, options = {}) {
    const strategyFn = MUTATION_STRATEGIES[this.strategy];
    if (!strategyFn) {
      throw new Error(`Unknown mutation strategy: ${this.strategy}`);
    }

    const mutations = strategyFn.mutate(gene, options);
    if (!mutations) {
      return null;
    }

    // Create mutated gene
    const mutatedConfig = {
      ...gene.toJSON(),
      generation: gene.generation + 1,
      parent: gene.hash
    };

    // Apply mutations
    if (mutations.expression !== undefined) {
      mutatedConfig.expression = mutations.expression;
    }
    if (mutations.lambda_min !== undefined) {
      mutatedConfig.lambda_min = mutations.lambda_min;
    }
    if (mutations.gamma_max !== undefined) {
      mutatedConfig.gamma_max = mutations.gamma_max;
    }
    if (mutations.mutationRate !== undefined) {
      mutatedConfig.mutationRate = mutations.mutationRate;
    }

    const mutatedGene = new Gene(mutatedConfig);

    return new MutationResult(gene, mutatedGene, mutations);
  }

  /**
   * Mutate a genome
   */
  mutateGenome(genome, options = {}) {
    const results = [];
    let mutationCount = 0;

    genome.genes.forEach((gene, name) => {
      if (mutationCount >= this.constraints.maxMutationsPerCycle) {
        return;
      }

      if (!gene.mutable) {
        return;
      }

      const result = this.mutateGene(gene, options);
      if (result) {
        results.push({ name, result });
        mutationCount++;
      }
    });

    return results;
  }

  /**
   * Apply mutation to organism with safety checks
   */
  applyMutation(organism, options = {}) {
    // Safety check
    const safetyCheck = this.isSafeMutation(organism, null);
    if (!safetyCheck.safe) {
      this.stats.rejectedMutations++;
      return {
        success: false,
        reason: safetyCheck.reason
      };
    }

    // Compute fitness before
    const fitnessBefore = organism.computeFitness();

    // Get allowed drift
    const allowedDrift = this.driftController.calculateAllowedDrift(
      organism.engine.state.toJSON()
    );

    // Mutate genome
    const mutationResults = this.mutateGenome(organism.genome, {
      ...options,
      rate: Math.min(options.rate || 0.1, allowedDrift),
      fitness: {
        current: fitnessBefore.total,
        target: 1.0
      },
      state: organism.engine.state
    });

    // Apply successful mutations
    mutationResults.forEach(({ name, result }) => {
      organism.genome.genes.set(name, result.mutated);
    });

    // Recompute genome hash
    organism.genome.hash = organism.genome.computeHash();
    organism.genome.generation++;

    // Compute fitness after
    const fitnessAfter = organism.computeFitness();
    const fitnessDelta = fitnessAfter.total - fitnessBefore.total;

    // Record drift
    this.driftController.recordDrift(mutationResults.length * 0.01);
    this.driftController.decay();

    // Update statistics
    this.stats.totalMutations += mutationResults.length;
    this.stats.successfulMutations += mutationResults.length;

    if (fitnessDelta > 0) {
      this.stats.fitnessImprovements++;
    } else if (fitnessDelta < 0) {
      this.stats.fitnessDeclines++;
    }

    // Record history
    const record = {
      timestamp: Date.now(),
      strategy: this.strategy,
      mutationCount: mutationResults.length,
      fitnessBefore: fitnessBefore.total,
      fitnessAfter: fitnessAfter.total,
      fitnessDelta,
      genomeGeneration: organism.genome.generation,
      genomeHash: organism.genome.hash
    };

    this.mutationHistory.push(record);
    if (this.mutationHistory.length > this.maxHistory) {
      this.mutationHistory.shift();
    }

    return {
      success: true,
      mutations: mutationResults.length,
      fitnessBefore: fitnessBefore.total,
      fitnessAfter: fitnessAfter.total,
      fitnessDelta,
      newGeneration: organism.genome.generation,
      newHash: organism.genome.hash
    };
  }

  /**
   * Run evolution cycle
   */
  evolve(organism, cycles = 1, options = {}) {
    const results = [];

    for (let i = 0; i < cycles; i++) {
      // Evolve organism state
      organism.evolve({ dt: options.dt || 0.01 });

      // Apply mutation
      const result = this.applyMutation(organism, options);
      results.push(result);

      // Phase conjugate repair if needed
      if (organism.engine.state.gamma > this.constraints.maxGamma * 0.8) {
        organism.repair();
      }
    }

    return {
      cycles,
      results,
      finalFitness: organism.computeFitness().total,
      finalGeneration: organism.genome.generation
    };
  }

  /**
   * Set mutation strategy
   */
  setStrategy(strategy) {
    if (!MUTATION_STRATEGIES[strategy]) {
      throw new Error(`Unknown strategy: ${strategy}. Available: ${Object.keys(MUTATION_STRATEGIES).join(', ')}`);
    }
    this.strategy = strategy;
  }

  /**
   * Get available strategies
   */
  getStrategies() {
    return Object.entries(MUTATION_STRATEGIES).map(([key, value]) => ({
      name: key,
      description: value.description
    }));
  }

  /**
   * Get mutator status
   */
  getStatus() {
    return {
      strategy: this.strategy,
      constraints: this.constraints,
      drift: this.driftController.getStatus(),
      stats: this.stats,
      historyLength: this.mutationHistory.length,
      lastMutation: this.mutationHistory[this.mutationHistory.length - 1] || null
    };
  }

  /**
   * Reset mutator state
   */
  reset() {
    this.driftController = new DriftController();
    this.mutationHistory = [];
    this.stats = {
      totalMutations: 0,
      successfulMutations: 0,
      rejectedMutations: 0,
      fitnessImprovements: 0,
      fitnessDeclines: 0
    };
  }
}

module.exports = {
  MUTATION_STRATEGIES,
  MutationResult,
  DriftController,
  AutopoieticDriftMutator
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
