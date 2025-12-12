"""
Diffraction data handling and processing for UED experiments.
"""

import numpy as np
import h5py
from typing import Optional, Tuple, Dict, Any
from pathlib import Path
import matplotlib.pyplot as plt


class DiffractionData:
    """
    Container for ultrafast electron diffraction data and metadata.
    
    This class handles loading, processing, and basic analysis of UED data,
    including diffraction patterns, time delays, and experimental parameters.
    """
    
    def __init__(
        self,
        patterns: np.ndarray,
        time_delays: np.ndarray,
        q_values: Optional[np.ndarray] = None,
        metadata: Optional[Dict[str, Any]] = None
    ):
        """
        Initialize diffraction data container.
        
        Parameters
        ----------
        patterns : np.ndarray
            Diffraction patterns with shape (n_times, n_q) or (n_times, n_x, n_y)
        time_delays : np.ndarray
            Time delay values in femtoseconds
        q_values : np.ndarray, optional
            Momentum transfer values in inverse angstroms
        metadata : dict, optional
            Experimental metadata and parameters
        """
        self.patterns = np.asarray(patterns)
        self.time_delays = np.asarray(time_delays)
        self.q_values = q_values
        self.metadata = metadata or {}
        
        self._validate_data()
    
    def _validate_data(self) -> None:
        """Validate input data dimensions and consistency."""
        if self.patterns.ndim < 2:
            raise ValueError("Patterns must be at least 2D array")
        
        if len(self.time_delays) != self.patterns.shape[0]:
            raise ValueError("Number of time delays must match number of patterns")
        
        if self.q_values is not None:
            expected_q_len = self.patterns.shape[1] if self.patterns.ndim == 2 else None
            if expected_q_len and len(self.q_values) != expected_q_len:
                raise ValueError("Q-values length must match pattern dimensions")
    
    @classmethod
    def from_file(cls, filepath: Path) -> "DiffractionData":
        """
        Load diffraction data from HDF5 file.
        
        Parameters
        ----------
        filepath : Path
            Path to the data file
            
        Returns
        -------
        DiffractionData
            Loaded diffraction data instance
        """
        with h5py.File(filepath, 'r') as f:
            patterns = f['diffraction_patterns'][:]
            time_delays = f['time_delays'][:]
            
            # Optional data
            q_values = f['q_values'][:] if 'q_values' in f else None
            
            # Load metadata
            metadata = {}
            if 'metadata' in f:
                for key in f['metadata'].attrs:
                    metadata[key] = f['metadata'].attrs[key]
        
        return cls(patterns, time_delays, q_values, metadata)
    
    def to_file(self, filepath: Path) -> None:
        """Save diffraction data to HDF5 file."""
        with h5py.File(filepath, 'w') as f:
            f.create_dataset('diffraction_patterns', data=self.patterns)
            f.create_dataset('time_delays', data=self.time_delays)
            
            if self.q_values is not None:
                f.create_dataset('q_values', data=self.q_values)
            
            # Save metadata
            if self.metadata:
                meta_group = f.create_group('metadata')
                for key, value in self.metadata.items():
                    meta_group.attrs[key] = value
    
    def get_pattern_at_time(self, time_delay: float) -> np.ndarray:
        """
        Get diffraction pattern at specific time delay.
        
        Parameters
        ----------
        time_delay : float
            Time delay in femtoseconds
            
        Returns
        -------
        np.ndarray
            Diffraction pattern at specified time
        """
        idx = np.argmin(np.abs(self.time_delays - time_delay))
        return self.patterns[idx]
    
    def get_time_series(self, q_index: int) -> Tuple[np.ndarray, np.ndarray]:
        """
        Extract time series at specific q-value.
        
        Parameters
        ----------
        q_index : int
            Index of q-value to extract
            
        Returns
        -------
        tuple
            (time_delays, intensities) arrays
        """
        if self.patterns.ndim != 2:
            raise ValueError("Time series extraction requires 1D diffraction patterns")
        
        return self.time_delays, self.patterns[:, q_index]
    
    def subtract_background(self, background_time: float = None) -> None:
        """
        Subtract background pattern (e.g., at negative time delay).
        
        Parameters
        ----------
        background_time : float, optional
            Time delay for background pattern. If None, uses first pattern.
        """
        if background_time is None:
            background = self.patterns[0]
        else:
            background = self.get_pattern_at_time(background_time)
        
        self.patterns = self.patterns - background[np.newaxis, ...]
    
    @property
    def shape(self) -> Tuple[int, ...]:
        """Shape of the diffraction data."""
        return self.patterns.shape
    
    @property
    def n_times(self) -> int:
        """Number of time points."""
        return len(self.time_delays)
    
    def __repr__(self) -> str:
        return (f"DiffractionData(shape={self.shape}, "
                f"time_range=[{self.time_delays.min():.1f}, {self.time_delays.max():.1f}] fs)")


def create_sample_diffraction_data() -> DiffractionData:
    """
    Create sample diffraction data for testing and demonstrations.
    
    Returns
    -------
    DiffractionData
        Sample diffraction data with simulated patterns
    """
    # Simulate time-resolved diffraction experiment
    n_times = 50
    n_q = 100
    
    # Time delays from -100 fs to +1000 fs
    time_delays = np.linspace(-100, 1000, n_times)
    
    # Q-values from 0.5 to 5.0 Å⁻¹  
    q_values = np.linspace(0.5, 5.0, n_q)
    
    # Simulate diffraction patterns with time-dependent changes
    patterns = np.zeros((n_times, n_q))
    for i, t in enumerate(time_delays):
        # Base diffraction pattern
        base_pattern = np.exp(-0.1 * q_values**2) * np.cos(2 * q_values)
        
        # Add time-dependent oscillation (coherent phonon)
        oscillation = 0.1 * np.sin(2 * np.pi * t / 200) * np.exp(-t / 500) * (t > 0)
        
        # Add some noise
        noise = 0.02 * np.random.randn(n_q)
        
        patterns[i] = base_pattern * (1 + oscillation) + noise
    
    metadata = {
        'experiment_type': 'UED',
        'sample': 'test_crystal',
        'electron_energy_keV': 100,
        'pump_wavelength_nm': 800,
        'pump_fluence_mJ_cm2': 1.5,
        'created': 'sample_data'
    }
    
    return DiffractionData(patterns, time_delays, q_values, metadata)
