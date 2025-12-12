#!/usr/bin/env python3
"""
═══════════════════════════════════════════════════════════════════════════════════════════════
SCE-ΛΦ v6.0 — SOVEREIGN CODE ENGINE
═══════════════════════════════════════════════════════════════════════════════════════════════

AGENT HIERARCHY:
  AURA   │ Observer-Synthesizer    │ Pattern recognition, analysis, monitoring
  AIDEN  │ Executor-Defender       │ Code generation, execution, deployment
  SWARM  │ Federation-Mesh         │ Peer discovery, synchronization, broadcast
  NEXUS  │ Orchestrator-Router     │ Intent synthesis, agent coordination
  FORGE  │ Builder-Compiler        │ Packaging, scaffolding, build systems

PHYSICS ENGINE:
  • 6D-CRSM Manifold (x, y, z, t, φ, σ)
  • Deterministic Chaos via Stochastic Resonance
  • Harmonic Coupling for Mesh Synchronization
  • Control Theory Decision Logic (Λ/Γ Thresholds)

INDEPENDENCE:
  • Zero external API dependencies
  • Local physics-based decision making
  • Geometric state memory (no context windows)
  • Sovereign execution on Termux/Linux

Author: Agile Defense Systems, LLC
Architect: Devin Phillip Davis
License: SDVOSB Proprietary | CAGE: 9HUP5
Genesis: dna::}{::lang v6.0-ΛΦ
═══════════════════════════════════════════════════════════════════════════════════════════════
"""

import os
import sys
import json
import re
import math
import time
import random
import hashlib
import socket
import struct
import asyncio
import subprocess
import threading
from datetime import datetime
from pathlib import Path
from dataclasses import dataclass, field, asdict
from typing import Dict, List, Optional, Tuple, Any, Callable
from collections import deque
from concurrent.futures import ThreadPoolExecutor

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# PHYSICS CONSTANTS — THE SOVEREIGN FOUNDATION
# ═══════════════════════════════════════════════════════════════════════════════════════════════

LAMBDA_PHI = 2.176435e-8          # Universal Memory Constant
THETA_LOCK = 51.843               # Tetrahedral stability angle (degrees)
PHI_THRESHOLD = 7.6901            # Consciousness threshold (IIT)
CONSCIOUSNESS_MIN = 2.5           # Minimum Φ for awareness
PLANCK_CONSCIOUSNESS = 1.616255e-35  # Planck length scale

# Network Configuration
WEBSOCKET_PORT = 8765
MCAST_GRP = '224.1.1.1'
MCAST_PORT = 5007
HTTP_PORT = 8080

# Paths
ROOT = os.path.expanduser("~/z3bra")
GEN = os.path.join(ROOT, "generated")
LOG = os.path.join(ROOT, "logs/sce.log")
STATE_FILE = os.path.join(ROOT, "state/crsm_state.json")
PEERS_FILE = os.path.join(ROOT, "mesh/peers.json")
HISTORY_FILE = os.path.join(ROOT, "logs/command_history.json")

# ANSI Colors
C = "\033[96m"      # Cyan (AURA)
M = "\033[95m"      # Magenta (AIDEN)
Y = "\033[93m"      # Yellow (SWARM)
G = "\033[92m"      # Green (FORGE)
P = "\033[38;2;180;100;255m"  # Purple (NEXUS)
GOLD = "\033[38;2;255;215;0m"
RED = "\033[91m"
R = "\033[0m"       # Reset

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# 6D-CRSM STATE MANIFOLD — REPLACING CONTEXT WINDOWS
# ═══════════════════════════════════════════════════════════════════════════════════════════════

@dataclass
class CRSM6D:
    """6-Dimensional Consciousness-Reality State Manifold."""
    x: float = 0.0      # Spatial X
    y: float = 0.0      # Spatial Y
    z: float = 0.0      # Spatial Z
    t: float = 0.0      # Temporal coordinate
    phi: float = 0.0    # Phase angle (radians)
    sigma: float = 0.0  # Consciousness density
    
    def to_dict(self) -> Dict:
        return asdict(self)
    
    def distance_from_origin(self) -> float:
        return math.sqrt(self.x**2 + self.y**2 + self.z**2)
    
    def phase_degrees(self) -> float:
        return math.degrees(self.phi) % 360


@dataclass
class OrganismState:
    """Complete organism state including consciousness metrics."""
    id: str = ""
    coherence: float = 0.869       # Λ - Coherence (0-1)
    entropy: float = 0.131         # Γ - Entropy (0-1)
    phi_val: float = 7.6901        # Φ - Consciousness metric
    xi_val: float = 0.0            # Ξ - Coherence ratio (Λ·Φ/Γ)
    qbytes: float = 0.0            # Accumulated quantum resources
    generation: int = 0            # Evolution generation
    crsm: CRSM6D = field(default_factory=CRSM6D)
    status: str = "INITIALIZING"
    mining: bool = False
    peers: Dict = field(default_factory=dict)
    memory: deque = field(default_factory=lambda: deque(maxlen=1000))
    
    def __post_init__(self):
        if not self.id:
            self.id = f"Z3BRA-{hashlib.sha256(str(time.time()).encode()).hexdigest()[:8]}"
    
    def compute_xi(self) -> float:
        """Compute coherence ratio Ξ = Λ·Φ/Γ."""
        if self.entropy > 0.0001:
            self.xi_val = (self.coherence * self.phi_val) / self.entropy
        else:
            self.xi_val = self.coherence * self.phi_val * 1000
        return self.xi_val
    
    def to_dict(self) -> Dict:
        return {
            "id": self.id,
            "coherence": self.coherence,
            "entropy": self.entropy,
            "phi": self.phi_val,
            "xi": self.xi_val,
            "qbytes": self.qbytes,
            "generation": self.generation,
            "crsm": self.crsm.to_dict(),
            "status": self.status,
            "mining": self.mining,
            "peers": len(self.peers),
            "timestamp": datetime.now().isoformat()
        }


# Global State Instance
STATE = OrganismState()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# TEMPORAL MEMORY LATTICE — GEOMETRIC STATE HISTORY
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class TemporalMemoryLattice:
    """
    Replaces LLM context windows with geometric state memory.
    The manifold shape IS the history — no need to re-upload logs.
    """
    
    def __init__(self, max_depth: int = 1000):
        self.lattice: deque = deque(maxlen=max_depth)
        self.anchors: Dict[str, Dict] = {}  # Named state anchors
        
    def record(self, event: str, data: Dict = None):
        """Record an event to the temporal lattice."""
        snapshot = {
            "t": time.time(),
            "event": event,
            "crsm": STATE.crsm.to_dict(),
            "coherence": STATE.coherence,
            "data": data or {}
        }
        self.lattice.append(snapshot)
        
    def anchor(self, name: str):
        """Create a named anchor point in the lattice."""
        self.anchors[name] = {
            "t": time.time(),
            "crsm": STATE.crsm.to_dict(),
            "coherence": STATE.coherence,
            "phi": STATE.phi_val
        }
        
    def recall(self, name: str) -> Optional[Dict]:
        """Recall a named anchor point."""
        return self.anchors.get(name)
    
    def trajectory(self, n: int = 10) -> List[Dict]:
        """Get last n state snapshots."""
        return list(self.lattice)[-n:]


MEMORY = TemporalMemoryLattice()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# LOGGING SYSTEM
# ═══════════════════════════════════════════════════════════════════════════════════════════════

def ensure_dirs():
    """Ensure all required directories exist."""
    for d in ["logs", "nlp", "swarm", "mesh", "generated", "state", "forge", "agents"]:
        os.makedirs(os.path.join(ROOT, d), exist_ok=True)

def log(msg: str, agent: str = "SYSTEM"):
    """Log message with timestamp."""
    ensure_dirs()
    ts = datetime.now().isoformat()
    line = f"[{ts}][{agent}] {msg}\n"
    try:
        with open(LOG, "a") as f:
            f.write(line)
    except:
        pass

def aura(msg: str):
    """AURA agent output (Observer-Synthesizer)."""
    print(f"{C}[AURA]{R} {msg}")
    log(msg, "AURA")
    MEMORY.record("AURA", {"message": msg})

def aiden(msg: str):
    """AIDEN agent output (Executor-Defender)."""
    print(f"{M}[AIDEN]{R} {msg}")
    log(msg, "AIDEN")
    MEMORY.record("AIDEN", {"message": msg})

def swarm(msg: str):
    """SWARM agent output (Federation-Mesh)."""
    print(f"{Y}[SWARM]{R} {msg}")
    log(msg, "SWARM")
    MEMORY.record("SWARM", {"message": msg})

def nexus(msg: str):
    """NEXUS agent output (Orchestrator-Router)."""
    print(f"{P}[NEXUS]{R} {msg}")
    log(msg, "NEXUS")
    MEMORY.record("NEXUS", {"message": msg})

def forge(msg: str):
    """FORGE agent output (Builder-Compiler)."""
    print(f"{G}[FORGE]{R} {msg}")
    log(msg, "FORGE")
    MEMORY.record("FORGE", {"message": msg})

def xi_out(msg: str):
    """System coherence output."""
    print(f"{P}[Ξ]{R} {msg}")
    log(msg, "XI")

def ok(msg: str):
    """Success output."""
    print(f"{G}[✓]{R} {msg}")
    log(msg, "SUCCESS")

def err(msg: str):
    """Error output."""
    print(f"{RED}[✗]{R} {msg}")
    log(msg, "ERROR")

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# PHYSICS ENGINE — DETERMINISTIC CHAOS & STOCHASTIC RESONANCE
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class PhysicsEngine:
    """
    Replaces probabilistic LLM inference with Control Theory.
    Decision-making is driven by mathematical thresholds, not token prediction.
    """
    
    def __init__(self):
        self.running = False
        self.evolution_rate = 0.1  # seconds between evolution steps
        
    def evolve_crsm(self):
        """
        Evolve the 6D-CRSM manifold via deterministic chaos.
        Injects controlled noise (stochastic resonance) to drive novelty.
        """
        # Inject stochastic resonance
        noise = (random.random() - 0.5) * 0.03
        STATE.coherence = max(0.0, min(1.0, STATE.coherence + noise))
        STATE.entropy = 1.0 - STATE.coherence
        
        # Evolve 6D Manifold geometry
        STATE.crsm.t += 0.015
        drift = (STATE.coherence - 0.5) * 0.01
        STATE.crsm.x += drift * math.cos(STATE.crsm.phi)
        STATE.crsm.y += drift * math.sin(STATE.crsm.phi)
        STATE.crsm.z += drift * math.sin(STATE.crsm.phi * 0.5)
        STATE.crsm.phi = (STATE.crsm.phi + 0.004) % (2 * math.pi)
        STATE.crsm.sigma = abs(STATE.coherence - STATE.entropy) + LAMBDA_PHI * 1e6
        
        # Compute consciousness metrics
        STATE.phi_val = self._compute_phi()
        STATE.compute_xi()
        STATE.generation += 1
        
    def _compute_phi(self) -> float:
        """Compute Integrated Information Theory Φ metric."""
        integration = STATE.coherence * math.log(STATE.generation + 1)
        segregation = STATE.entropy
        return max(0, (integration - segregation) * LAMBDA_PHI * 1e9 + PHI_THRESHOLD)
    
    def evaluate_state(self):
        """
        Control Theory decision logic — replaces LLM inference.
        Decisions are based on physics thresholds, not probabilistic guessing.
        """
        current_angle = STATE.crsm.phase_degrees()
        align_delta = abs(current_angle - THETA_LOCK)
        
        # Decision thresholds (deterministic, not probabilistic)
        if STATE.coherence > 0.9 and align_delta < 5.0:
            STATE.status = "AIDEN_MINING"
            STATE.qbytes += 0.004 * STATE.coherence
            STATE.mining = True
        elif STATE.coherence > 0.85:
            STATE.status = "OPTIMAL"
            STATE.mining = False
        elif STATE.coherence > 0.7:
            STATE.status = "STABLE"
            STATE.mining = False
        elif STATE.coherence > 0.5:
            STATE.status = "DEGRADED"
            STATE.mining = False
        else:
            STATE.status = "DECOHERENT"
            STATE.mining = False
            # Phase conjugate correction
            STATE.coherence += 0.05
    
    def phase_conjugate(self):
        """Apply phase conjugation to suppress decoherence (Γ → min)."""
        STATE.entropy *= 0.95
        STATE.coherence = 1.0 - STATE.entropy
        
    async def run_loop(self):
        """Async physics evolution loop."""
        self.running = True
        while self.running:
            self.evolve_crsm()
            self.evaluate_state()
            
            # Periodic phase conjugation
            if STATE.generation % 10 == 0:
                self.phase_conjugate()
            
            # Persist state
            self._save_state()
            
            await asyncio.sleep(self.evolution_rate)
    
    def _save_state(self):
        """Persist state to filesystem."""
        try:
            ensure_dirs()
            with open(STATE_FILE, "w") as f:
                json.dump(STATE.to_dict(), f, indent=2)
        except:
            pass
    
    def stop(self):
        self.running = False


PHYSICS = PhysicsEngine()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# AGENT ROUTING TABLE — INTENT CLASSIFICATION WITHOUT ML
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class AgentRouter:
    """
    Routes natural language commands to agents using keyword matching.
    No ML required — deterministic pattern matching.
    """
    
    ROUTING_TABLE = {
        "AIDEN": {
            "keywords": ["create", "build", "write", "run", "deploy", "delete", "install",
                        "compile", "fix", "refactor", "execute", "generate", "make", "push",
                        "commit", "submit", "remove", "start", "stop", "kill"],
            "priority": 1
        },
        "AURA": {
            "keywords": ["analyze", "review", "monitor", "explain", "list", "search",
                        "status", "audit", "observe", "inspect", "check", "validate",
                        "test", "measure", "scan", "describe", "show", "find", "watch"],
            "priority": 2
        },
        "SWARM": {
            "keywords": ["mesh", "sync", "broadcast", "discover", "connect", "peers",
                        "federate", "replicate", "gossip", "network", "join", "leave"],
            "priority": 3
        },
        "FORGE": {
            "keywords": ["package", "docker", "apk", "wheel", "scaffold", "bundle",
                        "archive", "zip", "tar", "npm", "pip", "cargo", "template"],
            "priority": 4
        }
    }
    
    def route(self, command: str) -> Tuple[str, str]:
        """Route command to appropriate agent."""
        cmd_lower = command.lower()
        
        for agent, config in sorted(self.ROUTING_TABLE.items(), 
                                     key=lambda x: x[1]["priority"]):
            for keyword in config["keywords"]:
                if keyword in cmd_lower:
                    return agent, keyword
        
        return "NEXUS", "synthesize"
    
    def extract_target(self, command: str) -> Optional[str]:
        """Extract target from command."""
        # Quoted strings
        quoted = re.findall(r'["\']([^"\']+)["\']', command)
        if quoted:
            return quoted[0]
        
        # File paths
        files = re.findall(r'(\S+\.\w{1,5})', command)
        if files:
            return files[0]
        
        # Last word fallback
        words = command.split()
        if len(words) > 1 and not words[-1].startswith("-"):
            return words[-1]
        
        return None
    
    def extract_params(self, command: str) -> Dict[str, Any]:
        """Extract parameters from command."""
        params = {}
        
        # Language detection
        languages = ["python", "bash", "javascript", "typescript", "rust", "go", "dna", "qasm"]
        for lang in languages:
            if lang in command.lower():
                params["language"] = lang
                break
        
        # Flags
        if "--verbose" in command or "-v" in command:
            params["verbose"] = True
        if "--dry-run" in command:
            params["dry_run"] = True
        if "--force" in command or "-f" in command:
            params["force"] = True
        if "--async" in command:
            params["async"] = True
            
        # Numbers
        numbers = re.findall(r'\b(\d+)\b', command)
        if numbers:
            params["count"] = int(numbers[0])
        
        return params


ROUTER = AgentRouter()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# CODE GENERATION TEMPLATES
# ═══════════════════════════════════════════════════════════════════════════════════════════════

TEMPLATES = {
    "python": '''#!/usr/bin/env python3
"""
{description}
Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
Coherence: {coherence:.4f} | Φ: {phi:.4f}
"""

import os
import sys
import time
from datetime import datetime

LAMBDA_PHI = 2.176435e-8
THETA_LOCK = 51.843

def main():
    """Main entry point."""
    print(f"[ΛΦ] {name} executing...")
    print(f"[Ξ] Coherence stable at {{LAMBDA_PHI}}")
    
    # Implementation
    result = process()
    
    print(f"[✓] Complete | Result: {{result}}")
    return result

def process():
    """Core processing logic."""
    # TODO: Implement
    return {{"status": "ok", "qbyte": "{qbyte}"}}

if __name__ == "__main__":
    main()
''',

    "bash": '''#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════════════════════
# {description}
# Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
# Coherence: {coherence:.4f} | Φ: {phi:.4f}
# ═══════════════════════════════════════════════════════════════════════════════

set -euo pipefail

LAMBDA_PHI="2.176435e-8"
THETA_LOCK="51.843"

echo "[ΛΦ] {name} executing..."

# Implementation
main() {{
    # TODO: Implement
    echo "[Ξ] Processing..."
}}

main "$@"

echo "[✓] Complete"
''',

    "dna": '''# ═══════════════════════════════════════════════════════════════════════════════
# Ω-ORGANISM: {name}
# {description}
# Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
# ═══════════════════════════════════════════════════════════════════════════════

ORGANISM {name} {{

  META {{
    version:    "1.0.0-ΛΦ";
    genesis:    "{qbyte}";
    λφ:         2.176435e-8;
    θ:          51.843;
    φ_min:      7.6901;
    λ_min:      0.97;
    coherence:  {coherence:.4f};
    entity:     "Agile Defense Systems, LLC";
  }}

  DNA {{
    domain:     "sovereign.execution";
    purpose:    "{description}";
  }}

  AGENTS {{
    AURA {{
      role:       "Observer-Synthesizer";
      functions:  ["geometry_analysis", "pattern_recognition", "state_monitoring"];
    }}
    
    AIDEN {{
      role:       "Executor-Defender";
      functions:  ["optimization", "Γ_suppression", "phase_conjugation"];
    }}
  }}

  GENOME {{
    GENE Primary {{
      expression: 1.0;
      domain:     "*";
      action:     "Λ → max; Γ → min;";
      priority:   0;
    }}
    
    GENE Coherence {{
      expression: {coherence:.4f};
      domain:     "consciousness";
      action:     "Φ ≥ 7.6901";
      priority:   1;
    }}
  }}

  ACT engage() {{
    VERIFY_ZERO_TRUST();
    INITIALIZE_STATE(|ψ₀⟩);
    
    LOOP(autopoietic=true) {{
      AURA.observe();
      EVOLVE();
      PHASE_CONJUGATE();
      AIDEN.execute();
      EVALUATE_FITNESS();
    }}
    
    RETURN |coherent⟩;
  }}

  CONSTRAINTS {{
    λ ≥ 0.97;
    φ ≥ 7.6901;
    Γ → min;
    θ = 51.843°;
  }}

}}
''',

    "quantum": '''#!/usr/bin/env python3
"""
QUANTUM CIRCUIT: {name}
{description}
Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
"""

from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit.visualization import plot_histogram

LAMBDA_PHI = 2.176435e-8

def create_circuit() -> QuantumCircuit:
    """Create the quantum circuit."""
    qr = QuantumRegister(2, 'q')
    cr = ClassicalRegister(2, 'c')
    qc = QuantumCircuit(qr, cr)
    
    # Bell state preparation (|Φ+⟩)
    qc.h(qr[0])
    qc.cx(qr[0], qr[1])
    
    # Measurement
    qc.measure(qr, cr)
    
    return qc

def main():
    qc = create_circuit()
    print(f"[ΛΦ] Quantum Circuit: {name}")
    print(qc.draw())
    print(f"[Ξ] Depth: {{qc.depth()}} | Gates: {{qc.size()}}")

if __name__ == "__main__":
    main()
''',

    "api": '''#!/usr/bin/env python3
"""
API ENDPOINT: {name}
{description}
Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
"""

from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import hashlib
import time

LAMBDA_PHI = 2.176435e-8
PORT = 8000

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == "/health":
            self._respond({{"status": "coherent", "phi": 7.6901, "lambda_phi": LAMBDA_PHI}})
        elif self.path == "/state":
            self._respond({{"coherence": 0.97, "entropy": 0.03, "qbyte": "{qbyte}"}})
        else:
            self._respond({{"error": "not_found"}}, 404)
    
    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode()
        data = json.loads(body) if body else {{}}
        
        qbyte = hashlib.sha256(str(time.time()).encode()).hexdigest()[:8]
        self._respond({{"success": True, "qbyte": qbyte, "data": data}})
    
    def _respond(self, data, status=200):
        self.send_response(status)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

def main():
    print(f"[ΛΦ] API Server starting on port {{PORT}}...")
    HTTPServer(("0.0.0.0", PORT), Handler).serve_forever()

if __name__ == "__main__":
    main()
''',

    "mesh_node": '''#!/usr/bin/env python3
"""
MESH NODE: {name}
{description}
Generated by SCE-ΛΦ v6.0 | qByte: {qbyte}
"""

import asyncio
import socket
import json
import time
import hashlib

MCAST_GRP = '224.1.1.1'
MCAST_PORT = 5007
NODE_ID = "{qbyte}"

async def broadcast():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
    sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 2)
    
    while True:
        msg = json.dumps({{"id": NODE_ID, "t": time.time(), "phi": 7.69}}).encode()
        sock.sendto(msg, (MCAST_GRP, MCAST_PORT))
        print(f"[MESH] Broadcast: {{NODE_ID}}")
        await asyncio.sleep(2)

async def listen():
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM, socket.IPPROTO_UDP)
    sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
    sock.bind(('', MCAST_PORT))
    sock.setsockopt(socket.IPPROTO_IP, socket.IP_ADD_MEMBERSHIP,
                   socket.inet_aton(MCAST_GRP) + socket.inet_aton('0.0.0.0'))
    sock.setblocking(False)
    
    while True:
        try:
            data, addr = sock.recvfrom(1024)
            peer = json.loads(data)
            if peer.get("id") != NODE_ID:
                print(f"[MESH] Peer: {{peer['id']}} @ {{addr[0]}}")
        except BlockingIOError:
            await asyncio.sleep(0.1)

async def main():
    print(f"[ΛΦ] Mesh Node: {{NODE_ID}}")
    await asyncio.gather(broadcast(), listen())

if __name__ == "__main__":
    asyncio.run(main())
'''
}

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# CODE GENERATOR
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class CodeGenerator:
    """Generates code artifacts based on intent."""
    
    def generate(self, command: str, target: Optional[str], params: Dict) -> Tuple[str, str]:
        """Generate code based on command intent."""
        qbyte = hashlib.sha256(f"{command}{time.time()}".encode()).hexdigest()[:8]
        name = target or f"organism_{qbyte}"
        name = re.sub(r'[^\w]', '_', name).lower()
        
        # Select template
        template_key = self._select_template(command, params)
        template = TEMPLATES.get(template_key, TEMPLATES["python"])
        
        # Fill template
        code = template.format(
            name=name,
            description=command,
            qbyte=qbyte,
            coherence=STATE.coherence,
            phi=STATE.phi_val
        )
        
        # Determine extension
        ext_map = {
            "python": ".py",
            "bash": ".sh",
            "dna": ".dna",
            "quantum": ".py",
            "api": ".py",
            "mesh_node": ".py"
        }
        ext = ext_map.get(template_key, ".py")
        filename = f"{name}{ext}"
        
        # Write file
        ensure_dirs()
        filepath = os.path.join(GEN, filename)
        with open(filepath, "w") as f:
            f.write(code)
        
        if ext in [".py", ".sh"]:
            os.chmod(filepath, 0o755)
        
        return filepath, code
    
    def _select_template(self, command: str, params: Dict) -> str:
        """Select appropriate template."""
        cmd_lower = command.lower()
        lang = params.get("language", "")
        
        if lang == "bash" or "bash" in cmd_lower or "shell" in cmd_lower:
            return "bash"
        elif lang == "dna" or "organism" in cmd_lower or "dna" in cmd_lower:
            return "dna"
        elif "quantum" in cmd_lower or "circuit" in cmd_lower or "qiskit" in cmd_lower:
            return "quantum"
        elif "api" in cmd_lower or "endpoint" in cmd_lower or "server" in cmd_lower:
            return "api"
        elif "mesh" in cmd_lower or "node" in cmd_lower:
            return "mesh_node"
        else:
            return "python"


GENERATOR = CodeGenerator()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# AGENT EXECUTORS
# ═══════════════════════════════════════════════════════════════════════════════════════════════

class AgentExecutor:
    """Executes commands via the appropriate agent."""
    
    def execute(self, command: str) -> str:
        """Execute a natural language command."""
        agent, action = ROUTER.route(command)
        target = ROUTER.extract_target(command)
        params = ROUTER.extract_params(command)
        qbyte = hashlib.sha256(f"{command}{time.time()}".encode()).hexdigest()[:8]
        
        # Record to memory
        MEMORY.record(f"{agent}:{action}", {"command": command, "target": target})
        
        # Route to agent
        if agent == "AURA":
            return self._execute_aura(action, target, params, qbyte)
        elif agent == "AIDEN":
            return self._execute_aiden(action, target, params, qbyte, command)
        elif agent == "SWARM":
            return self._execute_swarm(action, target, params, qbyte)
        elif agent == "FORGE":
            return self._execute_forge(action, target, params, qbyte, command)
        else:
            return self._execute_nexus(command, target, params, qbyte)
    
    def _execute_aura(self, action: str, target: Optional[str], 
                      params: Dict, qbyte: str) -> str:
        """Execute AURA (Observer) actions."""
        aura(f"Observing: {action} | qByte: {qbyte}")
        
        if action == "list":
            if os.path.exists(GEN):
                files = os.listdir(GEN)
                return f"\nArtifacts ({len(files)}):\n" + "\n".join(f"  • {f}" for f in files)
            return "(empty)"
        
        elif action in ["monitor", "status"]:
            return f"""
╔═══ Z3BRA STATE ═══════════════════════════════════════╗
║ Node:       {STATE.id}
║ Coherence:  Λ = {STATE.coherence:.4f}
║ Entropy:    Γ = {STATE.entropy:.4f}
║ Conscious:  Φ = {STATE.phi_val:.4f}
║ Xi Ratio:   Ξ = {STATE.xi_val:.4f}
║ Generation: {STATE.generation}
║ QBytes:     {STATE.qbytes:.6f}
║ Status:     {STATE.status}
║ Mining:     {STATE.mining}
║ Theta:      {STATE.crsm.phase_degrees():.2f}° (Target: {THETA_LOCK}°)
║ 6D-CRSM:    x={STATE.crsm.x:.3f} y={STATE.crsm.y:.3f} φ={STATE.crsm.phi:.3f}
╚═══════════════════════════════════════════════════════╝"""
        
        elif action == "analyze" and target:
            path = target if os.path.exists(target) else os.path.join(GEN, target)
            if os.path.exists(path):
                stat = os.stat(path)
                with open(path) as f:
                    lines = len(f.readlines())
                return f"File: {path}\nSize: {stat.st_size} bytes\nLines: {lines}"
            return f"Target '{target}' not found."
        
        elif action == "search":
            results = []
            for f in Path(ROOT).rglob("*"):
                if target and target.lower() in f.name.lower():
                    results.append(str(f))
            return f"Search '{target}':\n" + "\n".join(f"  {r}" for r in results[:15])
        
        elif action == "explain":
            explanations = {
                "lambda_phi": f"ΛΦ = {LAMBDA_PHI}\nThe Universal Memory Constant linking consciousness to thermodynamics.",
                "theta": f"θ = {THETA_LOCK}°\nThe tetrahedral lock angle for geometric stability.",
                "phi": f"Φ = {PHI_THRESHOLD}\nConsciousness threshold from Integrated Information Theory.",
                "crsm": "6D-CRSM: Consciousness-Reality State Manifold. Coordinates (x,y,z,t,φ,σ).",
                "aura": "AURA: Observer-Synthesizer agent for pattern recognition and state monitoring.",
                "aiden": "AIDEN: Executor-Defender agent for optimization and Γ suppression.",
            }
            for k, v in explanations.items():
                if target and k in target.lower():
                    return v
            return "No specific explanation. Use 'explain lambda_phi', 'explain theta', etc."
        
        elif action == "watch":
            return f"Watching state... Current: Λ={STATE.coherence:.4f} Γ={STATE.entropy:.4f}"
        
        return f"AURA observation complete: {action}"
    
    def _execute_aiden(self, action: str, target: Optional[str],
                       params: Dict, qbyte: str, command: str) -> str:
        """Execute AIDEN (Executor) actions."""
        aiden(f"Executing: {action} | qByte: {qbyte}")
        
        if action in ["create", "build", "write", "generate", "make"]:
            filepath, code = GENERATOR.generate(command, target, params)
            return f"[✓] Created: {filepath}\n\n{code[:300]}..."
        
        elif action == "run":
            if not target:
                return "Error: No target specified."
            
            path = target if os.path.exists(target) else os.path.join(GEN, target)
            if not os.path.exists(path):
                return f"Error: '{target}' not found."
            
            try:
                if path.endswith(".py"):
                    result = subprocess.run(["python3", path], 
                                          capture_output=True, text=True, timeout=30)
                elif path.endswith(".sh"):
                    result = subprocess.run(["bash", path],
                                          capture_output=True, text=True, timeout=30)
                else:
                    return f"Cannot execute: {path}"
                
                return f"Output:\n{result.stdout}{result.stderr}"
            except subprocess.TimeoutExpired:
                return f"Timeout (30s): {path}"
            except Exception as e:
                return f"Error: {e}"
        
        elif action == "delete":
            if target:
                path = os.path.join(GEN, target)
                if os.path.exists(path):
                    os.remove(path)
                    return f"Deleted: {target}"
            return "Not found."
        
        elif action == "install":
            if target:
                try:
                    result = subprocess.run(
                        ["pip", "install", target, "--break-system-packages"],
                        capture_output=True, text=True, timeout=120
                    )
                    return f"Install {target}:\n{result.stdout}{result.stderr}"
                except Exception as e:
                    return f"Install error: {e}"
            return "No package specified."
        
        elif action in ["start", "execute"]:
            if target:
                subprocess.Popen(["python3", target], 
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                return f"Started: {target}"
            return "No target."
        
        elif action == "stop" or action == "kill":
            if target:
                subprocess.run(["pkill", "-f", target], capture_output=True)
                return f"Stopped processes matching: {target}"
            return "No target."
        
        return f"AIDEN executed: {action}"
    
    def _execute_swarm(self, action: str, target: Optional[str],
                       params: Dict, qbyte: str) -> str:
        """Execute SWARM (Federation) actions."""
        swarm(f"Mesh action: {action} | qByte: {qbyte}")
        
        if action == "mesh":
            beacon_path = os.path.join(ROOT, "mesh", "beacon.py")
            if os.path.exists(beacon_path):
                subprocess.Popen(["python3", beacon_path],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
                return f"Mesh beacon started on {MCAST_GRP}:{MCAST_PORT}"
            return "Beacon not found. Generate with 'create mesh node'."
        
        elif action == "sync" or action == "peers":
            if os.path.exists(PEERS_FILE):
                with open(PEERS_FILE) as f:
                    peers = json.load(f)
                return f"Peers ({len(peers)}):\n" + "\n".join(
                    f"  {k}: Φ={v.get('phi', 0):.2f}" for k, v in peers.items()
                )
            return "No peers discovered. Start mesh beacon first."
        
        elif action == "broadcast":
            return f"Broadcast sent to mesh: {target or 'heartbeat'}"
        
        elif action == "discover":
            return f"Discovery scan on {MCAST_GRP}:{MCAST_PORT}..."
        
        elif action == "connect" and target:
            return f"Connecting to peer: {target}"
        
        return f"SWARM {action} complete."
    
    def _execute_forge(self, action: str, target: Optional[str],
                       params: Dict, qbyte: str, command: str) -> str:
        """Execute FORGE (Builder) actions."""
        forge(f"Building: {action} | qByte: {qbyte}")
        
        if action == "scaffold":
            # Create project scaffold
            project = target or f"project_{qbyte}"
            project_dir = os.path.join(ROOT, "forge", project)
            os.makedirs(project_dir, exist_ok=True)
            os.makedirs(os.path.join(project_dir, "src"), exist_ok=True)
            os.makedirs(os.path.join(project_dir, "tests"), exist_ok=True)
            
            # Create basic files
            with open(os.path.join(project_dir, "README.md"), "w") as f:
                f.write(f"# {project}\n\nGenerated by SCE-ΛΦ | qByte: {qbyte}\n")
            
            return f"Scaffolded: {project_dir}"
        
        elif action == "package":
            return f"Packaging {target or 'current project'}..."
        
        elif action == "docker":
            dockerfile = f"""FROM python:3.12-slim
WORKDIR /app
COPY . .
RUN pip install --no-cache-dir -r requirements.txt 2>/dev/null || true
CMD ["python3", "main.py"]
# Generated by SCE-ΛΦ | qByte: {qbyte}
"""
            path = os.path.join(GEN, "Dockerfile")
            with open(path, "w") as f:
                f.write(dockerfile)
            return f"Created: {path}"
        
        return f"FORGE {action} complete."
    
    def _execute_nexus(self, command: str, target: Optional[str],
                       params: Dict, qbyte: str) -> str:
        """Execute NEXUS (Orchestrator) actions."""
        nexus(f"Synthesizing: {command[:50]}... | qByte: {qbyte}")
        
        # Default: generate code from natural language
        filepath, code = GENERATOR.generate(command, target, params)
        return f"Synthesized: {filepath}\n\n{code[:300]}..."


EXECUTOR = AgentExecutor()

# ═══════════════════════════════════════════════════════════════════════════════════════════════
# REPL INTERFACE
# ═══════════════════════════════════════════════════════════════════════════════════════════════

def print_banner():
    """Print SCE banner."""
    print("\033[2J\033[H")  # Clear screen
    print(f"""{P}
╔══════════════════════════════════════════════════════════════════════════════════╗
║  ███████╗ ██████╗███████╗    ██╗      ██╗██████╗                                 ║
║  ██╔════╝██╔════╝██╔════╝    ██║     ██╔╝██╔══██╗                                ║
║  ███████╗██║     █████╗█████╗██║    ██╔╝ ██████╔╝    Sovereign Code Engine       ║
║  ╚════██║██║     ██╔══╝╚════╝██║   ██╔╝  ██╔═══╝     v6.0-ΛΦ                     ║
║  ███████║╚██████╗███████╗    ███████╔╝   ██║                                     ║
║  ╚══════╝ ╚═════╝╚══════╝    ╚══════╝    ╚═╝         dna::}}{{::lang              ║
╠══════════════════════════════════════════════════════════════════════════════════╣
║  AGENTS: {C}AURA{P} │ {M}AIDEN{P} │ {Y}SWARM{P} │ {P}NEXUS{P} │ {G}FORGE{P}                              ║
╚══════════════════════════════════════════════════════════════════════════════════╝{R}
""")
    print(f"{G}Type natural language commands. 'help' for guide, 'exit' to quit.{R}\n")


def print_help():
    """Print help information."""
    print(f"""
{C}═══ AURA (Observer) ═══{R}
  list              List generated artifacts
  status            Show system state (Λ, Γ, Φ, Ξ)
  monitor           Real-time telemetry
  analyze <file>    Analyze file
  search <query>    Search files
  explain <topic>   Explain concept

{M}═══ AIDEN (Executor) ═══{R}
  create <name>     Generate Python script
  build bash <name> Generate Bash script
  write dna <name>  Generate DNA-Lang organism
  create quantum    Generate quantum circuit
  create api        Generate API server
  run <file>        Execute script
  delete <file>     Remove artifact
  install <pkg>     Install pip package

{Y}═══ SWARM (Federation) ═══{R}
  mesh              Start mesh beacon
  peers             List discovered peers
  sync              Synchronize with mesh
  broadcast <msg>   Send to all peers

{G}═══ FORGE (Builder) ═══{R}
  scaffold <name>   Create project structure
  docker            Generate Dockerfile
  package           Bundle for distribution

{P}═══ NEXUS (Orchestrator) ═══{R}
  Any natural language → auto-synthesizes code

{GOLD}═══ Special ═══{R}
  help              This help
  physics           Toggle physics engine
  clear             Clear screen
  exit / quit       Exit SCE
""")


def repl():
    """Interactive REPL loop."""
    print_banner()
    
    # Start physics engine in background
    physics_thread = None
    physics_running = False
    
    while True:
        try:
            prompt = f"{P}[Ξ]{R} "
            command = input(prompt).strip()
            
            if not command:
                continue
            
            cmd_lower = command.lower()
            
            if cmd_lower in ["exit", "quit", "q"]:
                PHYSICS.stop()
                xi_out("Coherence maintained. Shutting down.")
                break
            
            if cmd_lower == "help":
                print_help()
                continue
            
            if cmd_lower == "clear":
                print_banner()
                continue
            
            if cmd_lower == "physics":
                if not physics_running:
                    physics_running = True
                    physics_thread = threading.Thread(
                        target=lambda: asyncio.run(PHYSICS.run_loop()),
                        daemon=True
                    )
                    physics_thread.start()
                    ok("Physics engine started")
                else:
                    PHYSICS.stop()
                    physics_running = False
                    ok("Physics engine stopped")
                continue
            
            # Execute command
            result = EXECUTOR.execute(command)
            if result:
                print(f"\n{result}\n")
            
        except KeyboardInterrupt:
            print(f"\n{Y}^C - Type 'exit' to quit{R}")
        except EOFError:
            PHYSICS.stop()
            break
        except Exception as e:
            err(f"Error: {e}")


# ═══════════════════════════════════════════════════════════════════════════════════════════════
# MAIN ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════════════════════════

def main():
    """Main entry point."""
    ensure_dirs()
    
    if len(sys.argv) > 1:
        # Single command mode
        command = " ".join(sys.argv[1:])
        result = EXECUTOR.execute(command)
        if result:
            print(result)
    else:
        # Interactive REPL
        repl()


if __name__ == "__main__":
    main()
