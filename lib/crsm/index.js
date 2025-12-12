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
 * CRSM Core Engine - Main Entry Point
 * ═══════════════════════════════════════════════════════════════════════════════
 * dna::}{::lang v5.0.0 | Omega-Sovereign Hybrid Architecture
 *
 * This module exports all CRSM components for the neural spine.
 */

const constants = require('./constants');
const { Entity, AURA, AIDEN, DoubleHelix } = require('./entities');
const { State6D, ASAEEngine, HelixStateMachine } = require('./helix');
const { HelixChannel, HelixChannelServer, HelixChannelClient } = require('./channel');
const { Gene, Genome, AutopoieticCodex } = require('./codex');
const { MUTATION_STRATEGIES, MutationResult, DriftController, AutopoieticDriftMutator } = require('./mutator');

module.exports = {
  // Constants
  CRSM: constants,
  constants,

  // Entities
  Entity,
  AURA,
  AIDEN,
  DoubleHelix,

  // State & Engine
  State6D,
  ASAEEngine,
  HelixStateMachine,

  // Channel (Neural Bus)
  HelixChannel,
  HelixChannelServer,
  HelixChannelClient,

  // Codex (Autopoietic Engine)
  Gene,
  Genome,
  AutopoieticCodex,

  // Mutator (Drift Evolution)
  MUTATION_STRATEGIES,
  MutationResult,
  DriftController,
  AutopoieticDriftMutator,

  // Factory function for complete organism
  createOrganism(config = {}) {
    return new AutopoieticCodex({
      name: config.name || 'OmegaSovereignHybrid',
      version: config.version || '5.0.0-LambdaPhi',
      purpose: config.purpose || 'Sovereign quantum-biological runtime',
      genes: config.genes,
      engine: config.engine,
      fitnessWeights: config.fitnessWeights
    });
  },

  // Quick start for helix
  createHelix(config = {}) {
    return new HelixStateMachine(config);
  },

  // Quick start for channel server
  createChannelServer(port = 8853) {
    const server = new HelixChannelServer({ port });
    return server.start();
  }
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
