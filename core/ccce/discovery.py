#!/usr/bin/env python3
"""
═══════════════════════════════════════════════════════════════════════════════
  DISCOVERY ENGINE — Multi-Source Coherence Event Scanner
  dna::}{::lang Quantum Intelligence Framework
  
  Scans and normalizes events from:
    - Log files
    - RF scan outputs (Scimitar Elite Wireless SE)
    - Quantum job results
    - System telemetry
    - Network traces
    - Hive snapshots
  
  Feeds normalized events into CCCE Engine.
═══════════════════════════════════════════════════════════════════════════════
"""

import json
import time
import os
import re
import hashlib
import threading
from pathlib import Path
from dataclasses import dataclass
from typing import Dict, List, Optional, Any, Callable, Generator
from enum import Enum
from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler
import logging

from ccce_engine import CCCEEngine, CCCEEvent, CCCEDomain

logging.basicConfig(level=logging.INFO, format='[DISCOVERY] %(asctime)s - %(message)s')
logger = logging.getLogger(__name__)


@dataclass
class DiscoverySource:
    """Configuration for a discovery source"""
    name: str
    domain: CCCEDomain
    path: Path
    pattern: str = "*"
    device_id: str = "unknown"
    enabled: bool = True


class LogFileHandler(FileSystemEventHandler):
    """Watch log files for new entries"""
    
    def __init__(self, source: DiscoverySource, callback: Callable[[Dict], None]):
        self.source = source
        self.callback = callback
        self.file_positions: Dict[str, int] = {}
    
    def on_modified(self, event):
        if event.is_directory:
            return
        
        path = Path(event.src_path)
        if not path.match(self.source.pattern):
            return
        
        self._process_file(path)
    
    def on_created(self, event):
        if event.is_directory:
            return
        
        path = Path(event.src_path)
        if path.match(self.source.pattern):
            self._process_file(path)
    
    def _process_file(self, path: Path):
        """Process new lines in file"""
        str_path = str(path)
        last_pos = self.file_positions.get(str_path, 0)
        
        try:
            with open(path, 'r') as f:
                f.seek(last_pos)
                new_lines = f.readlines()
                self.file_positions[str_path] = f.tell()
            
            for line in new_lines:
                line = line.strip()
                if line:
                    self.callback({
                        "source": self.source.name,
                        "device_id": self.source.device_id,
                        "domain": self.source.domain.value,
                        "content": line,
                        "file": str(path),
                        "timestamp": time.time()
                    })
        except Exception as e:
            logger.error(f"Error processing {path}: {e}")


class DiscoveryEngine:
    """
    Multi-source coherence event discovery engine.
    
    Watches configured sources for new data, normalizes it,
    and feeds events into CCCE Engine.
    """
    
    def __init__(self, ccce_engine: CCCEEngine):
        self.ccce = ccce_engine
        self.sources: List[DiscoverySource] = []
        self.observers: List[Observer] = []
        self.parsers: Dict[str, Callable] = {}
        self._running = False
        
        # Register default parsers
        self._register_default_parsers()
    
    def _register_default_parsers(self):
        """Register built-in event parsers"""
        
        # JSON log parser
        def parse_json_log(raw: Dict) -> Optional[CCCEEvent]:
            try:
                content = raw.get("content", "")
                data = json.loads(content)
                
                return CCCEEvent(
                    domain=CCCEDomain(raw.get("domain", "system")),
                    device_id=raw.get("device_id", "unknown"),
                    timestamp=data.get("timestamp", raw.get("timestamp", time.time())),
                    features=data,
                    signal_strength=data.get("signal_strength", 0.5),
                    entropy=data.get("entropy", 0.3)
                )
            except json.JSONDecodeError:
                return None
        
        self.parsers["json"] = parse_json_log
        
        # Plain text log parser
        def parse_text_log(raw: Dict) -> CCCEEvent:
            content = raw.get("content", "")
            
            # Extract signal strength from patterns like "signal: 0.85"
            signal_match = re.search(r'signal[:\s]+([0-9.]+)', content, re.I)
            signal = float(signal_match.group(1)) if signal_match else 0.5
            
            # Compute entropy from content
            if content:
                chars = set(content)
                entropy = len(chars) / 128.0  # Normalize to ASCII range
            else:
                entropy = 0.0
            
            return CCCEEvent(
                domain=CCCEDomain(raw.get("domain", "system")),
                device_id=raw.get("device_id", "unknown"),
                timestamp=raw.get("timestamp", time.time()),
                features={"content": content, "file": raw.get("file", "")},
                signal_strength=min(1.0, max(0.0, signal)),
                entropy=min(1.0, max(0.0, entropy))
            )
        
        self.parsers["text"] = parse_text_log
        
        # RF scan parser (Scimitar format)
        def parse_rf_scan(raw: Dict) -> Optional[CCCEEvent]:
            try:
                content = raw.get("content", "")
                
                # Parse Scimitar RF scan output
                # Format: "FREQ:2437MHz RSSI:-45dBm MOD:OFDM"
                freq_match = re.search(r'FREQ[:\s]*([0-9]+)', content)
                rssi_match = re.search(r'RSSI[:\s]*(-?[0-9]+)', content)
                mod_match = re.search(r'MOD[:\s]*(\w+)', content)
                
                freq = int(freq_match.group(1)) if freq_match else 0
                rssi = int(rssi_match.group(1)) if rssi_match else -100
                mod = mod_match.group(1) if mod_match else "unknown"
                
                # Normalize RSSI to signal strength (0-1)
                # RSSI typically ranges from -100 (weak) to -30 (strong)
                signal_strength = (rssi + 100) / 70.0
                signal_strength = min(1.0, max(0.0, signal_strength))
                
                return CCCEEvent(
                    domain=CCCEDomain.RF,
                    device_id=raw.get("device_id", "scimitar"),
                    timestamp=raw.get("timestamp", time.time()),
                    features={
                        "frequency_mhz": freq,
                        "rssi_dbm": rssi,
                        "modulation": mod
                    },
                    signal_strength=signal_strength,
                    entropy=0.3  # RF scans are relatively structured
                )
            except Exception as e:
                logger.error(f"RF parse error: {e}")
                return None
        
        self.parsers["rf"] = parse_rf_scan
        
        # Quantum job result parser
        def parse_quantum_result(raw: Dict) -> Optional[CCCEEvent]:
            try:
                content = raw.get("content", "")
                data = json.loads(content)
                
                # Extract quantum metrics
                fidelity = data.get("fidelity", 0.5)
                counts = data.get("counts", {})
                
                # Compute entropy from measurement distribution
                total = sum(counts.values()) if counts else 1
                entropy = 0.0
                for count in counts.values():
                    p = count / total
                    if p > 0:
                        import math
                        entropy -= p * math.log2(p)
                
                # Normalize entropy
                max_entropy = math.log2(len(counts)) if counts else 1
                entropy = entropy / max_entropy if max_entropy > 0 else 0
                
                return CCCEEvent(
                    domain=CCCEDomain.QUANTUM,
                    device_id=data.get("backend", raw.get("device_id", "ibm_quantum")),
                    timestamp=data.get("timestamp", raw.get("timestamp", time.time())),
                    features={
                        "job_id": data.get("job_id", ""),
                        "fidelity": fidelity,
                        "counts": counts,
                        "status": data.get("status", "unknown")
                    },
                    signal_strength=fidelity,
                    entropy=entropy
                )
            except Exception as e:
                logger.error(f"Quantum parse error: {e}")
                return None
        
        self.parsers["quantum"] = parse_quantum_result
    
    def add_source(self, source: DiscoverySource) -> None:
        """Add a discovery source"""
        if source.enabled:
            self.sources.append(source)
            logger.info(f"Added source: {source.name} ({source.domain.value})")
    
    def register_parser(self, name: str, parser: Callable) -> None:
        """Register custom event parser"""
        self.parsers[name] = parser
    
    def _raw_event_handler(self, raw: Dict) -> None:
        """Handle raw events from sources"""
        domain = raw.get("domain", "system")
        
        # Try domain-specific parser first
        parser = self.parsers.get(domain)
        if parser:
            event = parser(raw)
            if event:
                self.ccce.ingest_event(event)
                return
        
        # Try JSON parser
        event = self.parsers["json"](raw)
        if event:
            self.ccce.ingest_event(event)
            return
        
        # Fall back to text parser
        event = self.parsers["text"](raw)
        if event:
            self.ccce.ingest_event(event)
    
    def start(self) -> None:
        """Start discovery engine"""
        if self._running:
            return
        
        self._running = True
        
        for source in self.sources:
            if not source.path.exists():
                logger.warning(f"Source path does not exist: {source.path}")
                continue
            
            handler = LogFileHandler(source, self._raw_event_handler)
            observer = Observer()
            
            if source.path.is_dir():
                observer.schedule(handler, str(source.path), recursive=True)
            else:
                observer.schedule(handler, str(source.path.parent), recursive=False)
            
            observer.start()
            self.observers.append(observer)
            logger.info(f"Watching: {source.path}")
        
        logger.info("Discovery engine started")
    
    def stop(self) -> None:
        """Stop discovery engine"""
        self._running = False
        
        for observer in self.observers:
            observer.stop()
            observer.join(timeout=5.0)
        
        self.observers.clear()
        logger.info("Discovery engine stopped")
    
    def scan_once(self, path: Path, domain: CCCEDomain, device_id: str = "scan") -> int:
        """Perform one-time scan of a path"""
        count = 0
        
        if path.is_file():
            files = [path]
        else:
            files = list(path.glob("**/*"))
        
        for file in files:
            if file.is_file():
                try:
                    with open(file, 'r') as f:
                        for line in f:
                            self._raw_event_handler({
                                "source": "scan",
                                "device_id": device_id,
                                "domain": domain.value,
                                "content": line.strip(),
                                "file": str(file),
                                "timestamp": time.time()
                            })
                            count += 1
                except Exception as e:
                    logger.error(f"Error scanning {file}: {e}")
        
        logger.info(f"Scanned {count} lines from {path}")
        return count


# ═══════════════════════════════════════════════════════════════════════════════
# CLI ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════════

def main():
    """CLI entry point"""
    import argparse
    
    parser = argparse.ArgumentParser(description="Discovery Engine")
    parser.add_argument("--watch", type=str, help="Directory to watch")
    parser.add_argument("--domain", type=str, default="system", help="Event domain")
    parser.add_argument("--device", type=str, default="discovery", help="Device ID")
    
    args = parser.parse_args()
    
    # Create CCCE engine
    ccce = CCCEEngine()
    ccce.start()
    
    # Create discovery engine
    discovery = DiscoveryEngine(ccce)
    
    if args.watch:
        discovery.add_source(DiscoverySource(
            name="cli_watch",
            domain=CCCEDomain(args.domain),
            path=Path(args.watch),
            pattern="*",
            device_id=args.device
        ))
    
    try:
        discovery.start()
        
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        discovery.stop()
        ccce.stop()


if __name__ == "__main__":
    main()
