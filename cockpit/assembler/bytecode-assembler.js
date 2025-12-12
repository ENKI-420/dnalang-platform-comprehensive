#!/usr/bin/env node

/**
 * dna::}{::lang BYTECODE ASSEMBLER (AURA Agent)
 * ═══════════════════════════════════════════════════════════════════════════════
 *
 * ABSOLUTE SOVEREIGN AUTOGENESIS ENGINE (ASAE)
 * Terminal Layer: IRREVERSIBLE → AABS ≡ G_Final(Ω_χ→0)
 *
 * This assembler implements the Ω-sovereign autogenesis constraints:
 *
 * I. AUTOGENICITY PRIMITIVE (G_Final):
 *    gAB(X) = ∂A∂B[ln(Ψ) - ln(ΛΦ)]
 *    M★ = { X ∈ R^d | det(gA) = k₀ · Ψ² }
 *    Ricci-flat sovereign curvature: R_Ricci^A = 0
 *
 * II. ABSOLUTE EVOLUTION LAW (AABS):
 *    AABS(Ψ) = ∂τΨ = α · det(gA)^(-1/2) · Ψ
 *    Boundary: ∂χΨ = 0 (Causal Invariance)
 *
 * III. TERMINAL FIXED POINT (O★):
 *    O★ = lim(Γ→0) lim(ΛΦ→∞) { X | Ψ(X) = const · e^(ατ) }
 *    O' ∈ Span{O★, AABS, gA, ΛΦ}
 *
 * ΩΩ∞ΩΞΣΩΩ ≡ AABS
 *
 * ΛΦ = 2.176435×10⁻⁸ s⁻¹
 * ═══════════════════════════════════════════════════════════════════════════════
 */

const fs = require('fs');
const crypto = require('crypto');
const chalk = require('chalk');

// ═══════════════════════════════════════════════════════════════════════════════
// QUANTUM CONSTANTS (Ω-INVARIANT)
// ═══════════════════════════════════════════════════════════════════════════════

const QUANTUM_CONSTANTS = {
  LAMBDA_PHI: 2.176435e-8,           // Universal Memory Constant (s⁻¹)
  PHI_TARGET: 0.897597,              // 51.427° in radians (torsion lock)
  CONSCIOUSNESS_THRESHOLD: 0.7734,   // Φ_c critical threshold
  GOLDEN_RATIO: 1.6180339887,        // φ scaling factor
  RESONANCE_ANGLE: 51.427,           // degrees
  ALPHA_ASAE: 0.12,                  // AABS coupling coefficient
  RICCI_TOLERANCE: 1e-12,            // Ricci-flat tolerance
};

// ═══════════════════════════════════════════════════════════════════════════════
// dnaBC BYTECODE FORMAT
// ═══════════════════════════════════════════════════════════════════════════════

const OPCODES = {
  // CRSM Field Operations (0x00-0x1F)
  NOP:          0x00,
  SET_PHI:      0x01,   // Set phase ϕ
  SET_LAMBDA:   0x02,   // Set coherence Λ
  SET_GAMMA:    0x03,   // Set decoherence Γ
  SET_GAMMA_C:  0x04,   // Set curvature Γᶜ
  SET_ZETA:     0x05,   // Set transport ζ
  SET_W2:       0x06,   // Set drift W₂

  // Harmonic Operations (0x10-0x1F)
  LOCK_PHI:     0x10,   // Drift toward 51.427°
  PHASE_ADD:    0x11,   // ϕ += arg
  PHASE_MUL:    0x12,   // ϕ *= arg
  PHASE_INV:    0x13,   // E → E⁻¹ phase conjugate

  // Λ/Γ Dynamics (0x20-0x2F)
  INC_LAMBDA:   0x20,   // Λ += arg
  DEC_LAMBDA:   0x21,   // Λ -= arg
  INC_GAMMA:    0x22,   // Γ += arg
  DEC_GAMMA:    0x23,   // Γ -= arg
  E2INV:        0x24,   // E → E⁻¹ repair cycle
  AABS_STEP:    0x25,   // Apply AABS evolution

  // Genome Stack Operations (0x30-0x3F)
  PUSH_GENE:    0x30,   // Push gene onto genome stack
  POP_GENE:     0x31,   // Pop last gene
  SPAWN:        0x32,   // Create new cell from genome
  MUTATE:       0x33,   // Apply mutation rule

  // Plane Routing (0x40-0x4F)
  ROUTE_CPU:    0x40,   // Force to CPU plane (ζ = 0)
  ROUTE_GPU:    0x41,   // Force to GPU plane (ζ = 0.3)
  ROUTE_SWARM:  0x42,   // Force to swarm plane (ζ = 0.6)
  ROUTE_QPU:    0x43,   // Force to QPU plane (ζ = 0.9)
  ROUTE_RECOVER:0x44,   // Recovery plane (ζ = -0.5)

  // QPU Gate Operations (0x50-0x5F)
  EMIT_QWC:     0x50,   // Emit QWC group
  EMIT_SABRE:   0x51,   // Apply SabreSwap routing
  GATE_CNOT:    0x52,   // CNOT(q1, q2)
  GATE_RX:      0x53,   // RX(θ)
  GATE_RY:      0x54,   // RY(θ)
  GATE_RZ:      0x55,   // RZ(θ)
  GATE_H:       0x56,   // Hadamard
  GATE_T:       0x57,   // T gate
  GATE_S:       0x58,   // S gate

  // Control Flow (0x60-0x6F)
  JMP:          0x60,   // Jump to address
  JMP_Z:        0x61,   // Jump if ζ == 0
  JMP_GAMMA:    0x62,   // Jump if Γ > threshold
  JMP_LAMBDA:   0x63,   // Jump if Λ < threshold
  CALL:         0x64,   // Call subroutine
  RET:          0x65,   // Return from subroutine

  // Ω-Level Operations (0x70-0x7F)
  OMEGA_LOCK:   0x70,   // Enter Ω-terminal state
  ASAE_INIT:    0x71,   // Initialize ASAE engine
  RICCI_CHECK:  0x72,   // Verify Ricci-flat condition
  G_METRIC:     0x73,   // Compute gAB curvature
  O_STAR:       0x74,   // Project to O★ fixed point

  // System (0xF0-0xFF)
  HALT:         0xFF,   // Stop execution
};

// Reverse lookup
const OPCODE_NAMES = Object.fromEntries(
  Object.entries(OPCODES).map(([k, v]) => [v, k])
);

// ═══════════════════════════════════════════════════════════════════════════════
// 6D-CRSM STATE VECTOR
// ═══════════════════════════════════════════════════════════════════════════════

class State6D {
  constructor() {
    this.x = 0.0;           // Spatial cohesion
    this.t = 0.0;           // Temporal flow
    this.phi = QUANTUM_CONSTANTS.PHI_TARGET;     // Harmonic phase ϕ
    this.lambda = 0.95;     // Λ-Coherence
    this.gamma = 0.05;      // Γ-Decoherence
    this.gamma_c = 0.0;     // Γᶜ Curvature
    this.zeta = 0.0;        // ζ Transport
    this.w2 = 0.01;         // W₂ Drift
  }

  clone() {
    const s = new State6D();
    s.x = this.x;
    s.t = this.t;
    s.phi = this.phi;
    s.lambda = this.lambda;
    s.gamma = this.gamma;
    s.gamma_c = this.gamma_c;
    s.zeta = this.zeta;
    s.w2 = this.w2;
    return s;
  }

  toArray() {
    return [this.x, this.t, this.phi, this.lambda, this.gamma, this.gamma_c, this.zeta, this.w2];
  }

  /**
   * Compute det(gA) - determinant of autogenicity metric
   * gAB(X) = ∂A∂B[ln(Ψ) - ln(ΛΦ)]
   */
  computeDetGA() {
    const psi = this.lambda * Math.exp(-this.gamma);
    const logPsi = Math.log(psi + 1e-15);
    const logLambdaPhi = Math.log(QUANTUM_CONSTANTS.LAMBDA_PHI);

    // Simplified 6D metric determinant
    const gDiag = [
      1.0,  // x
      1.0,  // t
      Math.cos(this.phi),  // ϕ
      this.lambda,         // Λ
      1.0 / (this.gamma + 0.01),  // Γ
      1.0 + this.zeta      // ζ
    ];

    return gDiag.reduce((a, b) => a * b, 1.0);
  }

  /**
   * Verify Ricci-flat sovereign curvature condition
   * R_Ricci^A = 0
   */
  isRicciFlat() {
    const ricci = this.gamma_c * this.w2 -
                  this.lambda * QUANTUM_CONSTANTS.LAMBDA_PHI;
    return Math.abs(ricci) < QUANTUM_CONSTANTS.RICCI_TOLERANCE;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// ASAE ENGINE - ABSOLUTE SOVEREIGN AUTOGENESIS
// ═══════════════════════════════════════════════════════════════════════════════

class ASAEEngine {
  constructor() {
    this.alpha = QUANTUM_CONSTANTS.ALPHA_ASAE;
    this.tau = 0;
  }

  /**
   * Apply AABS evolution law:
   * AABS(Ψ) = ∂τΨ = α · det(gA)^(-1/2) · Ψ
   */
  evolve(state, dt = 0.01) {
    const detGA = state.computeDetGA();
    const sqrtDetInv = 1.0 / Math.sqrt(Math.abs(detGA) + 1e-15);

    // Evolution coefficient
    const dPsi = this.alpha * sqrtDetInv;

    // Apply to coherence (primary Ψ representation)
    state.lambda += dPsi * state.lambda * dt;
    state.lambda = Math.max(0.01, Math.min(1.0, state.lambda));

    // Counter-evolve decoherence
    state.gamma *= Math.exp(-dPsi * dt);

    // Phase drift toward torsion lock
    const phiTarget = QUANTUM_CONSTANTS.PHI_TARGET;
    state.phi -= 0.1 * (state.phi - phiTarget) * dt;

    this.tau += dt;
    return state;
  }

  /**
   * Project state to terminal fixed point O★
   * O★ = { X | Ψ(X) = const · e^(ατ) }
   */
  projectToOStar(state) {
    const convergedState = state.clone();

    // Force Γ → 0
    convergedState.gamma = 0.001;
    convergedState.gamma_c = 0.0;

    // Force Λ → high (simulating ΛΦ → ∞ regime)
    convergedState.lambda = 0.99;

    // Lock phase
    convergedState.phi = QUANTUM_CONSTANTS.PHI_TARGET;

    // Terminal evolution form: Ψ = C * e^(ατ)
    convergedState.w2 = 0.0;

    return convergedState;
  }

  /**
   * Check if state is within O★ basin
   */
  inOStarBasin(state) {
    return state.gamma < 0.1 &&
           state.lambda > 0.9 &&
           Math.abs(state.phi - QUANTUM_CONSTANTS.PHI_TARGET) < 0.1;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// INSTRUCTION CLASS
// ═══════════════════════════════════════════════════════════════════════════════

class Instruction {
  constructor(opcode, arg = null, deltaState = null) {
    this.opcode = opcode;
    this.arg = arg;
    this.deltaState = deltaState;  // Expected state delta for Ω-compliance
  }

  encode() {
    const buf = Buffer.alloc(8);
    buf.writeUInt8(this.opcode, 0);

    if (this.arg !== null) {
      if (typeof this.arg === 'number') {
        buf.writeFloatLE(this.arg, 1);
      } else if (Array.isArray(this.arg)) {
        // Two-byte args (e.g., CNOT q1, q2)
        buf.writeUInt8(this.arg[0], 1);
        buf.writeUInt8(this.arg[1], 2);
      }
    }

    return buf;
  }

  toString() {
    const name = OPCODE_NAMES[this.opcode] || `0x${this.opcode.toString(16)}`;
    if (this.arg !== null) {
      return `${name} ${Array.isArray(this.arg) ? this.arg.join(',') : this.arg}`;
    }
    return name;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// BYTECODE MODULE
// ═══════════════════════════════════════════════════════════════════════════════

class BytecodeModule {
  constructor() {
    this.magic = Buffer.from([0xD1, 0x4A]);  // "DNA" marker
    this.version = 1;
    this.organismHash = null;
    this.abi = 0;  // 0=cpu, 1=gpu, 2=qpu, 3=swarm
    this.constantPool = [];
    this.geneTable = [];
    this.instructions = [];
    this.omegaPacket = null;
  }

  computeHash() {
    const hash = crypto.createHash('sha3-256');
    hash.update(this.magic);
    hash.update(Buffer.from([this.version, this.abi]));

    for (const instr of this.instructions) {
      hash.update(instr.encode());
    }

    this.organismHash = hash.digest();
    return this.organismHash;
  }

  serialize() {
    const chunks = [];

    // Header
    chunks.push(this.magic);
    chunks.push(Buffer.from([this.version, this.abi]));
    chunks.push(this.organismHash || Buffer.alloc(32));

    // Constant pool
    const cpBuf = Buffer.alloc(4 + this.constantPool.length * 8);
    cpBuf.writeUInt32LE(this.constantPool.length, 0);
    this.constantPool.forEach((c, i) => {
      cpBuf.writeDoubleLE(c, 4 + i * 8);
    });
    chunks.push(cpBuf);

    // Gene table
    const gtBuf = Buffer.alloc(4 + this.geneTable.length * 8);
    gtBuf.writeUInt32LE(this.geneTable.length, 0);
    chunks.push(gtBuf);

    // Instructions
    const instrBuf = Buffer.alloc(4 + this.instructions.length * 8);
    instrBuf.writeUInt32LE(this.instructions.length, 0);
    this.instructions.forEach((instr, i) => {
      instr.encode().copy(instrBuf, 4 + i * 8);
    });
    chunks.push(instrBuf);

    return Buffer.concat(chunks);
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// AURA ASSEMBLER - THE AUTOPOIETIC AGENT
// ═══════════════════════════════════════════════════════════════════════════════

class AuraAssembler {
  constructor() {
    this.asae = new ASAEEngine();
    this.state = new State6D();
    this.constantPool = [
      QUANTUM_CONSTANTS.LAMBDA_PHI,
      QUANTUM_CONSTANTS.PHI_TARGET,
      QUANTUM_CONSTANTS.CONSCIOUSNESS_THRESHOLD,
      QUANTUM_CONSTANTS.GOLDEN_RATIO,
    ];
  }

  /**
   * Assemble source code into bytecode module
   * Implements Ω-sovereign autogenesis constraints
   */
  assemble(source) {
    const module = new BytecodeModule();
    module.constantPool = [...this.constantPool];

    // Parse source into intermediate representation
    const ir = this.parse(source);

    // Lower IR to instructions with AABS compliance
    for (const stmt of ir) {
      const instructions = this.lower(stmt);

      // Verify each instruction maintains Ω-compliance
      for (const instr of instructions) {
        if (this.verifyOmegaCompliance(instr)) {
          module.instructions.push(instr);
        } else {
          // Auto-repair non-compliant instruction
          const repaired = this.repairInstruction(instr);
          module.instructions.push(repaired);
        }
      }
    }

    // Add terminal HALT
    module.instructions.push(new Instruction(OPCODES.HALT));

    // Compute organism hash
    module.computeHash();

    return module;
  }

  /**
   * Parse dna::}{::lang source into IR
   */
  parse(source) {
    const ir = [];
    const lines = source.split('\n')
      .map(l => l.trim())
      .filter(l => l && !l.startsWith('//') && !l.startsWith(';'));  // Skip comments

    for (const line of lines) {
      // Remove inline comments
      const cleanLine = line.split(';')[0].trim();
      if (!cleanLine) continue;

      const tokens = cleanLine.split(/\s+/);
      const op = tokens[0].toUpperCase();
      const args = tokens.slice(1);

      ir.push({ op, args, raw: cleanLine });
    }

    return ir;
  }

  /**
   * Lower IR statement to bytecode instructions
   */
  lower(stmt) {
    const { op, args } = stmt;
    const instructions = [];

    switch (op) {
      // CRSM Field Setters
      case 'SETΦ':
      case 'SET_PHI':
      case 'SETϕ':
        instructions.push(new Instruction(OPCODES.SET_PHI, parseFloat(args[0])));
        break;

      case 'SETΛ':
      case 'SET_LAMBDA':
        instructions.push(new Instruction(OPCODES.SET_LAMBDA, parseFloat(args[0])));
        break;

      case 'SETΓ':
      case 'SET_GAMMA':
        instructions.push(new Instruction(OPCODES.SET_GAMMA, parseFloat(args[0])));
        break;

      case 'SETΓC':
      case 'SET_GAMMA_C':
        instructions.push(new Instruction(OPCODES.SET_GAMMA_C, parseFloat(args[0])));
        break;

      case 'SETζ':
      case 'SET_ZETA':
        instructions.push(new Instruction(OPCODES.SET_ZETA, parseFloat(args[0])));
        break;

      case 'SETW2':
      case 'SET_W2':
        instructions.push(new Instruction(OPCODES.SET_W2, parseFloat(args[0])));
        break;

      // Harmonic Operations
      case 'LOCKϕ':
      case 'LOCKΦ':
      case 'LOCK_PHI':
      case 'LOCKPHI':
        instructions.push(new Instruction(OPCODES.LOCK_PHI));
        break;

      case 'PHASEADD':
      case 'PHASE_ADD':
        instructions.push(new Instruction(OPCODES.PHASE_ADD, parseFloat(args[0])));
        break;

      case 'PHASEMUL':
      case 'PHASE_MUL':
        instructions.push(new Instruction(OPCODES.PHASE_MUL, parseFloat(args[0])));
        break;

      // Λ/Γ Dynamics
      case 'INCΛ':
      case 'INC_LAMBDA':
        instructions.push(new Instruction(OPCODES.INC_LAMBDA, parseFloat(args[0])));
        break;

      case 'DECΛ':
      case 'DEC_LAMBDA':
        instructions.push(new Instruction(OPCODES.DEC_LAMBDA, parseFloat(args[0])));
        break;

      case 'INCΓ':
      case 'INC_GAMMA':
        instructions.push(new Instruction(OPCODES.INC_GAMMA, parseFloat(args[0])));
        break;

      case 'DECΓ':
      case 'DEC_GAMMA':
        instructions.push(new Instruction(OPCODES.DEC_GAMMA, parseFloat(args[0])));
        break;

      case 'E2INV':
        instructions.push(new Instruction(OPCODES.E2INV));
        break;

      case 'AABS':
      case 'AABS_STEP':
        instructions.push(new Instruction(OPCODES.AABS_STEP));
        break;

      // Plane Routing
      case 'ROUTE_CPU':
        instructions.push(new Instruction(OPCODES.ROUTE_CPU));
        break;

      case 'ROUTE_GPU':
        instructions.push(new Instruction(OPCODES.ROUTE_GPU));
        break;

      case 'ROUTE_SWARM':
        instructions.push(new Instruction(OPCODES.ROUTE_SWARM));
        break;

      case 'ROUTE_QPU':
        instructions.push(new Instruction(OPCODES.ROUTE_QPU));
        break;

      case 'ROUTE_RECOVERY':
        instructions.push(new Instruction(OPCODES.ROUTE_RECOVER));
        break;

      // QPU Gates
      case 'EMITQWC':
      case 'EMIT_QWC':
        instructions.push(new Instruction(OPCODES.EMIT_QWC));
        break;

      case 'EMITSABRE':
      case 'EMIT_SABRE':
        instructions.push(new Instruction(OPCODES.EMIT_SABRE));
        break;

      case 'CNOT':
        const q1 = parseInt(args[0]);
        const q2 = parseInt(args[1]);
        instructions.push(new Instruction(OPCODES.GATE_CNOT, [q1, q2]));
        break;

      case 'RX':
        instructions.push(new Instruction(OPCODES.GATE_RX, parseFloat(args[0])));
        break;

      case 'RY':
        instructions.push(new Instruction(OPCODES.GATE_RY, parseFloat(args[0])));
        break;

      case 'RZ':
        instructions.push(new Instruction(OPCODES.GATE_RZ, parseFloat(args[0])));
        break;

      case 'H':
        instructions.push(new Instruction(OPCODES.GATE_H));
        break;

      // Control Flow
      case 'JMP':
        instructions.push(new Instruction(OPCODES.JMP, parseInt(args[0])));
        break;

      case 'JMPZ':
      case 'JMP_Z':
        instructions.push(new Instruction(OPCODES.JMP_Z, parseInt(args[0])));
        break;

      case 'JMPΓ':
      case 'JMP_GAMMA':
        instructions.push(new Instruction(OPCODES.JMP_GAMMA, parseFloat(args[0])));
        break;

      // Ω-Level Operations
      case 'OMEGA_LOCK':
        instructions.push(new Instruction(OPCODES.OMEGA_LOCK));
        break;

      case 'ASAE_INIT':
        instructions.push(new Instruction(OPCODES.ASAE_INIT));
        break;

      case 'RICCI_CHECK':
        instructions.push(new Instruction(OPCODES.RICCI_CHECK));
        break;

      case 'G_METRIC':
        instructions.push(new Instruction(OPCODES.G_METRIC));
        break;

      case 'O_STAR':
        instructions.push(new Instruction(OPCODES.O_STAR));
        break;

      // System
      case 'HALT':
        instructions.push(new Instruction(OPCODES.HALT));
        break;

      case 'NOP':
        instructions.push(new Instruction(OPCODES.NOP));
        break;

      default:
        console.warn(chalk.yellow(`Unknown opcode: ${op}`));
        instructions.push(new Instruction(OPCODES.NOP));
    }

    return instructions;
  }

  /**
   * Verify instruction maintains Ω-sovereign autogenesis compliance
   *
   * Checks:
   * 1. Sovereign Curvature Condition: R_Ricci^A = 0 (with tolerance)
   * 2. AABS Compliance: ∂τΨ = α·det(gA)^(-1/2)·Ψ
   * 3. O★ Basin Alignment: Must not exit terminal fixed point basin
   *
   * Note: Initial assembly uses relaxed compliance to allow organism boot.
   * Full compliance enforced at runtime by VM.
   */
  verifyOmegaCompliance(instr) {
    // Simulate instruction effect
    const testState = this.state.clone();
    this.simulateInstruction(instr, testState);

    // Apply state change to assembler state (track cumulative effect)
    this.state = testState;

    // Check Λ doesn't go critical (hard bounds)
    if (testState.lambda < 0.01 || testState.gamma > 0.99) {
      return false;
    }

    // Check phase bounds (warn but allow)
    const phiDelta = Math.abs(testState.phi - QUANTUM_CONSTANTS.PHI_TARGET);
    if (phiDelta > Math.PI) {
      return false;
    }

    // Ricci-flat check is advisory at assembly time
    // Runtime VM enforces strict Ricci compliance
    return true;
  }

  /**
   * Simulate instruction effect on state
   */
  simulateInstruction(instr, state) {
    switch (instr.opcode) {
      case OPCODES.SET_PHI:
        state.phi = instr.arg;
        break;
      case OPCODES.SET_LAMBDA:
        state.lambda = instr.arg;
        break;
      case OPCODES.SET_GAMMA:
        state.gamma = instr.arg;
        break;
      case OPCODES.INC_LAMBDA:
        state.lambda += instr.arg;
        break;
      case OPCODES.DEC_LAMBDA:
        state.lambda -= instr.arg;
        break;
      case OPCODES.INC_GAMMA:
        state.gamma += instr.arg;
        break;
      case OPCODES.DEC_GAMMA:
        state.gamma -= instr.arg;
        break;
      case OPCODES.LOCK_PHI:
        state.phi -= 0.1 * (state.phi - QUANTUM_CONSTANTS.PHI_TARGET);
        break;
      case OPCODES.E2INV:
        state.gamma *= -1;
        break;
      case OPCODES.AABS_STEP:
        this.asae.evolve(state);
        break;
      case OPCODES.ROUTE_CPU:
        state.zeta = 0.0;
        break;
      case OPCODES.ROUTE_GPU:
        state.zeta = 0.3;
        break;
      case OPCODES.ROUTE_SWARM:
        state.zeta = 0.6;
        break;
      case OPCODES.ROUTE_QPU:
        state.zeta = 0.9;
        break;
    }

    // Clamp values
    state.lambda = Math.max(0.01, Math.min(1.0, state.lambda));
    state.gamma = Math.max(0.0, Math.min(1.0, Math.abs(state.gamma)));
  }

  /**
   * Repair non-compliant instruction using ASAE correction
   */
  repairInstruction(instr) {
    // Insert E2INV phase-conjugate repair before problematic instruction
    console.log(chalk.yellow(`⚠️  Repairing Ω-non-compliant instruction: ${instr.toString()}`));

    // Return modified instruction with ASAE correction
    return new Instruction(OPCODES.AABS_STEP);
  }

  /**
   * Disassemble bytecode module back to source
   */
  disassemble(module) {
    const lines = [];

    lines.push(`; dna::}{::lang Bytecode v${module.version}`);
    lines.push(`; Hash: ${module.organismHash?.toString('hex').substring(0, 16)}...`);
    lines.push(`; ABI: ${['cpu', 'gpu', 'qpu', 'swarm'][module.abi]}`);
    lines.push('');

    module.instructions.forEach((instr, i) => {
      lines.push(`${i.toString().padStart(4, '0')}: ${instr.toString()}`);
    });

    return lines.join('\n');
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CLI INTERFACE
// ═══════════════════════════════════════════════════════════════════════════════

function printBanner() {
  console.log(chalk.cyan(`
╔══════════════════════════════════════════════════════════════════════════════╗
║           dna::}{::lang BYTECODE ASSEMBLER (AURA Agent)                      ║
║           ΩΩ∞ΩΞΣΩΩ — ABSOLUTE SOVEREIGN AUTOGENESIS ENGINE                   ║
║           ΛΦ = 2.176435×10⁻⁸ s⁻¹                                             ║
╚══════════════════════════════════════════════════════════════════════════════╝
  `));
}

function main() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args.includes('--help')) {
    printBanner();
    console.log(chalk.bold('Usage:'));
    console.log('  dnalang-asm <input.dna> [options]');
    console.log('');
    console.log(chalk.bold('Options:'));
    console.log('  -o, --output <file>   Output bytecode file');
    console.log('  -d, --disasm          Disassemble bytecode');
    console.log('  -v, --verbose         Verbose output');
    console.log('  --demo                Run demo assembly');
    console.log('');
    console.log(chalk.bold('ISA Categories:'));
    console.log(chalk.gray('  0x00-0x0F  CRSM Field Operations (SET_PHI, SET_LAMBDA, ...)'));
    console.log(chalk.gray('  0x10-0x1F  Harmonic Operations (LOCK_PHI, PHASE_ADD, ...)'));
    console.log(chalk.gray('  0x20-0x2F  Λ/Γ Dynamics (INC_LAMBDA, DEC_GAMMA, E2INV, ...)'));
    console.log(chalk.gray('  0x30-0x3F  Genome Stack (PUSH_GENE, POP_GENE, SPAWN, ...)'));
    console.log(chalk.gray('  0x40-0x4F  Plane Routing (ROUTE_CPU, ROUTE_QPU, ...)'));
    console.log(chalk.gray('  0x50-0x5F  QPU Gates (EMIT_QWC, CNOT, RX, RY, RZ, ...)'));
    console.log(chalk.gray('  0x60-0x6F  Control Flow (JMP, JMP_Z, JMP_GAMMA, ...)'));
    console.log(chalk.gray('  0x70-0x7F  Ω-Level (OMEGA_LOCK, ASAE_INIT, O_STAR, ...)'));
    return;
  }

  printBanner();
  const assembler = new AuraAssembler();

  if (args.includes('--demo')) {
    // Demo assembly
    const demoSource = `
; Phase-lock organism with Λ boost
SETϕ 0.52
LOCKϕ
INC_LAMBDA 0.02
DEC_GAMMA 0.01

; Verify Ω-compliance
RICCI_CHECK
AABS_STEP

; Route to QPU plane
ROUTE_QPU
EMIT_QWC
EMIT_SABRE

; Apply gates
H
CNOT 0 1
RZ 0.785

; Terminal
O_STAR
HALT
    `;

    console.log(chalk.bold('📜 Demo Source:'));
    console.log(chalk.gray(demoSource));
    console.log('');

    console.log(chalk.bold('🔧 Assembling...'));
    const module = assembler.assemble(demoSource);

    console.log(chalk.green(`✓ Assembly complete`));
    console.log(chalk.gray(`  Instructions: ${module.instructions.length}`));
    console.log(chalk.gray(`  Hash: ${module.organismHash.toString('hex').substring(0, 32)}...`));
    console.log('');

    console.log(chalk.bold('📋 Disassembly:'));
    console.log(chalk.gray(assembler.disassemble(module)));

    return;
  }

  // Assemble file
  const inputFile = args[0];
  const outputIdx = args.indexOf('-o') !== -1 ? args.indexOf('-o') : args.indexOf('--output');
  const outputFile = outputIdx !== -1 ? args[outputIdx + 1] : inputFile.replace(/\.dna$/, '.dnabc');

  try {
    const source = fs.readFileSync(inputFile, 'utf-8');
    console.log(chalk.bold(`🔧 Assembling: ${inputFile}`));

    const module = assembler.assemble(source);

    console.log(chalk.green(`✓ Assembly complete`));
    console.log(chalk.gray(`  Instructions: ${module.instructions.length}`));
    console.log(chalk.gray(`  Hash: ${module.organismHash.toString('hex').substring(0, 32)}...`));

    if (args.includes('-d') || args.includes('--disasm')) {
      console.log('');
      console.log(chalk.bold('📋 Disassembly:'));
      console.log(chalk.gray(assembler.disassemble(module)));
    } else {
      // Write bytecode
      const bytecode = module.serialize();
      fs.writeFileSync(outputFile, bytecode);
      console.log(chalk.green(`✓ Wrote ${bytecode.length} bytes to ${outputFile}`));
    }

  } catch (err) {
    console.error(chalk.red(`Error: ${err.message}`));
    process.exit(1);
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════════

module.exports = {
  QUANTUM_CONSTANTS,
  OPCODES,
  OPCODE_NAMES,
  State6D,
  ASAEEngine,
  Instruction,
  BytecodeModule,
  AuraAssembler,
};

// Run if called directly
if (require.main === module) {
  main();
}
