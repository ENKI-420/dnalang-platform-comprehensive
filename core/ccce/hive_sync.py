#!/usr/bin/env python3
"""
═══════════════════════════════════════════════════════════════════════════════
  HIVE SYNC — Cross-Device Mesh Synchronization
  dna::}{::lang Quantum Intelligence Framework
  
  Synchronizes CCCE state across multiple devices/nodes:
    - Clock skew alignment
    - State merging
    - Consensus computation
    - Global coherence snapshot
  
  Transport modes:
    - File-based (for Termux/local testing)
    - Socket-based (for distributed deployment)
    - Redis/Rabbit (for production)
═══════════════════════════════════════════════════════════════════════════════
"""

import json
import time
import os
import socket
import threading
import hashlib
from dataclasses import dataclass, asdict, field
from typing import Dict, List, Optional, Any, Tuple
from pathlib import Path
from enum import Enum
import logging

logging.basicConfig(level=logging.INFO, format='[HIVE] %(asctime)s - %(message)s')
logger = logging.getLogger(__name__)


class TransportMode(Enum):
    """Hive synchronization transport modes"""
    FILE = "file"
    SOCKET = "socket"
    REDIS = "redis"


@dataclass
class NodeState:
    """State of a single hive node"""
    node_id: str
    hostname: str
    timestamp: float
    phi: float
    lambda_val: float
    gamma: float
    state: str
    domain_scores: Dict[str, float]
    event_count: int
    clock_offset: float = 0.0  # Offset from reference clock
    
    def to_dict(self) -> Dict:
        return asdict(self)
    
    @classmethod
    def from_dict(cls, data: Dict) -> 'NodeState':
        return cls(**data)
    
    def to_json(self) -> str:
        return json.dumps(self.to_dict())


@dataclass
class GlobalSnapshot:
    """Global hive coherence snapshot"""
    timestamp: float
    reference_node: str
    node_count: int
    nodes: List[NodeState]
    
    # Aggregated metrics
    global_phi: float
    global_lambda: float
    global_gamma: float
    global_state: str
    
    # Consensus metrics
    consensus_score: float  # How aligned are the nodes?
    clock_skew_max: float   # Maximum clock difference
    
    checksum: str = ""
    
    def __post_init__(self):
        if not self.checksum:
            self.checksum = self._compute_checksum()
    
    def _compute_checksum(self) -> str:
        data = f"{self.timestamp}:{self.reference_node}:{self.global_phi:.6f}"
        return hashlib.sha256(data.encode()).hexdigest()[:16]
    
    def to_dict(self) -> Dict:
        d = asdict(self)
        d['nodes'] = [n.to_dict() for n in self.nodes]
        return d
    
    def to_json(self) -> str:
        return json.dumps(self.to_dict(), indent=2)


class HiveSync:
    """
    Cross-device mesh synchronization engine.
    
    Maintains a coherent view of CCCE state across all hive nodes.
    """
    
    def __init__(
        self,
        node_id: str = None,
        transport: TransportMode = TransportMode.FILE,
        runtime_dir: Path = None
    ):
        self.node_id = node_id or self._generate_node_id()
        self.hostname = socket.gethostname()
        self.transport = transport
        
        # File-based transport directories
        if runtime_dir:
            self.runtime_dir = Path(runtime_dir)
        else:
            self.runtime_dir = Path.home() / "dnalang_platform" / "runtime" / "hive"
        
        self.runtime_dir.mkdir(parents=True, exist_ok=True)
        self.nodes_dir = self.runtime_dir / "nodes"
        self.nodes_dir.mkdir(exist_ok=True)
        
        # Node registry
        self.local_state: Optional[NodeState] = None
        self.known_nodes: Dict[str, NodeState] = {}
        self.reference_time: float = time.time()
        
        # Threading
        self._lock = threading.RLock()
        self._running = False
        self._sync_thread: Optional[threading.Thread] = None
        
        logger.info(f"HiveSync initialized: node={self.node_id}, transport={transport.value}")
    
    def _generate_node_id(self) -> str:
        """Generate unique node ID"""
        import uuid
        return f"node_{uuid.uuid4().hex[:8]}"
    
    # ═══════════════════════════════════════════════════════════════════════════
    # LOCAL STATE MANAGEMENT
    # ═══════════════════════════════════════════════════════════════════════════
    
    def update_local_state(
        self,
        phi: float,
        lambda_val: float,
        gamma: float,
        state: str,
        domain_scores: Dict[str, float],
        event_count: int
    ) -> NodeState:
        """Update local node state"""
        with self._lock:
            self.local_state = NodeState(
                node_id=self.node_id,
                hostname=self.hostname,
                timestamp=time.time(),
                phi=phi,
                lambda_val=lambda_val,
                gamma=gamma,
                state=state,
                domain_scores=domain_scores,
                event_count=event_count,
                clock_offset=0.0
            )
            
            # Persist local state
            self._persist_local_state()
            
            return self.local_state
    
    def _persist_local_state(self) -> None:
        """Persist local state to file"""
        if self.local_state and self.transport == TransportMode.FILE:
            state_file = self.nodes_dir / f"{self.node_id}.json"
            with open(state_file, 'w') as f:
                f.write(self.local_state.to_json())
    
    # ═══════════════════════════════════════════════════════════════════════════
    # NODE DISCOVERY & SYNCHRONIZATION
    # ═══════════════════════════════════════════════════════════════════════════
    
    def discover_nodes(self) -> List[NodeState]:
        """Discover all nodes in the hive"""
        nodes = []
        
        if self.transport == TransportMode.FILE:
            # Read all node state files
            for state_file in self.nodes_dir.glob("*.json"):
                try:
                    with open(state_file, 'r') as f:
                        data = json.load(f)
                        node = NodeState.from_dict(data)
                        
                        # Skip stale nodes (> 60 seconds old)
                        if time.time() - node.timestamp < 60.0:
                            nodes.append(node)
                            self.known_nodes[node.node_id] = node
                except Exception as e:
                    logger.error(f"Error reading {state_file}: {e}")
        
        elif self.transport == TransportMode.SOCKET:
            # TODO: Implement socket-based discovery
            pass
        
        elif self.transport == TransportMode.REDIS:
            # TODO: Implement Redis-based discovery
            pass
        
        return nodes
    
    def compute_clock_offsets(self, nodes: List[NodeState]) -> Dict[str, float]:
        """Compute clock offsets for each node relative to reference"""
        if not nodes:
            return {}
        
        # Use earliest timestamp as reference
        reference_time = min(n.timestamp for n in nodes)
        
        offsets = {}
        for node in nodes:
            offsets[node.node_id] = node.timestamp - reference_time
        
        return offsets
    
    def align_timestamps(self, nodes: List[NodeState]) -> List[NodeState]:
        """Align node timestamps to common reference"""
        offsets = self.compute_clock_offsets(nodes)
        
        aligned = []
        for node in nodes:
            node.clock_offset = offsets.get(node.node_id, 0.0)
            aligned.append(node)
        
        return aligned
    
    # ═══════════════════════════════════════════════════════════════════════════
    # GLOBAL SNAPSHOT COMPUTATION
    # ═══════════════════════════════════════════════════════════════════════════
    
    def compute_global_snapshot(self) -> GlobalSnapshot:
        """Compute global coherence snapshot from all nodes"""
        nodes = self.discover_nodes()
        
        if not nodes:
            # Return empty snapshot
            return GlobalSnapshot(
                timestamp=time.time(),
                reference_node=self.node_id,
                node_count=0,
                nodes=[],
                global_phi=0.0,
                global_lambda=0.0,
                global_gamma=1.0,
                global_state="decoherent",
                consensus_score=0.0,
                clock_skew_max=0.0
            )
        
        # Align timestamps
        aligned_nodes = self.align_timestamps(nodes)
        
        # Compute aggregated metrics
        phis = [n.phi for n in aligned_nodes]
        lambdas = [n.lambda_val for n in aligned_nodes]
        gammas = [n.gamma for n in aligned_nodes]
        
        global_phi = sum(phis) / len(phis)
        global_lambda = sum(lambdas) / len(lambdas)
        global_gamma = sum(gammas) / len(gammas)
        
        # Determine global state
        if global_gamma >= 1.47:
            global_state = "critical"
        elif global_gamma >= 0.3 or global_phi < 0.5:
            global_state = "decoherent"
        elif global_phi >= 0.765:
            global_state = "coherent"
        else:
            global_state = "transitional"
        
        # Compute consensus score (how aligned are the nodes?)
        phi_variance = sum((p - global_phi) ** 2 for p in phis) / len(phis)
        consensus_score = 1.0 / (1.0 + phi_variance * 10)
        
        # Compute max clock skew
        clock_skew_max = max(abs(n.clock_offset) for n in aligned_nodes) if aligned_nodes else 0.0
        
        snapshot = GlobalSnapshot(
            timestamp=time.time(),
            reference_node=self.node_id,
            node_count=len(aligned_nodes),
            nodes=aligned_nodes,
            global_phi=global_phi,
            global_lambda=global_lambda,
            global_gamma=global_gamma,
            global_state=global_state,
            consensus_score=consensus_score,
            clock_skew_max=clock_skew_max
        )
        
        # Persist global snapshot
        self._persist_global_snapshot(snapshot)
        
        return snapshot
    
    def _persist_global_snapshot(self, snapshot: GlobalSnapshot) -> None:
        """Persist global snapshot to file"""
        snapshot_file = self.runtime_dir / "global_snapshot.json"
        with open(snapshot_file, 'w') as f:
            f.write(snapshot.to_json())
    
    def get_global_snapshot(self) -> Optional[GlobalSnapshot]:
        """Get latest global snapshot from file"""
        snapshot_file = self.runtime_dir / "global_snapshot.json"
        
        if not snapshot_file.exists():
            return None
        
        try:
            with open(snapshot_file, 'r') as f:
                data = json.load(f)
                nodes = [NodeState.from_dict(n) for n in data.get('nodes', [])]
                data['nodes'] = nodes
                return GlobalSnapshot(**data)
        except Exception as e:
            logger.error(f"Error reading global snapshot: {e}")
            return None
    
    # ═══════════════════════════════════════════════════════════════════════════
    # DAEMON MODE
    # ═══════════════════════════════════════════════════════════════════════════
    
    def start(self, interval: float = 10.0) -> None:
        """Start hive sync daemon"""
        if self._running:
            return
        
        self._running = True
        
        def sync_loop():
            while self._running:
                try:
                    snapshot = self.compute_global_snapshot()
                    logger.info(
                        f"Hive: nodes={snapshot.node_count} "
                        f"Φ={snapshot.global_phi:.4f} "
                        f"consensus={snapshot.consensus_score:.4f} "
                        f"[{snapshot.global_state}]"
                    )
                except Exception as e:
                    logger.error(f"Sync error: {e}")
                
                time.sleep(interval)
        
        self._sync_thread = threading.Thread(target=sync_loop, daemon=True)
        self._sync_thread.start()
        logger.info(f"HiveSync daemon started (interval={interval}s)")
    
    def stop(self) -> None:
        """Stop hive sync daemon"""
        self._running = False
        if self._sync_thread:
            self._sync_thread.join(timeout=5.0)
        logger.info("HiveSync daemon stopped")


# ═══════════════════════════════════════════════════════════════════════════════
# CLI ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════════

def main():
    """CLI entry point"""
    import argparse
    
    parser = argparse.ArgumentParser(description="HiveSync - Mesh Synchronization")
    parser.add_argument("--node-id", type=str, help="Node identifier")
    parser.add_argument("--interval", type=float, default=10.0, help="Sync interval")
    parser.add_argument("--demo", action="store_true", help="Run demo with synthetic state")
    
    args = parser.parse_args()
    
    hive = HiveSync(node_id=args.node_id)
    
    if args.demo:
        import random
        
        def demo_updater():
            while True:
                hive.update_local_state(
                    phi=random.uniform(0.5, 0.9),
                    lambda_val=random.uniform(0.4, 0.8),
                    gamma=random.uniform(0.1, 0.4),
                    state="transitional",
                    domain_scores={
                        "network": random.uniform(0.3, 0.8),
                        "rf": random.uniform(0.4, 0.9),
                        "quantum": random.uniform(0.5, 0.95),
                        "system": random.uniform(0.4, 0.7)
                    },
                    event_count=random.randint(10, 100)
                )
                time.sleep(5.0)
        
        demo_thread = threading.Thread(target=demo_updater, daemon=True)
        demo_thread.start()
        logger.info("Demo mode: Updating synthetic state")
    
    try:
        hive.start(interval=args.interval)
        
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        hive.stop()


if __name__ == "__main__":
    main()
