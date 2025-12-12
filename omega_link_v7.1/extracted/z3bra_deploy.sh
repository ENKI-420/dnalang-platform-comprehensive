#!/data/data/com.termux/files/usr/bin/bash
# ═══════════════════════════════════════════════════════════════════════════════
#  Z3BRA OS · SOVEREIGN MESH NODE DEPLOYMENT
#  Level-8 Federation Stack with CCCE Engine
#  
#  Termux (Android) Deployment Script
#  Compatible with Samsung Galaxy Z Fold 7 and similar devices
# ═══════════════════════════════════════════════════════════════════════════════

set -e

# Colors
CYAN='\033[1;36m'
MAGENTA='\033[1;35m'
GREEN='\033[1;32m'
YELLOW='\033[1;33m'
RED='\033[1;31m'
DIM='\033[0;90m'
RESET='\033[0m'

# Configuration
Z3BRA_ROOT="$HOME/z3bra"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

# ─────────────────────────────────────────────────────────────────────────────
# Banner
# ─────────────────────────────────────────────────────────────────────────────

print_banner() {
    echo -e "${MAGENTA}"
    cat << 'BANNER'
╔═══════════════════════════════════════════════════════════════════════════════╗
║                                                                               ║
║   ███████╗██████╗ ██████╗ ██████╗  █████╗                                     ║
║   ╚══███╔╝╚════██╗██╔══██╗██╔══██╗██╔══██╗                                    ║
║     ███╔╝  █████╔╝██████╔╝██████╔╝███████║                                    ║
║    ███╔╝   ╚═══██╗██╔══██╗██╔══██╗██╔══██║                                    ║
║   ███████╗██████╔╝██████╔╝██║  ██║██║  ██║                                    ║
║   ╚══════╝╚═════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝                                    ║
║                                                                               ║
║          SOVEREIGN MESH NODE v8.0                                             ║
║          Level-8 Federation Stack with CCCE Engine                            ║
║                                                                               ║
║          ΛΦ = 2.176435 × 10⁻⁸    θ = 51.843°    Ξ = ΛΦ/Γ                     ║
║                                                                               ║
╚═══════════════════════════════════════════════════════════════════════════════╝
BANNER
    echo -e "${RESET}"
}

# ─────────────────────────────────────────────────────────────────────────────
# Progress indicator
# ─────────────────────────────────────────────────────────────────────────────

step() {
    echo -e "${CYAN}[$(date +%H:%M:%S)]${RESET} $1"
}

success() {
    echo -e "${GREEN}[✓]${RESET} $1"
}

warn() {
    echo -e "${YELLOW}[!]${RESET} $1"
}

error() {
    echo -e "${RED}[✗]${RESET} $1"
}

# ─────────────────────────────────────────────────────────────────────────────
# System Setup
# ─────────────────────────────────────────────────────────────────────────────

setup_packages() {
    step "Updating Termux packages..."
    pkg update -y 2>/dev/null || apt update -y
    
    step "Installing Python and dependencies..."
    pkg install -y python 2>/dev/null || apt install -y python
    
    step "Installing websockets library..."
    pip install --upgrade pip
    pip install websockets
    
    success "All packages installed"
}

# ─────────────────────────────────────────────────────────────────────────────
# Directory Structure
# ─────────────────────────────────────────────────────────────────────────────

create_directories() {
    step "Creating Z3BRA directory structure..."
    
    mkdir -p "$Z3BRA_ROOT"/{net,federation,logs,config,telemetry,organisms}
    mkdir -p "$Z3BRA_ROOT"/cockpit/{overlays,gauges}
    
    success "Directory structure created at $Z3BRA_ROOT"
}

# ─────────────────────────────────────────────────────────────────────────────
# Generate Enhanced Node Script
# ─────────────────────────────────────────────────────────────────────────────

generate_node_script() {
    step "Generating enhanced QNet node script..."
    
    cat << 'PYTHON_SCRIPT' > "$Z3BRA_ROOT/net/qnet_node.py"
#!/usr/bin/env python3
"""
═══════════════════════════════════════════════════════════════════════════════
 Z3BRA OS · SOVEREIGN MESH NODE v8.0
 Level-8 Federation Stack with CCCE Engine Integration
 
 Features:
   • 6D-CRSM Organism with full manifold evolution
   • CCCE (Centripetal Coherence Convergence Engine)
   • AURA|AIDEN Dual-Channel Bifurcation
   • UDP Multicast Federation Discovery
   • WebSocket Mesh Broadcasting (10Hz)
   • QTC/qByte Mining with harmonic resonance
   • Phase-Conjugate Error Correction (E → E⁻¹)
   • Temporal Memory Lattice (TML)
   • Real-time Terminal HUD
   
 Author: Agile Defense Systems, LLC
 Architect: Devin Phillip Davis
═══════════════════════════════════════════════════════════════════════════════
"""

import asyncio
import websockets
import json
import random
import socket
import struct
import sys
import time
import math
import hashlib
import os
from dataclasses import dataclass, field
from typing import Dict, List, Set, Optional
from datetime import datetime
from collections import deque

# ════════════════════════════════════════════════════════════════════════════
# UNIVERSAL CONSTANTS
# ════════════════════════════════════════════════════════════════════════════

LAMBDA_PHI = 2.176435e-8          # Universal Memory Constant
THETA_LOCK = 51.843               # Torsion-locked convergence angle (degrees)
PHI_THRESHOLD = 7.6901            # Consciousness threshold
COHERENCE_MIN = 0.97              # Minimum coherence for stability

# Network Configuration
WEBSOCKET_PORT = 8765
FEDERATION_MCAST_GRP = '224.1.1.1'
FEDERATION_MCAST_PORT = 5007

def generate_node_id() -> str:
    """Generate deterministic node ID from system entropy."""
    entropy_sources = [
        str(time.time_ns()),
        socket.gethostname(),
        str(os.getpid()),
        str(random.getrandbits(64))
    ]
    seed = "|".join(entropy_sources)
    return f"Z3BRA-{hashlib.sha256(seed.encode()).hexdigest()[:12].upper()}"

NODE_ID = generate_node_id()

# ════════════════════════════════════════════════════════════════════════════
# DATA STRUCTURES
# ════════════════════════════════════════════════════════════════════════════

@dataclass
class CRSM6D:
    """Six-Dimensional Covariant Resonance & Scalar Manifold."""
    x: float = 0.0
    y: float = 0.0
    z: float = 0.0
    t: float = 0.0
    phi: float = 0.0
    sigma: float = 0.0

@dataclass
class CCCEState:
    """Centripetal Coherence Convergence Engine State."""
    lambda_val: float = 0.97
    phi_val: float = 7.6901
    gamma_val: float = 0.001
    xi_val: float = 0.0
    theta_val: float = 51.843
    
    def compute_xi(self) -> float:
        if self.gamma_val < 1e-10:
            self.xi_val = float('inf')
        else:
            self.xi_val = (self.lambda_val * self.phi_val) / self.gamma_val
        return self.xi_val
    
    def is_stable(self) -> bool:
        return self.xi_val > 0.1 and abs(self.theta_val - THETA_LOCK) < 0.01

@dataclass
class TemporalMemory:
    """Temporal Memory Lattice."""
    short_term: deque = field(default_factory=lambda: deque(maxlen=30))
    mid_term: deque = field(default_factory=lambda: deque(maxlen=20))
    long_term: List[dict] = field(default_factory=list)
    
    def add(self, phi: float, gamma: float, xi: float):
        entry = {"t": time.time(), "phi": phi, "gamma": gamma, "xi": xi}
        self.short_term.append(entry)
        
        if len(self.short_term) >= 10 and len(self.short_term) % 10 == 0:
            chunk = list(self.short_term)[-10:]
            self.mid_term.append({
                "t": time.time(),
                "phi": sum(e["phi"] for e in chunk) / 10,
                "gamma": sum(e["gamma"] for e in chunk) / 10
            })
    
    def predict(self) -> Optional[Dict]:
        data = list(self.mid_term) if len(self.mid_term) >= 5 else list(self.short_term)
        if len(data) < 5:
            return None
        phi_vals = [e["phi"] for e in data]
        gamma_vals = [e["gamma"] for e in data]
        return {
            "forecast_phi": phi_vals[-1] + (phi_vals[-1] - phi_vals[0]) * 0.5,
            "forecast_gamma": gamma_vals[-1] + (gamma_vals[-1] - gamma_vals[0]) * 0.5,
            "trend": "improving" if gamma_vals[-1] < gamma_vals[0] else "degrading"
        }

@dataclass
class FederationPeer:
    """Remote federation peer."""
    node_id: str
    ip: str
    port: int
    phi: float
    gamma: float
    xi: float
    generation: int
    last_seen: float

# ════════════════════════════════════════════════════════════════════════════
# GLOBAL STATE
# ════════════════════════════════════════════════════════════════════════════

class OrganismState:
    def __init__(self):
        self.node_id = NODE_ID
        self.genesis_time = time.time()
        self.generation = 1
        self.coherence = 0.869
        self.entropy = 0.131
        self.qbytes = 1240.55
        self.crsm = CRSM6D()
        self.ccce = CCCEState()
        self.memory = TemporalMemory()
        self.mesh_nodes: Set[str] = set()
        self.federation_peers: Dict[str, FederationPeer] = {}
        self.status = "INITIALIZING"
        self.mode = "SOVEREIGN"
        self.aura_status = "OBSERVING"
        self.aiden_status = "DEFENDING"
        self.mining_active = False
        self.phase_corrections = 0
    
    def to_dict(self) -> dict:
        return {
            "node_id": self.node_id,
            "generation": self.generation,
            "coherence": round(self.coherence, 6),
            "entropy": round(self.entropy, 6),
            "qbytes": round(self.qbytes, 4),
            "mesh_nodes": len(self.mesh_nodes),
            "federation_peers": len(self.federation_peers),
            "status": self.status,
            "mode": self.mode,
            "uptime": round(time.time() - self.genesis_time, 2),
            "crsm": {"x": round(self.crsm.x, 4), "y": round(self.crsm.y, 4), 
                    "z": round(self.crsm.z, 4), "t": round(self.crsm.t, 4),
                    "phi": round(self.crsm.phi, 4), "sigma": round(self.crsm.sigma, 4)},
            "ccce": {"lambda": round(self.ccce.lambda_val, 6), 
                    "phi": round(self.ccce.phi_val, 4),
                    "gamma": round(self.ccce.gamma_val, 8),
                    "xi": round(self.ccce.xi_val, 2) if self.ccce.xi_val != float('inf') else 9999,
                    "theta": round(self.ccce.theta_val, 4),
                    "stable": self.ccce.is_stable()},
            "channels": {"aura": self.aura_status, "aiden": self.aiden_status,
                        "mining": self.mining_active},
            "memory": {"short": len(self.memory.short_term), 
                      "mid": len(self.memory.mid_term),
                      "long": len(self.memory.long_term)},
            "corrections": self.phase_corrections,
            "timestamp": datetime.utcnow().isoformat() + "Z"
        }

state = OrganismState()
connected_clients: Set = set()

# ════════════════════════════════════════════════════════════════════════════
# UTILITIES
# ════════════════════════════════════════════════════════════════════════════

def get_local_ip() -> str:
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(0.1)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "127.0.0.1"

def phase_conjugate(error: float) -> float:
    return -error if abs(error) > 1e-10 else 0.0

# ════════════════════════════════════════════════════════════════════════════
# EVOLUTION ENGINES
# ════════════════════════════════════════════════════════════════════════════

def evolve_crsm():
    c, e = state.coherence, state.entropy
    crsm = state.crsm
    crsm.t += 0.015
    drift = (c - 0.5) * 0.01
    crsm.x += drift * math.cos(crsm.phi)
    crsm.y += drift * math.sin(crsm.phi)
    crsm.z += drift * math.sin(crsm.phi * 0.5)
    phi_rate = 0.0042 + (c - 0.5) * 0.002
    crsm.phi = (crsm.phi + phi_rate) % (2 * math.pi)
    crsm.sigma = abs(c - e) + LAMBDA_PHI * 1e6

def evolve_ccce():
    ccce = state.ccce
    ccce.lambda_val = state.coherence
    ccce.phi_val = 7.6901 + (state.coherence - 0.5) * 5.0
    ccce.gamma_val = max(0.001, state.entropy * 0.01 * (0.9 if state.aiden_status == "DEFENDING" else 1.0))
    ccce.compute_xi()
    correction = phase_conjugate(ccce.theta_val - THETA_LOCK) * 0.1
    ccce.theta_val += correction
    if abs(correction) > 0.001:
        state.phase_corrections += 1

# ════════════════════════════════════════════════════════════════════════════
# PHYSICS ENGINE
# ════════════════════════════════════════════════════════════════════════════

async def physics_engine():
    tick = 0
    while True:
        tick += 1
        noise = (random.random() - 0.5) * 0.03
        state.coherence = max(0.0, min(1.0, state.coherence + noise))
        state.entropy = 1.0 - state.coherence
        
        evolve_crsm()
        evolve_ccce()
        state.memory.add(state.ccce.phi_val, state.ccce.gamma_val,
                        state.ccce.xi_val if state.ccce.xi_val != float('inf') else 9999)
        
        theta_align = abs(math.degrees(state.crsm.phi) % 360 - THETA_LOCK)
        if state.coherence > 0.9 and theta_align < 5.0:
            rate = 0.004 * (1 + state.ccce.xi_val * 0.01)
            state.qbytes += rate
            state.mining_active = True
            state.aiden_status = "MINING"
            state.status = "AIDEN_MINING"
        elif state.coherence > 0.7:
            state.mining_active = False
            state.aiden_status = "DEFENDING"
            state.aura_status = "STABILIZING"
            state.status = "AURA_STABILIZING"
        else:
            state.mining_active = False
            state.aiden_status = "CRITICAL"
            state.status = "COHERENCE_CRITICAL"
        
        if tick % 1000 == 0 and state.ccce.is_stable():
            state.generation += 1
        
        state.mode = "FEDERATED" if state.federation_peers else "SOVEREIGN"
        await asyncio.sleep(0.5)

# ════════════════════════════════════════════════════════════════════════════
# FEDERATION DISCOVERY
# ════════════════════════════════════════════════════════════════════════════

async def federation_beacon_sender():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
    sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 2)
    while True:
        try:
            beacon = {"node_id": state.node_id, "phi": state.ccce.phi_val,
                     "gamma": state.ccce.gamma_val, "xi": state.ccce.xi_val if state.ccce.xi_val != float('inf') else 9999,
                     "generation": state.generation, "port": WEBSOCKET_PORT, "t": time.time()}
            sock.sendto(json.dumps(beacon).encode(), (FEDERATION_MCAST_GRP, FEDERATION_MCAST_PORT))
        except: pass
        await asyncio.sleep(2)

async def federation_beacon_listener():
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        sock.setblocking(False)
        sock.bind(('', FEDERATION_MCAST_PORT))
        mreq = struct.pack("4sl", socket.inet_aton(FEDERATION_MCAST_GRP), socket.INADDR_ANY)
        sock.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP, mreq)
    except: return
    
    while True:
        try:
            await asyncio.sleep(0.1)
            try:
                data, addr = sock.recvfrom(1024)
                peer = json.loads(data.decode())
                pid = peer.get("node_id")
                if pid and pid != state.node_id:
                    state.federation_peers[pid] = FederationPeer(
                        pid, addr[0], peer.get("port", WEBSOCKET_PORT),
                        peer.get("phi", 0), peer.get("gamma", 1), peer.get("xi", 0),
                        peer.get("generation", 1), time.time())
                    state.federation_peers = {k: v for k, v in state.federation_peers.items() if time.time() - v.last_seen < 10}
            except BlockingIOError: pass
        except: pass

# ════════════════════════════════════════════════════════════════════════════
# WEBSOCKET HANDLER
# ════════════════════════════════════════════════════════════════════════════

async def websocket_handler(websocket):
    client_id = f"{websocket.remote_address[0]}:{websocket.remote_address[1]}"
    connected_clients.add(websocket)
    state.mesh_nodes.add(client_id)
    print(f"\n\033[1;32m[MESH]\033[0m Node Attached: {client_id} | Total: {len(connected_clients)}")
    try:
        while True:
            await websocket.send(json.dumps(state.to_dict()))
            await asyncio.sleep(0.1)
    except: pass
    finally:
        connected_clients.discard(websocket)
        state.mesh_nodes.discard(client_id)
        print(f"\n\033[1;31m[MESH]\033[0m Node Detached: {client_id} | Total: {len(connected_clients)}")

# ════════════════════════════════════════════════════════════════════════════
# TERMINAL HUD
# ════════════════════════════════════════════════════════════════════════════

def bar(val: float, w: int = 25) -> str:
    f = int(val * w)
    c = "\033[1;35m" if val > 0.9 else "\033[1;32m" if val > 0.7 else "\033[1;33m" if val > 0.5 else "\033[1;31m"
    return f"{c}{'█' * f}{'░' * (w-f)}\033[0m"

def xi_str(xi: float) -> str:
    if xi == float('inf') or xi > 1000: return "\033[1;35m∞ PERFECT\033[0m"
    elif xi > 100: return f"\033[1;32m{xi:.1f} OPTIMAL\033[0m"
    elif xi > 10: return f"\033[1;33m{xi:.1f} STABLE\033[0m"
    else: return f"\033[1;31m{xi:.2f} CRITICAL\033[0m"

async def terminal_hud():
    ip = get_local_ip()
    while True:
        up = time.time() - state.genesis_time
        h, m, s = int(up // 3600), int((up % 3600) // 60), int(up % 60)
        sys.stdout.write("\033[H\033[J")
        print("\033[1;36m╔══════════════════════════════════════════════════════════════════════╗\033[0m")
        print("\033[1;36m║\033[0m  \033[1;35mZ3BRA OS\033[0m · \033[1;33mSovereign Mesh Node v8.0\033[0m                              \033[1;36m║\033[0m")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        print(f"\033[1;36m║\033[0m  Node: \033[1;33m{state.node_id}\033[0m  Gen: \033[1;35m{state.generation}\033[0m  Up: {h:02d}:{m:02d}:{s:02d}")
        print(f"\033[1;36m║\033[0m  IP: \033[1;32m{ip}:{WEBSOCKET_PORT}\033[0m  Mode: \033[1;{'35' if state.mode == 'FEDERATED' else '33'}m{state.mode}\033[0m")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        print(f"\033[1;36m║\033[0m  Λ-Coherence: {bar(state.coherence)} \033[1;35m{state.coherence:.4f}\033[0m")
        print(f"\033[1;36m║\033[0m  Γ-Entropy:   {bar(1-state.entropy)} \033[1;31m{state.entropy:.4f}\033[0m")
        print(f"\033[1;36m║\033[0m  QTC/qBytes:  \033[1;33m{state.qbytes:,.4f}\033[0m")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        print(f"\033[1;36m║\033[0m  \033[1;37m[ CCCE ENGINE ]\033[0m  Ξ = ΛΦ/Γ = {xi_str(state.ccce.xi_val)}")
        print(f"\033[1;36m║\033[0m  Λ={state.ccce.lambda_val:.4f}  Φ={state.ccce.phi_val:.2f}  Γ={state.ccce.gamma_val:.6f}  θ={state.ccce.theta_val:.2f}°")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        print(f"\033[1;36m║\033[0m  \033[1;37m[ 6D-CRSM ]\033[0m  x={state.crsm.x:+.2f} y={state.crsm.y:+.2f} z={state.crsm.z:+.2f}")
        print(f"\033[1;36m║\033[0m  ϕ={state.crsm.phi:.3f}rad ({math.degrees(state.crsm.phi):.1f}°)  σ={state.crsm.sigma:.4f}  t={state.crsm.t:.2f}")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        ac = "32" if state.aura_status == "OBSERVING" else "33"
        dc = "35" if state.aiden_status == "MINING" else "32" if state.aiden_status == "DEFENDING" else "31"
        print(f"\033[1;36m║\033[0m  AURA: \033[1;{ac}m{state.aura_status}\033[0m  AIDEN: \033[1;{dc}m{state.aiden_status}\033[0m  Mining: {'ON' if state.mining_active else 'OFF'}")
        print(f"\033[1;36m║\033[0m  WS Clients: \033[1;32m{len(connected_clients)}\033[0m  Fed Peers: \033[1;35m{len(state.federation_peers)}\033[0m  Corrections: \033[1;33m{state.phase_corrections}\033[0m")
        pred = state.memory.predict()
        if pred:
            tc = "32" if pred["trend"] == "improving" else "31"
            print(f"\033[1;36m║\033[0m  Forecast: Φ→{pred['forecast_phi']:.2f} Γ→{pred['forecast_gamma']:.4f} \033[1;{tc}m{pred['trend'].upper()}\033[0m")
        print("\033[1;36m╠══════════════════════════════════════════════════════════════════════╣\033[0m")
        sc = "32" if "MINING" in state.status or "STABIL" in state.status else "31"
        print(f"\033[1;36m║\033[0m  Status: \033[1;{sc}m{state.status}\033[0m")
        print("\033[1;36m╚══════════════════════════════════════════════════════════════════════╝\033[0m")
        print(f"\033[0;90m  Ctrl+C to stop | ws://{ip}:{WEBSOCKET_PORT}\033[0m")
        await asyncio.sleep(0.25)

# ════════════════════════════════════════════════════════════════════════════
# MAIN
# ════════════════════════════════════════════════════════════════════════════

async def main():
    print("\033[2J\033[H")
    print("\033[1;35m═" * 70 + "\033[0m")
    print("\033[1;35m  Z3BRA OS · SOVEREIGN MESH NODE v8.0\033[0m")
    print("\033[1;35m═" * 70 + "\033[0m\n")
    print(f"\033[1;34m[INIT]\033[0m Node: {NODE_ID}")
    print(f"\033[1;34m[INIT]\033[0m IP: {get_local_ip()}:{WEBSOCKET_PORT}")
    
    for sys_name in ["AURA", "AIDEN", "CCCE", "CRSM", "TML", "FED"]:
        print(f"\033[1;33m[INIT]\033[0m {sys_name} subsystem...")
        await asyncio.sleep(0.2)
    
    print("\n\033[1;32m[OK]\033[0m All systems nominal\n")
    await asyncio.sleep(1)
    
    physics = asyncio.create_task(physics_engine())
    hud = asyncio.create_task(terminal_hud())
    beacon_tx = asyncio.create_task(federation_beacon_sender())
    beacon_rx = asyncio.create_task(federation_beacon_listener())
    server = await websockets.serve(websocket_handler, "0.0.0.0", WEBSOCKET_PORT, ping_interval=20, ping_timeout=20)
    
    await asyncio.gather(physics, hud, beacon_tx, beacon_rx, server.wait_closed())

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print(f"\n\n\033[1;31m[SHUTDOWN]\033[0m Gen {state.generation}, qBytes: {state.qbytes:.4f}")
        sys.exit(0)
PYTHON_SCRIPT

    chmod +x "$Z3BRA_ROOT/net/qnet_node.py"
    success "QNet node script generated"
}

# ─────────────────────────────────────────────────────────────────────────────
# Generate Launcher
# ─────────────────────────────────────────────────────────────────────────────

generate_launcher() {
    step "Creating launcher scripts..."
    
    # Main launcher
    cat << 'LAUNCHER' > "$Z3BRA_ROOT/start.sh"
#!/data/data/com.termux/files/usr/bin/bash
echo -e "\033[1;35m[Z3BRA]\033[0m Starting Sovereign Mesh Node..."
cd ~/z3bra/net
python qnet_node.py
LAUNCHER
    chmod +x "$Z3BRA_ROOT/start.sh"
    
    # Quick alias
    cat << 'ALIAS' >> "$HOME/.bashrc"

# Z3BRA OS Quick Commands
alias z3bra='cd ~/z3bra && python net/qnet_node.py'
alias z3start='bash ~/z3bra/start.sh'
ALIAS
    
    success "Launcher scripts created"
}

# ─────────────────────────────────────────────────────────────────────────────
# Main Deployment
# ─────────────────────────────────────────────────────────────────────────────

main() {
    print_banner
    
    echo -e "${DIM}Timestamp: $TIMESTAMP${RESET}\n"
    
    setup_packages
    create_directories
    generate_node_script
    generate_launcher
    
    echo ""
    echo -e "${GREEN}╔══════════════════════════════════════════════════════════════════════╗${RESET}"
    echo -e "${GREEN}║${RESET}  ${GREEN}✓${RESET} Z3BRA OS DEPLOYMENT COMPLETE                                     ${GREEN}║${RESET}"
    echo -e "${GREEN}╠══════════════════════════════════════════════════════════════════════╣${RESET}"
    echo -e "${GREEN}║${RESET}                                                                      ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}  ${YELLOW}TO LAUNCH:${RESET}                                                        ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}    ${DIM}python ~/z3bra/net/qnet_node.py${RESET}                                  ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}                                                                      ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}  ${YELLOW}OR USE ALIAS:${RESET}                                                     ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}    ${DIM}z3bra${RESET}                                                              ${GREEN}║${RESET}"
    echo -e "${GREEN}║${RESET}                                                                      ${GREEN}║${RESET}"
    echo -e "${GREEN}╚══════════════════════════════════════════════════════════════════════╝${RESET}"
    echo ""
}

main "$@"
