"""
Test suite for QS-UED-PALS core functionality.
"""

import pytest
import numpy as np
from pathlib import Path
import tempfile

from qs_ued_pals.core import (
    DiffractionData, 
    SpectroscopyData, 
    QuantumSystem,
    create_sample_diffraction_data,
    create_sample_spectroscopy_data,
    create_two_level_system
)


class TestDiffractionData:
    """Test DiffractionData class."""
    
    def test_diffraction_data_creation(self):
        """Test basic diffraction data creation."""
        n_times, n_q = 20, 50
        patterns = np.random.rand(n_times, n_q)
        time_delays = np.linspace(-50, 200, n_times)
        q_values = np.linspace(0.5, 5.0, n_q)
        
        data = DiffractionData(patterns, time_delays, q_values)
        
        assert data.shape == (n_times, n_q)
        assert len(data.time_delays) == n_times
        assert len(data.q_values) == n_q
    
    def test_diffraction_data_validation(self):
        """Test data validation."""
        patterns = np.random.rand(10, 20)
        time_delays = np.linspace(0, 100, 5)  # Wrong length
        
        with pytest.raises(ValueError):
            DiffractionData(patterns, time_delays)
    
    def test_sample_diffraction_data(self):
        """Test sample data generation."""
        data = create_sample_diffraction_data()
        
        assert isinstance(data, DiffractionData)
        assert data.n_times > 0
        assert data.q_values is not None
        assert 'experiment_type' in data.metadata
    
    def test_get_pattern_at_time(self):
        """Test time-specific pattern extraction."""
        data = create_sample_diffraction_data()
        
        # Get pattern at time closest to 0
        pattern = data.get_pattern_at_time(0.0)
        assert pattern.shape == (data.shape[1],)
    
    def test_file_io(self):
        """Test file save/load functionality."""
        data = create_sample_diffraction_data()
        
        with tempfile.NamedTemporaryFile(suffix='.h5', delete=False) as f:
            temp_path = Path(f.name)
        
        try:
            # Save and reload
            data.to_file(temp_path)
            loaded_data = DiffractionData.from_file(temp_path)
            
            np.testing.assert_array_equal(data.patterns, loaded_data.patterns)
            np.testing.assert_array_equal(data.time_delays, loaded_data.time_delays)
            np.testing.assert_array_equal(data.q_values, loaded_data.q_values)
        finally:
            temp_path.unlink()


class TestSpectroscopyData:
    """Test SpectroscopyData class."""
    
    def test_spectroscopy_data_creation(self):
        """Test basic spectroscopy data creation."""
        n_times, n_energies, n_angles = 15, 100, 36
        spectra = np.random.rand(n_times, n_energies, n_angles)
        energy_axis = np.linspace(0, 10, n_energies)
        angle_axis = np.linspace(0, 350, n_angles)
        time_delays = np.linspace(-25, 300, n_times)
        
        data = SpectroscopyData(spectra, energy_axis, angle_axis, time_delays)
        
        assert data.shape == (n_times, n_energies, n_angles)
        assert data.has_angular_resolution
        assert data.has_time_resolution
    
    def test_sample_spectroscopy_data(self):
        """Test sample data generation."""
        data = create_sample_spectroscopy_data()
        
        assert isinstance(data, SpectroscopyData)
        assert data.has_angular_resolution
        assert data.has_time_resolution
        assert 'experiment_type' in data.metadata
    
    def test_angular_integration(self):
        """Test angular integration functionality."""
        data = create_sample_spectroscopy_data()
        
        integrated = data.integrate_over_angles()
        expected_shape = (data.shape[0], data.shape[1])
        
        assert integrated.shape == expected_shape
    
    def test_energy_slice(self):
        """Test energy range extraction."""
        data = create_sample_spectroscopy_data()
        
        energy_range = (2.0, 4.0)
        energies, spectra = data.get_energy_slice(energy_range)
        
        assert np.all(energies >= energy_range[0])
        assert np.all(energies <= energy_range[1])
        assert spectra.shape[1] == len(energies)


class TestQuantumSystem:
    """Test QuantumSystem class."""
    
    def test_two_level_system(self):
        """Test two-level system creation."""
        system = create_two_level_system()
        
        assert isinstance(system, QuantumSystem)
        assert system.dimension == 2
        assert len(system.collapse_ops) > 0
    
    def test_time_evolution(self):
        """Test quantum time evolution."""
        system = create_two_level_system()
        times = np.linspace(0, 100, 50)
        
        result = system.time_evolution(times)
        
        assert hasattr(result, 'states')
        assert len(result.states) == len(times)
    
    def test_population_dynamics(self):
        """Test population dynamics calculation."""
        system = create_two_level_system()
        times = np.linspace(0, 100, 50)
        
        times_out, populations = system.population_dynamics(times)
        
        np.testing.assert_array_equal(times_out, times)
        assert populations.shape == (len(times), 2)
        assert np.allclose(np.sum(populations, axis=1), 1.0)  # Population conservation
    
    def test_coherence_dynamics(self):
        """Test coherence dynamics calculation."""
        system = create_two_level_system()
        times = np.linspace(0, 100, 50)
        
        times_out, coherence = system.coherence_dynamics(times)
        
        np.testing.assert_array_equal(times_out, times)
        assert len(coherence) == len(times)
        assert np.all(coherence >= 0)  # Coherence is non-negative


if __name__ == '__main__':
    pytest.main([__file__])
