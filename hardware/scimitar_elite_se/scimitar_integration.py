#!/usr/bin/env python3
"""
═══════════════════════════════════════════════════════════════════════════════
  SCIMITAR ELITE WIRELESS SE — RF Hardware Integration
  dna::}{::lang Quantum Intelligence Framework
  
  Hardware bridge for Scimitar Elite Wireless SE into CCCE:
    - USB/Serial communication
    - RF scan management
    - Feature extraction for CCCE events
    - Frequency band monitoring
    - Power level / RSSI tracking
    - Modulation pattern detection
  
  Device Interface:
    - Path: /dev/ttyUSB0 or configurable via SCIMITAR_DEVICE env
    - Baud: 115200
    - Protocol: Text-based command/response
═══════════════════════════════════════════════════════════════════════════════
"""

import os
import time
import json
import re
import threading
from dataclasses import dataclass, asdict
from typing import Dict, List, Optional, Any, Callable
from pathlib import Path
from enum import Enum
import logging

logging.basicConfig(level=logging.INFO, format='[SCIMITAR] %(asctime)s - %(message)s')
logger = logging.getLogger(__name__)

# Try to import serial, but don't fail if not available
try:
    import serial
    SERIAL_AVAILABLE = True
except ImportError:
    SERIAL_AVAILABLE = False
    logger.warning("pyserial not available - running in simulation mode")


class ScanMode(Enum):
    """RF scan modes"""
    CONTINUOUS = "continuous"
    SINGLE = "single"
    TARGETED = "targeted"
    SURVEY = "survey"


class Band(Enum):
    """RF frequency bands"""
    ISM_2_4GHZ = "2.4GHz"
    ISM_5GHZ = "5GHz"
    SUB_GHZ = "sub-GHz"
    UWB = "UWB"
    CUSTOM = "custom"


@dataclass
class RFSample:
    """Single RF measurement sample"""
    timestamp: float
    frequency_mhz: int
    rssi_dbm: int
    snr_db: float
    modulation: str
    bandwidth_mhz: float
    channel: int
    band: str
    raw_data: str = ""
    
    def to_dict(self) -> Dict:
        return asdict(self)
    
    @property
    def signal_strength(self) -> float:
        """Normalize RSSI to 0-1 range"""
        # RSSI typically -100 (weak) to -30 (strong)
        normalized = (self.rssi_dbm + 100) / 70.0
        return min(1.0, max(0.0, normalized))
    
    @property
    def entropy(self) -> float:
        """Estimate signal entropy from SNR"""
        # Lower SNR = higher entropy (more noise)
        if self.snr_db <= 0:
            return 1.0
        elif self.snr_db >= 30:
            return 0.1
        else:
            return 1.0 - (self.snr_db / 30.0)


@dataclass
class ScanConfig:
    """RF scan configuration"""
    mode: ScanMode = ScanMode.CONTINUOUS
    bands: List[Band] = None
    frequency_start_mhz: int = 2400
    frequency_end_mhz: int = 2500
    step_mhz: float = 1.0
    dwell_ms: int = 100
    samples_per_freq: int = 1
    
    def __post_init__(self):
        if self.bands is None:
            self.bands = [Band.ISM_2_4GHZ]


class ScimitarInterface:
    """
    Hardware interface for Scimitar Elite Wireless SE.
    
    Communicates via USB serial to control RF scanning
    and extract coherence features for CCCE.
    """
    
    # Command protocol
    CMD_INIT = "INIT"
    CMD_SCAN_START = "SCAN_START"
    CMD_SCAN_STOP = "SCAN_STOP"
    CMD_SET_FREQ = "SET_FREQ"
    CMD_GET_SAMPLE = "GET_SAMPLE"
    CMD_STATUS = "STATUS"
    CMD_RESET = "RESET"
    
    def __init__(
        self,
        device_path: str = None,
        baud_rate: int = 115200,
        timeout: float = 1.0,
        simulate: bool = False
    ):
        self.device_path = device_path or os.environ.get("SCIMITAR_DEVICE", "/dev/ttyUSB0")
        self.baud_rate = baud_rate
        self.timeout = timeout
        self.simulate = simulate or not SERIAL_AVAILABLE
        
        self.serial: Optional[Any] = None
        self.connected = False
        self.scan_config: Optional[ScanConfig] = None
        
        # Sample buffer
        self.samples: List[RFSample] = []
        self.samples_max = 1000
        
        # Callbacks
        self.sample_callbacks: List[Callable[[RFSample], None]] = []
        
        # Threading
        self._lock = threading.RLock()
        self._running = False
        self._scan_thread: Optional[threading.Thread] = None
        
        if self.simulate:
            logger.info("Scimitar running in SIMULATION mode")
        else:
            logger.info(f"Scimitar interface: {self.device_path}")
    
    # ═══════════════════════════════════════════════════════════════════════════
    # CONNECTION MANAGEMENT
    # ═══════════════════════════════════════════════════════════════════════════
    
    def connect(self) -> bool:
        """Connect to Scimitar device"""
        if self.simulate:
            self.connected = True
            logger.info("Simulated connection established")
            return True
        
        try:
            self.serial = serial.Serial(
                port=self.device_path,
                baudrate=self.baud_rate,
                timeout=self.timeout
            )
            
            # Send init command
            response = self._send_command(self.CMD_INIT)
            if "OK" in response:
                self.connected = True
                logger.info(f"Connected to Scimitar at {self.device_path}")
                return True
            else:
                logger.error(f"Init failed: {response}")
                return False
                
        except Exception as e:
            logger.error(f"Connection failed: {e}")
            return False
    
    def disconnect(self) -> None:
        """Disconnect from device"""
        if self.serial:
            self.serial.close()
        self.connected = False
        logger.info("Disconnected from Scimitar")
    
    def _send_command(self, cmd: str, params: str = "") -> str:
        """Send command and get response"""
        if self.simulate:
            return self._simulate_response(cmd, params)
        
        if not self.serial or not self.connected:
            return "ERROR: Not connected"
        
        try:
            full_cmd = f"{cmd} {params}".strip() + "\n"
            self.serial.write(full_cmd.encode())
            response = self.serial.readline().decode().strip()
            return response
        except Exception as e:
            logger.error(f"Command error: {e}")
            return f"ERROR: {e}"
    
    def _simulate_response(self, cmd: str, params: str) -> str:
        """Generate simulated response for testing"""
        import random
        
        if cmd == self.CMD_INIT:
            return "OK SCIMITAR_ELITE_SE v2.1"
        elif cmd == self.CMD_STATUS:
            return "OK READY"
        elif cmd == self.CMD_GET_SAMPLE:
            freq = random.randint(2400, 2500)
            rssi = random.randint(-80, -30)
            snr = random.uniform(5, 25)
            return f"SAMPLE FREQ:{freq}MHz RSSI:{rssi}dBm SNR:{snr:.1f}dB MOD:OFDM BW:20MHz CH:{random.randint(1, 14)}"
        elif cmd == self.CMD_SCAN_START:
            return "OK SCANNING"
        elif cmd == self.CMD_SCAN_STOP:
            return "OK STOPPED"
        else:
            return "OK"
    
    # ═══════════════════════════════════════════════════════════════════════════
    # RF SCANNING
    # ═══════════════════════════════════════════════════════════════════════════
    
    def configure_scan(self, config: ScanConfig) -> bool:
        """Configure scan parameters"""
        self.scan_config = config
        
        # Send configuration commands
        cmd = f"MODE:{config.mode.value} START:{config.frequency_start_mhz} END:{config.frequency_end_mhz}"
        response = self._send_command("CONFIG", cmd)
        
        return "OK" in response
    
    def collect_sample(self) -> Optional[RFSample]:
        """Collect a single RF sample"""
        response = self._send_command(self.CMD_GET_SAMPLE)
        
        if "ERROR" in response:
            return None
        
        return self._parse_sample(response)
    
    def _parse_sample(self, response: str) -> Optional[RFSample]:
        """Parse sample from device response"""
        try:
            # Parse format: "SAMPLE FREQ:2437MHz RSSI:-45dBm SNR:15.5dB MOD:OFDM BW:20MHz CH:6"
            freq_match = re.search(r'FREQ[:\s]*([0-9]+)', response)
            rssi_match = re.search(r'RSSI[:\s]*(-?[0-9]+)', response)
            snr_match = re.search(r'SNR[:\s]*([0-9.]+)', response)
            mod_match = re.search(r'MOD[:\s]*(\w+)', response)
            bw_match = re.search(r'BW[:\s]*([0-9]+)', response)
            ch_match = re.search(r'CH[:\s]*([0-9]+)', response)
            
            freq = int(freq_match.group(1)) if freq_match else 0
            rssi = int(rssi_match.group(1)) if rssi_match else -100
            snr = float(snr_match.group(1)) if snr_match else 0.0
            mod = mod_match.group(1) if mod_match else "unknown"
            bw = float(bw_match.group(1)) if bw_match else 20.0
            ch = int(ch_match.group(1)) if ch_match else 0
            
            # Determine band
            if freq < 1000:
                band = Band.SUB_GHZ.value
            elif 2400 <= freq <= 2500:
                band = Band.ISM_2_4GHZ.value
            elif 5150 <= freq <= 5850:
                band = Band.ISM_5GHZ.value
            else:
                band = Band.CUSTOM.value
            
            sample = RFSample(
                timestamp=time.time(),
                frequency_mhz=freq,
                rssi_dbm=rssi,
                snr_db=snr,
                modulation=mod,
                bandwidth_mhz=bw,
                channel=ch,
                band=band,
                raw_data=response
            )
            
            return sample
            
        except Exception as e:
            logger.error(f"Parse error: {e}")
            return None
    
    def start_scan(self, config: ScanConfig = None) -> None:
        """Start continuous RF scanning"""
        if self._running:
            return
        
        if config:
            self.configure_scan(config)
        
        self._running = True
        self._send_command(self.CMD_SCAN_START)
        
        def scan_loop():
            while self._running:
                try:
                    sample = self.collect_sample()
                    
                    if sample:
                        with self._lock:
                            self.samples.append(sample)
                            if len(self.samples) > self.samples_max:
                                self.samples.pop(0)
                        
                        # Notify callbacks
                        for callback in self.sample_callbacks:
                            try:
                                callback(sample)
                            except Exception as e:
                                logger.error(f"Sample callback error: {e}")
                        
                        logger.debug(
                            f"RF: {sample.frequency_mhz}MHz "
                            f"RSSI={sample.rssi_dbm}dBm "
                            f"SNR={sample.snr_db:.1f}dB"
                        )
                    
                    # Dwell time
                    dwell = (self.scan_config.dwell_ms if self.scan_config else 100) / 1000.0
                    time.sleep(dwell)
                    
                except Exception as e:
                    logger.error(f"Scan error: {e}")
                    time.sleep(0.5)
        
        self._scan_thread = threading.Thread(target=scan_loop, daemon=True)
        self._scan_thread.start()
        logger.info("RF scan started")
    
    def stop_scan(self) -> None:
        """Stop RF scanning"""
        self._running = False
        self._send_command(self.CMD_SCAN_STOP)
        
        if self._scan_thread:
            self._scan_thread.join(timeout=5.0)
        
        logger.info("RF scan stopped")
    
    # ═══════════════════════════════════════════════════════════════════════════
    # CCCE INTEGRATION
    # ═══════════════════════════════════════════════════════════════════════════
    
    def on_sample(self, callback: Callable[[RFSample], None]) -> None:
        """Register sample callback"""
        self.sample_callbacks.append(callback)
    
    def get_ccce_features(self, window_seconds: float = 60.0) -> Dict[str, Any]:
        """Extract CCCE-relevant features from recent samples"""
        now = time.time()
        
        with self._lock:
            recent = [s for s in self.samples if now - s.timestamp < window_seconds]
        
        if not recent:
            return {
                "sample_count": 0,
                "avg_signal_strength": 0.0,
                "avg_entropy": 1.0,
                "frequency_spread": 0,
                "dominant_band": "unknown"
            }
        
        # Aggregate statistics
        strengths = [s.signal_strength for s in recent]
        entropies = [s.entropy for s in recent]
        frequencies = [s.frequency_mhz for s in recent]
        
        # Band distribution
        band_counts: Dict[str, int] = {}
        for s in recent:
            band_counts[s.band] = band_counts.get(s.band, 0) + 1
        
        dominant_band = max(band_counts, key=band_counts.get) if band_counts else "unknown"
        
        return {
            "sample_count": len(recent),
            "avg_signal_strength": sum(strengths) / len(strengths),
            "avg_entropy": sum(entropies) / len(entropies),
            "min_rssi_dbm": min(s.rssi_dbm for s in recent),
            "max_rssi_dbm": max(s.rssi_dbm for s in recent),
            "frequency_spread": max(frequencies) - min(frequencies) if frequencies else 0,
            "frequency_center_mhz": sum(frequencies) / len(frequencies),
            "dominant_band": dominant_band,
            "band_distribution": band_counts,
            "modulations": list(set(s.modulation for s in recent))
        }
    
    def to_ccce_event(self, sample: RFSample) -> Dict[str, Any]:
        """Convert RF sample to CCCE event format"""
        return {
            "domain": "rf",
            "device_id": "scimitar_elite_se",
            "timestamp": sample.timestamp,
            "features": sample.to_dict(),
            "signal_strength": sample.signal_strength,
            "entropy": sample.entropy
        }


class ScimitarCCCEAdapter:
    """
    Adapter that bridges Scimitar to CCCE Engine.
    
    Automatically converts RF samples to CCCE events
    and injects them into the coherence pipeline.
    """
    
    def __init__(self, scimitar: ScimitarInterface, ccce_engine: Any = None):
        self.scimitar = scimitar
        self.ccce = ccce_engine
        
        # Register callback
        scimitar.on_sample(self._on_sample)
    
    def _on_sample(self, sample: RFSample) -> None:
        """Handle RF sample and inject into CCCE"""
        if self.ccce:
            event_data = self.scimitar.to_ccce_event(sample)
            self.ccce.ingest_raw(**event_data)


# ═══════════════════════════════════════════════════════════════════════════════
# CLI ENTRY POINT
# ═══════════════════════════════════════════════════════════════════════════════

def main():
    """CLI entry point"""
    import argparse
    
    parser = argparse.ArgumentParser(description="Scimitar Elite Wireless SE")
    parser.add_argument("--device", type=str, help="Serial device path")
    parser.add_argument("--simulate", action="store_true", help="Run in simulation mode")
    parser.add_argument("--output", type=str, help="Output file for samples")
    
    args = parser.parse_args()
    
    scimitar = ScimitarInterface(
        device_path=args.device,
        simulate=args.simulate
    )
    
    output_file = open(args.output, 'a') if args.output else None
    
    def log_sample(sample: RFSample):
        line = json.dumps(sample.to_dict())
        if output_file:
            output_file.write(line + "\n")
            output_file.flush()
        logger.info(f"Sample: {sample.frequency_mhz}MHz RSSI={sample.rssi_dbm}dBm")
    
    scimitar.on_sample(log_sample)
    
    try:
        if scimitar.connect():
            scimitar.start_scan(ScanConfig(
                mode=ScanMode.CONTINUOUS,
                bands=[Band.ISM_2_4GHZ, Band.ISM_5GHZ]
            ))
            
            while True:
                time.sleep(5)
                features = scimitar.get_ccce_features()
                logger.info(f"CCCE Features: {json.dumps(features, indent=2)}")
        else:
            logger.error("Failed to connect")
    except KeyboardInterrupt:
        scimitar.stop_scan()
        scimitar.disconnect()
    finally:
        if output_file:
            output_file.close()


if __name__ == "__main__":
    main()
