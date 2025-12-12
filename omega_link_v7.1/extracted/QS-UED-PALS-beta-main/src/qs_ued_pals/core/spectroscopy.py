"""
Spectroscopy data handling for photoelectron angular laser spectroscopy (PALS).
"""

import numpy as np
import h5py
from typing import Optional, Tuple, Dict, Any, List
from pathlib import Path


class SpectroscopyData:
    """
    Container for photoelectron angular laser spectroscopy data.
    
    Handles PALS data including photoelectron spectra, angular distributions,
    and time-resolved measurements.
    """
    
    def __init__(
        self,
        spectra: np.ndarray,
        energy_axis: np.ndarray,
        angle_axis: Optional[np.ndarray] = None,
        time_delays: Optional[np.ndarray] = None,
        metadata: Optional[Dict[str, Any]] = None
    ):
        """
        Initialize spectroscopy data container.
        
        Parameters
        ----------
        spectra : np.ndarray
            Photoelectron spectra with shape (n_times, n_energies) or 
            (n_times, n_energies, n_angles)
        energy_axis : np.ndarray
            Kinetic energy values in eV
        angle_axis : np.ndarray, optional
            Detection angles in degrees
        time_delays : np.ndarray, optional
            Time delay values in femtoseconds
        metadata : dict, optional
            Experimental metadata and parameters
        """
        self.spectra = np.asarray(spectra)
        self.energy_axis = np.asarray(energy_axis)
        self.angle_axis = angle_axis
        self.time_delays = time_delays
        self.metadata = metadata or {}
        
        self._validate_data()
    
    def _validate_data(self) -> None:
        """Validate input data dimensions and consistency."""
        if self.spectra.ndim < 2:
            raise ValueError("Spectra must be at least 2D array")
        
        # Check energy axis consistency
        energy_dim = 1 if self.spectra.ndim == 2 else 1
        if len(self.energy_axis) != self.spectra.shape[energy_dim]:
            raise ValueError("Energy axis length must match spectra dimensions")
        
        # Check angle axis if provided
        if self.angle_axis is not None and self.spectra.ndim >= 3:
            if len(self.angle_axis) != self.spectra.shape[2]:
                raise ValueError("Angle axis length must match spectra dimensions")
        
        # Check time delays if provided
        if self.time_delays is not None:
            if len(self.time_delays) != self.spectra.shape[0]:
                raise ValueError("Time delays length must match number of spectra")
    
    @classmethod
    def from_file(cls, filepath: Path) -> "SpectroscopyData":
        """Load spectroscopy data from HDF5 file."""
        with h5py.File(filepath, 'r') as f:
            spectra = f['photoelectron_spectra'][:]
            energy_axis = f['energy_axis'][:]
            
            # Optional data
            angle_axis = f['angle_axis'][:] if 'angle_axis' in f else None
            time_delays = f['time_delays'][:] if 'time_delays' in f else None
            
            # Load metadata
            metadata = {}
            if 'metadata' in f:
                for key in f['metadata'].attrs:
                    metadata[key] = f['metadata'].attrs[key]
        
        return cls(spectra, energy_axis, angle_axis, time_delays, metadata)
    
    def to_file(self, filepath: Path) -> None:
        """Save spectroscopy data to HDF5 file."""
        with h5py.File(filepath, 'w') as f:
            f.create_dataset('photoelectron_spectra', data=self.spectra)
            f.create_dataset('energy_axis', data=self.energy_axis)
            
            if self.angle_axis is not None:
                f.create_dataset('angle_axis', data=self.angle_axis)
            
            if self.time_delays is not None:
                f.create_dataset('time_delays', data=self.time_delays)
            
            # Save metadata
            if self.metadata:
                meta_group = f.create_group('metadata')
                for key, value in self.metadata.items():
                    meta_group.attrs[key] = value
    
    def get_spectrum_at_time(self, time_delay: float) -> np.ndarray:
        """Get photoelectron spectrum at specific time delay."""
        if self.time_delays is None:
            raise ValueError("No time delay information available")
        
        idx = np.argmin(np.abs(self.time_delays - time_delay))
        return self.spectra[idx]
    
    def get_energy_slice(self, energy_range: Tuple[float, float]) -> Tuple[np.ndarray, np.ndarray]:
        """
        Extract data within specific energy range.
        
        Parameters
        ----------
        energy_range : tuple
            (min_energy, max_energy) in eV
            
        Returns
        -------
        tuple
            (energy_subset, spectra_subset) arrays
        """
        mask = ((self.energy_axis >= energy_range[0]) & 
                (self.energy_axis <= energy_range[1]))
        
        return self.energy_axis[mask], self.spectra[:, mask]
    
    def get_angular_distribution(self, energy: float, time_delay: float = None) -> np.ndarray:
        """
        Get angular distribution at specific energy and time.
        
        Parameters
        ----------
        energy : float
            Kinetic energy in eV
        time_delay : float, optional
            Time delay in fs. If None, uses all times.
            
        Returns
        -------
        np.ndarray
            Angular distribution
        """
        if self.angle_axis is None:
            raise ValueError("No angular information available")
        
        # Find energy index
        energy_idx = np.argmin(np.abs(self.energy_axis - energy))
        
        if time_delay is None:
            return self.spectra[:, energy_idx, :]
        else:
            if self.time_delays is None:
                raise ValueError("No time delay information available")
            
            time_idx = np.argmin(np.abs(self.time_delays - time_delay))
            return self.spectra[time_idx, energy_idx, :]
    
    def integrate_over_angles(self, angle_range: Optional[Tuple[float, float]] = None) -> np.ndarray:
        """
        Integrate photoelectron signal over angles.
        
        Parameters
        ----------
        angle_range : tuple, optional
            (min_angle, max_angle) in degrees. If None, integrates over all angles.
            
        Returns
        -------
        np.ndarray
            Angle-integrated spectra
        """
        if self.angle_axis is None:
            return self.spectra
        
        if angle_range is None:
            return np.sum(self.spectra, axis=-1)
        else:
            mask = ((self.angle_axis >= angle_range[0]) & 
                   (self.angle_axis <= angle_range[1]))
            return np.sum(self.spectra[..., mask], axis=-1)
    
    def subtract_background(self, background_time: float = None) -> None:
        """Subtract background spectrum."""
        if self.time_delays is None:
            background = self.spectra[0]
        else:
            if background_time is None:
                background = self.spectra[0]
            else:
                background = self.get_spectrum_at_time(background_time)
        
        self.spectra = self.spectra - background
    
    @property
    def shape(self) -> Tuple[int, ...]:
        """Shape of the spectroscopy data."""
        return self.spectra.shape
    
    @property
    def has_angular_resolution(self) -> bool:
        """Whether data has angular resolution."""
        return self.angle_axis is not None
    
    @property
    def has_time_resolution(self) -> bool:
        """Whether data has time resolution."""
        return self.time_delays is not None
    
    def __repr__(self) -> str:
        shape_str = f"shape={self.shape}"
        energy_str = f"energy=[{self.energy_axis.min():.1f}, {self.energy_axis.max():.1f}] eV"
        
        extra_info = []
        if self.has_angular_resolution:
            angle_str = f"angles=[{self.angle_axis.min():.1f}, {self.angle_axis.max():.1f}]°"
            extra_info.append(angle_str)
        
        if self.has_time_resolution:
            time_str = f"time=[{self.time_delays.min():.1f}, {self.time_delays.max():.1f}] fs"
            extra_info.append(time_str)
        
        info_str = ", ".join([shape_str, energy_str] + extra_info)
        return f"SpectroscopyData({info_str})"


def create_sample_spectroscopy_data() -> SpectroscopyData:
    """
    Create sample PALS data for testing and demonstrations.
    
    Returns
    -------
    SpectroscopyData
        Sample spectroscopy data with simulated photoelectron spectra
    """
    # Simulate time-resolved PALS experiment
    n_times = 30
    n_energies = 200
    n_angles = 36  # Every 10 degrees
    
    # Time delays from -50 fs to +500 fs
    time_delays = np.linspace(-50, 500, n_times)
    
    # Energy axis from 0 to 10 eV
    energy_axis = np.linspace(0, 10, n_energies)
    
    # Angle axis from 0 to 350 degrees
    angle_axis = np.linspace(0, 350, n_angles)
    
    # Simulate photoelectron spectra with angular and time dependence
    spectra = np.zeros((n_times, n_energies, n_angles))
    
    for i, t in enumerate(time_delays):
        for j, angle in enumerate(angle_axis):
            # Base photoelectron spectrum (multiple peaks)
            peak1 = 10 * np.exp(-0.5 * ((energy_axis - 2.0) / 0.3)**2)
            peak2 = 5 * np.exp(-0.5 * ((energy_axis - 4.5) / 0.2)**2)
            peak3 = 3 * np.exp(-0.5 * ((energy_axis - 7.0) / 0.4)**2)
            
            base_spectrum = peak1 + peak2 + peak3
            
            # Angular dependence (P2 Legendre polynomial-like)
            angular_factor = 1 + 0.3 * (3 * np.cos(np.radians(angle))**2 - 1) / 2
            
            # Time dependence (population decay and oscillation)
            time_factor = 1.0
            if t > 0:
                time_factor = np.exp(-t / 200) * (1 + 0.2 * np.sin(2 * np.pi * t / 100))
            
            # Add some noise
            noise = 0.1 * np.random.randn(n_energies)
            
            spectra[i, :, j] = base_spectrum * angular_factor * time_factor + noise
    
    metadata = {
        'experiment_type': 'PALS',
        'sample': 'test_molecule',
        'probe_wavelength_nm': 400,
        'probe_photon_energy_eV': 3.1,
        'pump_wavelength_nm': 800,
        'pump_fluence_mJ_cm2': 2.0,
        'created': 'sample_data'
    }
    
    return SpectroscopyData(spectra, energy_axis, angle_axis, time_delays, metadata)
