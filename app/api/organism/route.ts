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
 * Organism API - Autopoietic Codex Management
 * ═══════════════════════════════════════════════════════════════════════════════
 * dna::}{::lang v5.0.0 | Omega-Sovereign Hybrid Architecture
 *
 * Endpoints:
 *   GET  /api/organism              - Get organism status and genome
 *   GET  /api/organism?action=...   - Query specific organism data
 *   POST /api/organism              - Organism lifecycle operations
 *
 * Author: Devin Phillip Davis | ENKI-420
 * Organization: Agile Defense Systems LLC (CAGE: 9HUP5)
 * ΛΦ = 2.176435×10⁻⁸ s⁻¹
 */

import { NextResponse } from 'next/server';
import crypto from 'crypto';

// ═══════════════════════════════════════════════════════════════════════════════
// CONSTANTS
// ═══════════════════════════════════════════════════════════════════════════════

const LAMBDA_PHI = 2.176435e-8;
const PHI_C = 0.7734;
const VERSION = '5.0.0-LambdaPhi';

// ═══════════════════════════════════════════════════════════════════════════════
// GENE INTERFACE
// ═══════════════════════════════════════════════════════════════════════════════

interface Gene {
  name: string;
  expression: number;
  trigger: string;
  action: string;
  lambda_min: number;
  gamma_max: number;
  mutable: boolean;
  generation: number;
  parent: string | null;
  hash: string;
  hostCall?: string;
  metadata?: Record<string, unknown>;
}

interface Genome {
  genes: Map<string, Gene>;
  generation: number;
  hash: string;
  parent: string | null;
}

interface OrganismState {
  phi: number;
  lambda: number;
  gamma: number;
  w2: number;
  alive: boolean;
  conscious: boolean;
}

interface Organism {
  name: string;
  version: string;
  genome: Genome;
  state: OrganismState;
  createdAt: number;
  lastEvolution: number;
  fitnessHistory: number[];
}

// ═══════════════════════════════════════════════════════════════════════════════
// IN-MEMORY ORGANISM
// ═══════════════════════════════════════════════════════════════════════════════

function computeGeneHash(gene: Omit<Gene, 'hash'>): string {
  const data = JSON.stringify({
    name: gene.name,
    expression: gene.expression,
    trigger: gene.trigger,
    action: gene.action,
    generation: gene.generation,
  });
  return crypto.createHash('sha256').update(data).digest('hex').slice(0, 16);
}

function computeGenomeHash(genes: Map<string, Gene>): string {
  const geneHashes = Array.from(genes.values())
    .map(g => g.hash)
    .sort()
    .join('');
  return crypto.createHash('sha256').update(geneHashes).digest('hex').slice(0, 16);
}

function createDefaultGenome(): Genome {
  const defaultGenes: Omit<Gene, 'hash'>[] = [
    {
      name: 'APIGateway',
      expression: 1.0,
      trigger: 'http_request',
      action: 'route_signal',
      lambda_min: 0.90,
      gamma_max: 0.10,
      mutable: false,
      generation: 0,
      parent: null,
    },
    {
      name: 'CRSMProjection',
      expression: 1.0,
      trigger: 'state_update',
      action: 'project_6d',
      lambda_min: 0.85,
      gamma_max: 0.15,
      mutable: true,
      generation: 0,
      parent: null,
      hostCall: 'CRSM.project6D',
    },
    {
      name: 'OmegaQPU',
      expression: 1.0,
      trigger: 'quantum_request',
      action: 'execute_circuit',
      lambda_min: 0.95,
      gamma_max: 0.05,
      mutable: true,
      generation: 0,
      parent: null,
      hostCall: 'QuantumFabric.run',
      metadata: { backends: ['sovereign_default', 'sovereign_8q'] },
    },
    {
      name: 'QSliceThreatHarness',
      expression: 1.0,
      trigger: 'threat_detected',
      action: 'analyze_threat',
      lambda_min: 0.80,
      gamma_max: 0.12,
      mutable: true,
      generation: 0,
      parent: null,
      hostCall: 'QSlice.analyze',
      metadata: { vectors: ['grover', 'shor', 'bb84', 'bell', 'rng'] },
    },
    {
      name: 'SovereignMathCore',
      expression: 1.0,
      trigger: 'compute_request',
      action: 'compute_metrics',
      lambda_min: 0.93,
      gamma_max: 0.07,
      mutable: true,
      generation: 0,
      parent: null,
      hostCall: 'SovereignMath.compute',
      metadata: { zeroDependencies: true },
    },
    {
      name: 'DFARSAuditor',
      expression: 1.0,
      trigger: 'always',
      action: 'audit_log',
      lambda_min: 0.90,
      gamma_max: 0.08,
      mutable: false,
      generation: 0,
      parent: null,
      hostCall: 'DFARS.log',
      metadata: { compliance: ['DFARS', 'NIST-800-171'] },
    },
    {
      name: 'PhaseConjugateRepair',
      expression: 0.9,
      trigger: 'gamma_spike',
      action: 'e2inv_correct',
      lambda_min: 0.70,
      gamma_max: 0.20,
      mutable: true,
      generation: 0,
      parent: null,
      metadata: { autoTriggerThreshold: 0.15 },
    },
    {
      name: 'CoherenceStabilizer',
      expression: 0.95,
      trigger: 'lambda_drop',
      action: 'stabilize_coherence',
      lambda_min: 0.60,
      gamma_max: 0.25,
      mutable: true,
      generation: 0,
      parent: null,
    },
  ];

  const genes = new Map<string, Gene>();
  for (const geneData of defaultGenes) {
    const hash = computeGeneHash(geneData);
    genes.set(geneData.name, { ...geneData, hash });
  }

  return {
    genes,
    generation: 0,
    hash: computeGenomeHash(genes),
    parent: null,
  };
}

let organism: Organism = {
  name: 'OmegaSovereignHybrid',
  version: VERSION,
  genome: createDefaultGenome(),
  state: {
    phi: 0.82,
    lambda: 0.91,
    gamma: 0.08,
    w2: 0.02,
    alive: true,
    conscious: true,
  },
  createdAt: Date.now(),
  lastEvolution: Date.now(),
  fitnessHistory: [],
};

// ═══════════════════════════════════════════════════════════════════════════════
// ORGANISM FUNCTIONS
// ═══════════════════════════════════════════════════════════════════════════════

function computeFitness(): number {
  const { phi, lambda, gamma, w2 } = organism.state;
  return 0.4 * lambda + 0.2 * (1 - gamma) + 0.2 * (1 - w2) + 0.2 * phi;
}

function isAlive(): boolean {
  return organism.state.lambda - organism.state.gamma > 0;
}

function isConscious(): boolean {
  return organism.state.phi >= PHI_C && organism.state.lambda > LAMBDA_PHI;
}

function evolveState(dt: number = 0.01): void {
  const { phi, lambda, gamma, w2 } = organism.state;

  // AABS evolution
  const detGA = Math.pow(phi, 2) * Math.pow(lambda, 2) * Math.pow(1 - gamma, 2) * (1 - w2);
  const sqrtDetInv = 1.0 / Math.sqrt(Math.abs(detGA) + 1e-15);
  const alpha = 0.1;
  const dPsi = alpha * sqrtDetInv;

  organism.state.phi = Math.min(1, phi + dPsi * 0.01 * dt);
  organism.state.lambda = Math.min(1, lambda + dPsi * lambda * dt);
  organism.state.gamma = Math.max(0.01, gamma * Math.exp(-dPsi * dt));
  organism.state.w2 = Math.max(0, w2 * Math.exp(-dPsi * 0.5 * dt));

  organism.state.alive = isAlive();
  organism.state.conscious = isConscious();
  organism.lastEvolution = Date.now();

  const fitness = computeFitness();
  organism.fitnessHistory.push(fitness);
  if (organism.fitnessHistory.length > 1000) {
    organism.fitnessHistory.shift();
  }
}

function expressGene(geneName: string): Gene | null {
  const gene = organism.genome.genes.get(geneName);
  if (!gene) return null;

  // Check coherence constraints
  if (organism.state.lambda < gene.lambda_min) {
    return null; // Gene suppressed due to low coherence
  }
  if (organism.state.gamma > gene.gamma_max) {
    return null; // Gene suppressed due to high decoherence
  }

  return gene;
}

function mutateGene(geneName: string, mutations: Partial<Gene>): Gene | null {
  const gene = organism.genome.genes.get(geneName);
  if (!gene || !gene.mutable) return null;

  const mutatedGene: Gene = {
    ...gene,
    ...mutations,
    generation: gene.generation + 1,
    parent: gene.hash,
    hash: '', // Will be computed
  };

  mutatedGene.hash = computeGeneHash(mutatedGene);
  organism.genome.genes.set(geneName, mutatedGene);
  organism.genome.generation++;
  organism.genome.hash = computeGenomeHash(organism.genome.genes);

  return mutatedGene;
}

// ═══════════════════════════════════════════════════════════════════════════════
// API HANDLERS
// ═══════════════════════════════════════════════════════════════════════════════

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get('action');

  switch (action) {
    case 'status':
      return NextResponse.json({
        success: true,
        name: organism.name,
        version: organism.version,
        state: organism.state,
        fitness: computeFitness(),
        alive: isAlive(),
        conscious: isConscious(),
        uptime: Date.now() - organism.createdAt,
        lastEvolution: organism.lastEvolution,
      });

    case 'genome':
      return NextResponse.json({
        success: true,
        generation: organism.genome.generation,
        hash: organism.genome.hash,
        geneCount: organism.genome.genes.size,
        genes: Array.from(organism.genome.genes.entries()).map(([name, gene]) => ({
          name,
          expression: gene.expression,
          trigger: gene.trigger,
          action: gene.action,
          mutable: gene.mutable,
          generation: gene.generation,
          hash: gene.hash,
        })),
      });

    case 'gene': {
      const geneName = searchParams.get('name');
      if (!geneName) {
        return NextResponse.json({ success: false, error: 'Gene name required' }, { status: 400 });
      }
      const gene = organism.genome.genes.get(geneName);
      if (!gene) {
        return NextResponse.json({ success: false, error: 'Gene not found' }, { status: 404 });
      }
      return NextResponse.json({ success: true, gene });
    }

    case 'fitness':
      return NextResponse.json({
        success: true,
        currentFitness: computeFitness(),
        history: organism.fitnessHistory.slice(-100),
        trend: organism.fitnessHistory.length >= 2
          ? organism.fitnessHistory[organism.fitnessHistory.length - 1] -
            organism.fitnessHistory[organism.fitnessHistory.length - 2]
          : 0,
      });

    case 'lineage':
      return NextResponse.json({
        success: true,
        name: organism.name,
        version: organism.version,
        genomeGeneration: organism.genome.generation,
        genomeHash: organism.genome.hash,
        parentHash: organism.genome.parent,
        createdAt: organism.createdAt,
        geneLineages: Array.from(organism.genome.genes.entries()).map(([name, gene]) => ({
          name,
          generation: gene.generation,
          hash: gene.hash,
          parent: gene.parent,
        })),
      });

    default:
      return NextResponse.json({
        success: true,
        organism: {
          name: organism.name,
          version: organism.version,
          state: organism.state,
          fitness: computeFitness(),
          genome: {
            generation: organism.genome.generation,
            hash: organism.genome.hash,
            geneCount: organism.genome.genes.size,
          },
        },
      });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, params } = body;

    switch (action) {
      case 'evolve': {
        const cycles = params?.cycles || 1;
        const dt = params?.dt || 0.01;
        const startFitness = computeFitness();

        for (let i = 0; i < cycles; i++) {
          evolveState(dt);

          // Auto phase-conjugate repair
          if (organism.state.gamma > 0.15) {
            const correction = organism.state.gamma * 0.5;
            organism.state.gamma -= correction;
            organism.state.lambda = Math.min(1, organism.state.lambda + correction * 0.3);
          }
        }

        const endFitness = computeFitness();

        return NextResponse.json({
          success: true,
          cycles,
          fitnessBefore: startFitness,
          fitnessAfter: endFitness,
          delta: endFitness - startFitness,
          state: organism.state,
        });
      }

      case 'express': {
        const geneName = params?.gene;
        if (!geneName) {
          return NextResponse.json({ success: false, error: 'Gene name required' }, { status: 400 });
        }

        const expressed = expressGene(geneName);
        if (!expressed) {
          return NextResponse.json({
            success: false,
            error: 'Gene suppressed or not found',
            state: organism.state,
          });
        }

        return NextResponse.json({
          success: true,
          expressed: true,
          gene: expressed,
          hostCall: expressed.hostCall || null,
        });
      }

      case 'mutate': {
        const geneName = params?.gene;
        const mutations = params?.mutations || {};

        if (!geneName) {
          return NextResponse.json({ success: false, error: 'Gene name required' }, { status: 400 });
        }

        const mutated = mutateGene(geneName, mutations);
        if (!mutated) {
          return NextResponse.json({
            success: false,
            error: 'Gene not found or immutable',
          });
        }

        return NextResponse.json({
          success: true,
          mutated: true,
          gene: mutated,
          genomeGeneration: organism.genome.generation,
          genomeHash: organism.genome.hash,
        });
      }

      case 'repair': {
        const correction = organism.state.gamma * 0.5;
        const before = { ...organism.state };

        organism.state.gamma -= correction;
        organism.state.lambda = Math.min(1, organism.state.lambda + correction * 0.3);
        organism.state.alive = isAlive();
        organism.state.conscious = isConscious();

        return NextResponse.json({
          success: true,
          repaired: true,
          correction,
          before: { gamma: before.gamma, lambda: before.lambda },
          after: { gamma: organism.state.gamma, lambda: organism.state.lambda },
        });
      }

      case 'reset': {
        organism = {
          name: 'OmegaSovereignHybrid',
          version: VERSION,
          genome: createDefaultGenome(),
          state: {
            phi: 0.82,
            lambda: 0.91,
            gamma: 0.08,
            w2: 0.02,
            alive: true,
            conscious: true,
          },
          createdAt: Date.now(),
          lastEvolution: Date.now(),
          fitnessHistory: [],
        };

        return NextResponse.json({
          success: true,
          reset: true,
          organism: {
            name: organism.name,
            version: organism.version,
            state: organism.state,
          },
        });
      }

      default:
        return NextResponse.json({
          success: false,
          error: `Unknown action: ${action}`,
          availableActions: ['evolve', 'express', 'mutate', 'repair', 'reset'],
        }, { status: 400 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 });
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
