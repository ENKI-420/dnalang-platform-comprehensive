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
 * CRSM Helix Channel - Neural Bus for Cross-Interface Sync
 * ═══════════════════════════════════════════════════════════════════════════════
 * dna::}{::lang v5.0.0 | Omega-Sovereign Hybrid Architecture
 *
 * The HelixChannel is the pub/sub neural bus that connects:
 * - Cockpit (GUI)
 * - TUI (Terminal)
 * - Web (Next.js)
 * - CLI (Scripts)
 *
 * It supports WebSocket for real-time sync and EventEmitter for local IPC.
 */

const EventEmitter = require('events');
const WebSocket = require('ws');
const CRSM = require('./constants');

// ═══════════════════════════════════════════════════════════════════════════════
// HELIX CHANNEL (LOCAL EVENT BUS)
// ═══════════════════════════════════════════════════════════════════════════════

class HelixChannel extends EventEmitter {
  constructor(config = {}) {
    super();
    this.setMaxListeners(100);

    this.name = config.name || 'helix-channel';
    this.subscribers = new Map();
    this.messageQueue = [];
    this.maxQueueSize = config.maxQueueSize || 1000;

    // State tracking
    this.lastState = null;
    this.stateVersion = 0;

    // Metrics
    this.metrics = {
      messagesPublished: 0,
      messagesDelivered: 0,
      subscriberCount: 0,
      uptime: Date.now()
    };
  }

  /**
   * Subscribe to a topic
   */
  subscribe(topic, callback, options = {}) {
    const subscriberId = `sub_${Date.now()}_${Math.random().toString(36).slice(2)}`;

    if (!this.subscribers.has(topic)) {
      this.subscribers.set(topic, new Map());
    }

    this.subscribers.get(topic).set(subscriberId, {
      callback,
      options,
      created: Date.now()
    });

    this.metrics.subscriberCount++;

    return {
      subscriberId,
      topic,
      unsubscribe: () => this.unsubscribe(topic, subscriberId)
    };
  }

  /**
   * Unsubscribe from a topic
   */
  unsubscribe(topic, subscriberId) {
    if (this.subscribers.has(topic)) {
      const removed = this.subscribers.get(topic).delete(subscriberId);
      if (removed) {
        this.metrics.subscriberCount--;
      }
      return removed;
    }
    return false;
  }

  /**
   * Publish a message to a topic
   */
  publish(topic, message, options = {}) {
    const envelope = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2)}`,
      topic,
      message,
      timestamp: Date.now(),
      version: ++this.stateVersion,
      source: options.source || 'local'
    };

    this.metrics.messagesPublished++;

    // Queue for replay if needed
    this.messageQueue.push(envelope);
    if (this.messageQueue.length > this.maxQueueSize) {
      this.messageQueue.shift();
    }

    // Deliver to subscribers
    if (this.subscribers.has(topic)) {
      this.subscribers.get(topic).forEach((sub, subId) => {
        try {
          sub.callback(envelope);
          this.metrics.messagesDelivered++;
        } catch (err) {
          this.emit('error', { subscriberId: subId, error: err });
        }
      });
    }

    // Also emit on EventEmitter
    this.emit(topic, envelope);
    this.emit('message', envelope);

    return envelope;
  }

  /**
   * Broadcast state update (special case for helix state)
   */
  broadcastState(state) {
    this.lastState = state;
    return this.publish('helix:state', state, { source: 'helix' });
  }

  /**
   * Get last known state
   */
  getLastState() {
    return this.lastState;
  }

  /**
   * Replay messages for a new subscriber
   */
  replay(topic, callback, since = 0) {
    const messages = this.messageQueue.filter(
      m => m.topic === topic && m.timestamp > since
    );
    messages.forEach(m => callback(m));
    return messages.length;
  }

  /**
   * Get channel metrics
   */
  getMetrics() {
    return {
      ...this.metrics,
      topics: Array.from(this.subscribers.keys()),
      queueSize: this.messageQueue.length,
      stateVersion: this.stateVersion,
      uptimeMs: Date.now() - this.metrics.uptime
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// HELIX CHANNEL SERVER (WebSocket)
// ═══════════════════════════════════════════════════════════════════════════════

class HelixChannelServer {
  constructor(config = {}) {
    this.port = config.port || 8853;
    this.channel = new HelixChannel(config);
    this.wss = null;
    this.clients = new Map();
  }

  /**
   * Start WebSocket server
   */
  start() {
    this.wss = new WebSocket.Server({ port: this.port });

    this.wss.on('connection', (ws, req) => {
      const clientId = `client_${Date.now()}_${Math.random().toString(36).slice(2)}`;

      this.clients.set(clientId, {
        ws,
        subscriptions: new Set(),
        connected: Date.now()
      });

      console.log(`[HelixChannel] Client connected: ${clientId}`);

      // Send current state on connect
      if (this.channel.lastState) {
        ws.send(JSON.stringify({
          type: 'state',
          data: this.channel.lastState
        }));
      }

      ws.on('message', (data) => {
        try {
          const msg = JSON.parse(data);
          this.handleClientMessage(clientId, msg);
        } catch (err) {
          ws.send(JSON.stringify({ type: 'error', error: err.message }));
        }
      });

      ws.on('close', () => {
        console.log(`[HelixChannel] Client disconnected: ${clientId}`);
        this.clients.delete(clientId);
      });

      ws.on('error', (err) => {
        console.error(`[HelixChannel] Client error: ${clientId}`, err);
      });
    });

    // Forward channel messages to all clients
    this.channel.on('message', (envelope) => {
      this.broadcast({
        type: 'message',
        ...envelope
      });
    });

    console.log(`[HelixChannel] Server started on port ${this.port}`);
    return this;
  }

  /**
   * Handle client message
   */
  handleClientMessage(clientId, msg) {
    const client = this.clients.get(clientId);
    if (!client) return;

    switch (msg.type) {
      case 'subscribe':
        client.subscriptions.add(msg.topic);
        client.ws.send(JSON.stringify({
          type: 'subscribed',
          topic: msg.topic
        }));
        break;

      case 'unsubscribe':
        client.subscriptions.delete(msg.topic);
        client.ws.send(JSON.stringify({
          type: 'unsubscribed',
          topic: msg.topic
        }));
        break;

      case 'publish':
        this.channel.publish(msg.topic, msg.message, {
          source: clientId
        });
        break;

      case 'getState':
        client.ws.send(JSON.stringify({
          type: 'state',
          data: this.channel.lastState
        }));
        break;

      case 'getMetrics':
        client.ws.send(JSON.stringify({
          type: 'metrics',
          data: this.channel.getMetrics()
        }));
        break;

      default:
        client.ws.send(JSON.stringify({
          type: 'error',
          error: `Unknown message type: ${msg.type}`
        }));
    }
  }

  /**
   * Broadcast to all connected clients
   */
  broadcast(data) {
    const json = JSON.stringify(data);
    this.clients.forEach((client, clientId) => {
      if (client.ws.readyState === WebSocket.OPEN) {
        // Check if client is subscribed to this topic
        if (!data.topic || client.subscriptions.has(data.topic) || client.subscriptions.has('*')) {
          client.ws.send(json);
        }
      }
    });
  }

  /**
   * Broadcast helix state
   */
  broadcastState(state) {
    this.channel.broadcastState(state);
  }

  /**
   * Stop server
   */
  stop() {
    if (this.wss) {
      this.wss.close();
      this.wss = null;
    }
    this.clients.clear();
    console.log('[HelixChannel] Server stopped');
  }

  /**
   * Get server status
   */
  getStatus() {
    return {
      port: this.port,
      running: !!this.wss,
      clientCount: this.clients.size,
      channelMetrics: this.channel.getMetrics()
    };
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// HELIX CHANNEL CLIENT (WebSocket)
// ═══════════════════════════════════════════════════════════════════════════════

class HelixChannelClient extends EventEmitter {
  constructor(config = {}) {
    super();

    this.url = config.url || `ws://localhost:${CRSM.PORTS.AETHER}`;
    this.ws = null;
    this.connected = false;
    this.reconnectInterval = config.reconnectInterval || 5000;
    this.subscriptions = new Set();
    this.pendingMessages = [];
  }

  /**
   * Connect to server
   */
  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.url);

      this.ws.on('open', () => {
        this.connected = true;
        console.log(`[HelixClient] Connected to ${this.url}`);

        // Re-subscribe
        this.subscriptions.forEach(topic => {
          this.ws.send(JSON.stringify({ type: 'subscribe', topic }));
        });

        // Flush pending messages
        this.pendingMessages.forEach(msg => {
          this.ws.send(JSON.stringify(msg));
        });
        this.pendingMessages = [];

        this.emit('connected');
        resolve(this);
      });

      this.ws.on('message', (data) => {
        try {
          const msg = JSON.parse(data);
          this.handleMessage(msg);
        } catch (err) {
          this.emit('error', err);
        }
      });

      this.ws.on('close', () => {
        this.connected = false;
        this.emit('disconnected');

        // Auto-reconnect
        setTimeout(() => this.connect(), this.reconnectInterval);
      });

      this.ws.on('error', (err) => {
        this.emit('error', err);
        reject(err);
      });
    });
  }

  /**
   * Handle server message
   */
  handleMessage(msg) {
    this.emit('message', msg);

    switch (msg.type) {
      case 'state':
        this.emit('state', msg.data);
        break;
      case 'message':
        this.emit(`topic:${msg.topic}`, msg);
        break;
      case 'metrics':
        this.emit('metrics', msg.data);
        break;
      case 'error':
        this.emit('error', new Error(msg.error));
        break;
    }
  }

  /**
   * Subscribe to topic
   */
  subscribe(topic) {
    this.subscriptions.add(topic);

    if (this.connected) {
      this.ws.send(JSON.stringify({ type: 'subscribe', topic }));
    }

    return this;
  }

  /**
   * Unsubscribe from topic
   */
  unsubscribe(topic) {
    this.subscriptions.delete(topic);

    if (this.connected) {
      this.ws.send(JSON.stringify({ type: 'unsubscribe', topic }));
    }

    return this;
  }

  /**
   * Publish message
   */
  publish(topic, message) {
    const msg = { type: 'publish', topic, message };

    if (this.connected) {
      this.ws.send(JSON.stringify(msg));
    } else {
      this.pendingMessages.push(msg);
    }

    return this;
  }

  /**
   * Request current state
   */
  getState() {
    if (this.connected) {
      this.ws.send(JSON.stringify({ type: 'getState' }));
    }
    return this;
  }

  /**
   * Disconnect
   */
  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.connected = false;
  }
}

module.exports = {
  HelixChannel,
  HelixChannelServer,
  HelixChannelClient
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
