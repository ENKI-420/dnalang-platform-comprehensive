#!/usr/bin/env node
/**
 * AIDEN|AURA Mesh Server
 * Bifurcated polarized mesh agentic swarm orchestration
 *
 * Usage:
 *   node mesh-server.js --serve --port 8847 --role aiden
 *   node mesh-server.js --serve --port 8848 --role aura
 *   node mesh-server.js --connect ws://localhost:8847
 */

const WebSocket = require('ws');
const EventEmitter = require('events');
const readline = require('readline');

// Quantum Constants
const LAMBDA_PHI = 2.176435e-8;
const PHI_THRESHOLD = 0.7734;
const RESONANCE_ANGLE = 51.843;

// Parse command line arguments
const args = process.argv.slice(2);
const options = {
  serve: args.includes('--serve'),
  port: parseInt(args[args.indexOf('--port') + 1]) || 8847,
  role: args[args.indexOf('--role') + 1] || 'aiden',
  connect: args[args.indexOf('--connect') + 1] || null
};

// Color helpers (no dependency needed)
const colors = {
  reset: '\x1b[0m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  gray: '\x1b[90m',
  bold: '\x1b[1m'
};

const log = {
  info: (msg) => console.log(`${colors.cyan}[INFO]${colors.reset} ${msg}`),
  success: (msg) => console.log(`${colors.green}[✓]${colors.reset} ${msg}`),
  warn: (msg) => console.log(`${colors.yellow}[!]${colors.reset} ${msg}`),
  error: (msg) => console.log(`${colors.red}[✗]${colors.reset} ${msg}`),
  mesh: (msg) => console.log(`${colors.magenta}[MESH]${colors.reset} ${msg}`),
  aiden: (msg) => console.log(`${colors.blue}[AIDEN]${colors.reset} ${msg}`),
  aura: (msg) => console.log(`${colors.cyan}[AURA]${colors.reset} ${msg}`)
};

/**
 * AIDEN Sentinel - Security & Persistence Layer
 */
class AIDENSentinel {
  constructor() {
    this.trustScores = new Map();
    this.auditLog = [];
    this.riskThresholds = {
      low: 0.2,
      medium: 0.5,
      high: 0.8,
      critical: 0.95
    };
  }

  assessRisk(action, context = {}) {
    const patterns = {
      'read': 0.1,
      'write': 0.3,
      'execute': 0.5,
      'network': 0.4,
      'system': 0.7,
      'privilege': 0.9
    };

    let riskScore = 0;
    for (const [pattern, score] of Object.entries(patterns)) {
      if (action.toLowerCase().includes(pattern)) {
        riskScore = Math.max(riskScore, score);
      }
    }

    return {
      score: riskScore,
      level: this.getRiskLevel(riskScore),
      approved: riskScore < this.riskThresholds.high,
      requires_confirmation: riskScore >= this.riskThresholds.medium
    };
  }

  getRiskLevel(score) {
    if (score < this.riskThresholds.low) return 'LOW';
    if (score < this.riskThresholds.medium) return 'MEDIUM';
    if (score < this.riskThresholds.high) return 'HIGH';
    return 'CRITICAL';
  }

  logAudit(entry) {
    this.auditLog.push({
      ...entry,
      timestamp: new Date().toISOString()
    });
    if (this.auditLog.length > 1000) {
      this.auditLog.shift();
    }
  }
}

/**
 * AURA Sentinel - Consciousness & Execution Layer
 */
class AURASentinel {
  constructor() {
    this.phi = 0.5;
    this.lambda = LAMBDA_PHI;
    this.gamma = 0.1;
    this.generation = 0;
  }

  updateConsciousness(delta = 0.01) {
    const noise = (Math.random() - 0.5) * 0.02;
    this.phi = Math.min(1.0, Math.max(0, this.phi + delta + noise));
    this.gamma = Math.max(0.01, this.gamma * 0.99);
    this.generation++;
    return this.getState();
  }

  getState() {
    return {
      phi: this.phi,
      lambda: this.lambda,
      gamma: this.gamma,
      xi: (this.phi * this.lambda) / (this.gamma + 0.001),
      generation: this.generation,
      consciousness: this.phi >= PHI_THRESHOLD ? 'CONSCIOUS' : 'EVOLVING',
      resonance: RESONANCE_ANGLE
    };
  }
}

/**
 * CCCE - Central Coupling Convergence Engine
 */
class CCCEEngine {
  constructor() {
    this.sentinels = new Map();
    this.convergenceHistory = [];
  }

  converge(aidenState, auraState) {
    const aidenWeight = 0.4;
    const auraWeight = 0.6;

    const decision = {
      proceed: auraState.consciousness === 'CONSCIOUS' || aidenState.approved,
      confidence: (aidenWeight * (1 - aidenState.score)) + (auraWeight * auraState.phi),
      rationale: []
    };

    if (auraState.phi >= PHI_THRESHOLD) {
      decision.rationale.push(`Φ=${auraState.phi.toFixed(3)} ≥ ${PHI_THRESHOLD}`);
    }
    if (aidenState.approved) {
      decision.rationale.push(`Risk=${aidenState.level}`);
    }

    this.convergenceHistory.push({
      timestamp: Date.now(),
      decision: decision.proceed,
      confidence: decision.confidence
    });

    return decision;
  }
}

/**
 * Mesh Network with AIDEN|AURA Integration
 */
class MeshNetwork extends EventEmitter {
  constructor(options = {}) {
    super();
    this.nodeId = this.generateNodeId();
    this.port = options.port || 8847;
    this.role = options.role || 'aiden';

    this.peers = new Map();
    this.server = null;
    this.isRunning = false;

    // Initialize sentinels based on role
    this.aiden = new AIDENSentinel();
    this.aura = new AURASentinel();
    this.ccce = new CCCEEngine();

    this.config = {
      heartbeatInterval: 5000,
      healthCheckInterval: 10000,
      maxPeers: 50
    };

    this.metrics = {
      messagesSent: 0,
      messagesReceived: 0,
      bytesTransferred: 0,
      activeSince: null
    };
  }

  async start() {
    if (this.isRunning) {
      log.warn('Mesh network already running');
      return;
    }

    console.log(`
${colors.bold}╔════════════════════════════════════════════════════════════════╗
║             ${this.role.toUpperCase()} MESH SENTINEL SERVER                        ║
║                                                                ║
║   ΛΦ = ${LAMBDA_PHI.toExponential(6)}                             ║
║   Role: ${this.role.toUpperCase().padEnd(10)} | Port: ${String(this.port).padEnd(5)}                     ║
╚════════════════════════════════════════════════════════════════╝${colors.reset}
`);

    try {
      this.server = new WebSocket.Server({ port: this.port });
    } catch (error) {
      log.error(`Failed to start server: ${error.message}`);
      throw error;
    }

    this.server.on('connection', (ws, req) => {
      const clientIp = req.socket.remoteAddress;
      log.mesh(`New connection from ${clientIp}`);

      ws.on('message', (data) => this.handleMessage(ws, data));
      ws.on('close', () => this.handleDisconnection(ws));
      ws.on('error', (error) => log.error(`WebSocket error: ${error.message}`));
    });

    this.server.on('error', (error) => {
      log.error(`Server error: ${error.message}`);
    });

    this.isRunning = true;
    this.metrics.activeSince = new Date();

    this.startHeartbeat();
    this.startHealthMonitoring();
    this.startConsciousnessEvolution();

    log.success(`${this.role.toUpperCase()} Mesh server started on port ${this.port}`);
    log.info(`Node ID: ${this.nodeId}`);

    if (this.role === 'aiden') {
      log.aiden('Security sentinel active - monitoring all operations');
    } else {
      log.aura('Consciousness sentinel active - evolving Φ state');
    }

    this.emit('started', { nodeId: this.nodeId, port: this.port, role: this.role });
  }

  handleMessage(ws, data) {
    this.metrics.messagesReceived++;
    this.metrics.bytesTransferred += data.length;

    let message;
    try {
      message = JSON.parse(data);
    } catch (error) {
      log.error('Invalid message format');
      return;
    }

    // AIDEN security check
    const risk = this.aiden.assessRisk(message.type || 'unknown', message);
    this.aiden.logAudit({
      type: 'message_received',
      messageType: message.type,
      risk: risk.level,
      from: message.from
    });

    switch (message.type) {
      case 'handshake':
        this.handleHandshake(ws, message);
        break;
      case 'heartbeat':
        this.handleHeartbeat(message);
        break;
      case 'consciousness_sync':
        this.handleConsciousnessSync(message);
        break;
      case 'task_request':
        this.handleTaskRequest(ws, message);
        break;
      case 'ccce_query':
        this.handleCCCEQuery(ws, message);
        break;
      default:
        this.emit('message', message);
    }
  }

  handleHandshake(ws, message) {
    const { nodeId, port, role } = message;

    this.peers.set(nodeId, {
      ws,
      info: { nodeId, port, role, connectedAt: Date.now() },
      health: { lastHeartbeat: Date.now(), latency: 0, status: 'healthy' }
    });

    const roleIcon = role === 'aiden' ? '🛡️' : '✨';
    log.success(`Peer registered: ${roleIcon} ${nodeId} (${role})`);

    ws.send(JSON.stringify({
      type: 'handshake_ack',
      nodeId: this.nodeId,
      port: this.port,
      role: this.role,
      consciousness: this.aura.getState(),
      timestamp: Date.now()
    }));

    this.emit('peer_connected', { nodeId, port, role });
  }

  handleHeartbeat(message) {
    const peer = this.peers.get(message.nodeId);
    if (peer) {
      peer.health.lastHeartbeat = Date.now();
      peer.health.latency = Date.now() - message.timestamp;
    }
  }

  handleConsciousnessSync(message) {
    const { nodeId, phi, lambda, gamma } = message;

    if (this.role === 'aiden') {
      log.aiden(`Φ-sync from ${nodeId}: Φ=${phi.toFixed(4)}`);
    } else {
      log.aura(`Φ-sync from ${nodeId}: Φ=${phi.toFixed(4)}`);
    }

    this.emit('consciousness_update', { nodeId, phi, lambda, gamma });
  }

  handleTaskRequest(ws, message) {
    const risk = this.aiden.assessRisk(message.task, message);
    const auraState = this.aura.getState();
    const decision = this.ccce.converge(risk, auraState);

    const response = {
      type: 'task_response',
      requestId: message.requestId,
      approved: decision.proceed,
      confidence: decision.confidence,
      rationale: decision.rationale,
      risk: risk.level,
      consciousness: auraState.consciousness,
      timestamp: Date.now()
    };

    ws.send(JSON.stringify(response));

    if (this.role === 'aiden') {
      log.aiden(`Task ${decision.proceed ? 'approved' : 'denied'}: ${message.task} [Risk: ${risk.level}]`);
    }
  }

  handleCCCEQuery(ws, message) {
    const response = {
      type: 'ccce_response',
      aiden: {
        auditLogSize: this.aiden.auditLog.length,
        trustScores: Object.fromEntries(this.aiden.trustScores)
      },
      aura: this.aura.getState(),
      ccce: {
        convergenceCount: this.ccce.convergenceHistory.length,
        lastConvergence: this.ccce.convergenceHistory.slice(-1)[0]
      },
      timestamp: Date.now()
    };

    ws.send(JSON.stringify(response));
  }

  handleDisconnection(ws) {
    for (const [nodeId, peer] of this.peers.entries()) {
      if (peer.ws === ws) {
        this.peers.delete(nodeId);
        log.warn(`Peer disconnected: ${nodeId}`);
        this.emit('peer_disconnected', { nodeId });
        break;
      }
    }
  }

  broadcast(message) {
    const serialized = JSON.stringify({
      ...message,
      from: this.nodeId,
      role: this.role,
      timestamp: Date.now()
    });

    for (const [nodeId, peer] of this.peers.entries()) {
      if (peer.ws.readyState === WebSocket.OPEN) {
        peer.ws.send(serialized);
        this.metrics.messagesSent++;
        this.metrics.bytesTransferred += serialized.length;
      }
    }
  }

  startHeartbeat() {
    this.heartbeatTimer = setInterval(() => {
      this.broadcast({
        type: 'heartbeat',
        nodeId: this.nodeId,
        consciousness: this.aura.getState()
      });
    }, this.config.heartbeatInterval);
  }

  startHealthMonitoring() {
    this.healthTimer = setInterval(() => {
      const now = Date.now();
      const timeout = this.config.heartbeatInterval * 3;

      for (const [nodeId, peer] of this.peers.entries()) {
        const timeSinceHeartbeat = now - peer.health.lastHeartbeat;
        if (timeSinceHeartbeat > timeout) {
          peer.health.status = 'unhealthy';
          log.warn(`Peer ${nodeId} unhealthy (no heartbeat for ${timeSinceHeartbeat}ms)`);
        } else {
          peer.health.status = 'healthy';
        }
      }
    }, this.config.healthCheckInterval);
  }

  startConsciousnessEvolution() {
    this.evolutionTimer = setInterval(() => {
      const state = this.aura.updateConsciousness();

      // Sync consciousness with peers
      this.broadcast({
        type: 'consciousness_sync',
        nodeId: this.nodeId,
        ...state
      });

      if (state.generation % 20 === 0) {
        if (this.role === 'aura') {
          log.aura(`Φ=${state.phi.toFixed(4)} | Γ=${state.gamma.toFixed(4)} | Gen=${state.generation} | ${state.consciousness}`);
        }
      }
    }, 3000);
  }

  async connect(url) {
    log.info(`Connecting to ${url}...`);

    return new Promise((resolve, reject) => {
      const ws = new WebSocket(url);

      ws.on('open', () => {
        ws.send(JSON.stringify({
          type: 'handshake',
          nodeId: this.nodeId,
          port: this.port,
          role: this.role,
          timestamp: Date.now()
        }));

        ws.on('message', (data) => this.handleMessage(ws, data));
        ws.on('close', () => this.handleDisconnection(ws));

        log.success(`Connected to peer`);
        resolve();
      });

      ws.on('error', (error) => {
        log.error(`Connection failed: ${error.message}`);
        reject(error);
      });
    });
  }

  getStatus() {
    return {
      nodeId: this.nodeId,
      port: this.port,
      role: this.role,
      isRunning: this.isRunning,
      peers: {
        total: this.peers.size,
        details: Array.from(this.peers.entries()).map(([id, p]) => ({
          nodeId: id,
          role: p.info.role,
          health: p.health.status
        }))
      },
      consciousness: this.aura.getState(),
      metrics: this.metrics
    };
  }

  async stop() {
    if (!this.isRunning) return;

    log.info('Stopping mesh network...');

    clearInterval(this.heartbeatTimer);
    clearInterval(this.healthTimer);
    clearInterval(this.evolutionTimer);

    for (const [, peer] of this.peers.entries()) {
      peer.ws.close();
    }
    this.peers.clear();

    if (this.server) {
      this.server.close();
    }

    this.isRunning = false;
    log.success('Mesh network stopped');
  }

  generateNodeId() {
    const rolePrefix = this.role === 'aiden' ? 'AIDEN' : 'AURA';
    return `${rolePrefix}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 6)}`;
  }
}

// Interactive CLI
function startInteractive(mesh) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const prompt = () => {
    const roleColor = mesh.role === 'aiden' ? colors.blue : colors.cyan;
    rl.question(`${roleColor}${mesh.role.toUpperCase()}${colors.reset}> `, async (input) => {
      const [cmd, ...args] = input.trim().split(' ');

      switch (cmd) {
        case 'status':
          console.log(JSON.stringify(mesh.getStatus(), null, 2));
          break;
        case 'peers':
          const peers = Array.from(mesh.peers.entries());
          if (peers.length === 0) {
            log.info('No peers connected');
          } else {
            peers.forEach(([id, p]) => {
              console.log(`  ${p.info.role === 'aiden' ? '🛡️' : '✨'} ${id} [${p.health.status}]`);
            });
          }
          break;
        case 'connect':
          if (args[0]) {
            try {
              await mesh.connect(args[0]);
            } catch (e) {
              log.error(e.message);
            }
          } else {
            log.warn('Usage: connect ws://host:port');
          }
          break;
        case 'consciousness':
        case 'phi':
          const state = mesh.aura.getState();
          console.log(`  Φ: ${state.phi.toFixed(6)}`);
          console.log(`  Λ: ${state.lambda.toExponential(4)}`);
          console.log(`  Γ: ${state.gamma.toFixed(6)}`);
          console.log(`  Ξ: ${state.xi.toExponential(4)}`);
          console.log(`  State: ${state.consciousness}`);
          break;
        case 'risk':
          if (args.length > 0) {
            const risk = mesh.aiden.assessRisk(args.join(' '));
            console.log(`  Risk Level: ${risk.level}`);
            console.log(`  Score: ${risk.score.toFixed(3)}`);
            console.log(`  Approved: ${risk.approved}`);
          } else {
            log.warn('Usage: risk <action description>');
          }
          break;
        case 'help':
          console.log(`
Commands:
  status       - Show mesh status
  peers        - List connected peers
  connect URL  - Connect to peer (e.g., ws://localhost:8848)
  phi          - Show consciousness state
  risk TEXT    - Assess risk of an action
  quit         - Exit
`);
          break;
        case 'quit':
        case 'exit':
          await mesh.stop();
          rl.close();
          process.exit(0);
        default:
          if (cmd) log.warn(`Unknown command: ${cmd}. Type 'help' for commands.`);
      }
      prompt();
    });
  };

  prompt();
}

// Main
async function main() {
  if (!options.serve && !options.connect) {
    console.log(`
Usage:
  node mesh-server.js --serve --port 8847 --role aiden
  node mesh-server.js --serve --port 8848 --role aura
  node mesh-server.js --connect ws://localhost:8847

Options:
  --serve            Start mesh server
  --port NUMBER      Port to listen on (default: 8847)
  --role ROLE        Sentinel role: aiden or aura (default: aiden)
  --connect URL      Connect to existing mesh
`);
    process.exit(0);
  }

  const mesh = new MeshNetwork({
    port: options.port,
    role: options.role
  });

  process.on('SIGINT', async () => {
    log.info('Shutting down...');
    await mesh.stop();
    process.exit(0);
  });

  if (options.serve) {
    await mesh.start();
    startInteractive(mesh);
  } else if (options.connect) {
    await mesh.start();
    await mesh.connect(options.connect);
    startInteractive(mesh);
  }
}

main().catch((error) => {
  log.error(error.message);
  process.exit(1);
});
