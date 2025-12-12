"""
Integration tests for QS-UED-PALS analysis workflows.
"""

import pytest
import numpy as np

from qs_ued_pals.core import (
    create_sample_diffraction_data,
    create_sample_spectroscopy_data,
    create_two_level_system
)
from qs_ued_pals.analysis import (
    TimeResolvedAnalysis,
    StructuralAnalysis,
    QuantumStateAnalysis
)
from qs_ued_pals.utils import validate_experimental_data


class TestAnalysisWorkflows:
    """Test complete analysis workflows."""
    
    def test_time_resolved_analysis_diffraction(self):
        """Test time-resolved analysis on diffraction data."""
        data = create_sample_diffraction_data()
        analysis = TimeResolvedAnalysis(diffraction_data=data)
        
        # Test individual methods
        time_zero = analysis.find_time_zero()
        assert isinstance(time_zero, float)
        
        decay_fit = analysis.exponential_decay_fit('diffraction')
        assert 'fit_success' in decay_fit
        
        oscillations = analysis.oscillation_analysis('diffraction')
        assert 'frequencies_THz' in oscillations
        
        pca_results = analysis.principal_component_analysis('diffraction')
        assert 'components' in pca_results
    
    def test_time_resolved_analysis_spectroscopy(self):
        """Test time-resolved analysis on spectroscopy data."""
        data = create_sample_spectroscopy_data()
        analysis = TimeResolvedAnalysis(spectroscopy_data=data)
        
        decay_fit = analysis.exponential_decay_fit('spectroscopy')
        assert 'fit_success' in decay_fit
        
        oscillations = analysis.oscillation_analysis('spectroscopy')
        assert 'frequencies_THz' in oscillations
    
    def test_structural_analysis(self):
        """Test structural analysis workflow."""
        data = create_sample_diffraction_data()
        analysis = StructuralAnalysis(data)
        
        # Test peak analysis
        peaks = analysis.peak_analysis()
        assert 'peak_positions_q' in peaks
        assert 'n_peaks' in peaks
        
        # Test RDF calculation
        r_vals, rdf = analysis.calculate_rdf()
        assert len(r_vals) == len(rdf)
        assert np.all(r_vals > 0)
        
        # Test time-resolved RDF
        times, r_vals, rdf_matrix = analysis.time_resolved_rdf()
        assert rdf_matrix.shape == (len(times), len(r_vals))
    
    def test_quantum_state_analysis(self):
        """Test quantum state analysis workflow."""
        spec_data = create_sample_spectroscopy_data()
        quantum_sys = create_two_level_system()
        
        analysis = QuantumStateAnalysis(spec_data, quantum_sys)
        
        # Test coherence analysis
        coherence = analysis.coherence_analysis()
        assert 'times' in coherence
        assert 'total_signal' in coherence
        
        # Test angular anisotropy
        if spec_data.has_angular_resolution:
            anisotropy = analysis.angular_anisotropy_analysis((3.0, 5.0))
            assert 'beta2_parameter' in anisotropy
        
        # Test theory comparison
        comparison = analysis.compare_with_theory()
        assert 'correlation_coefficient' in comparison
    
    def test_full_analysis_pipeline(self):
        """Test complete analysis pipeline."""
        # Create sample data
        diff_data = create_sample_diffraction_data()
        spec_data = create_sample_spectroscopy_data()
        quantum_sys = create_two_level_system()
        
        # Validate data
        diff_validation = validate_experimental_data(diff_data)
        spec_validation = validate_experimental_data(spec_data)
        
        assert diff_validation['is_valid']
        assert spec_validation['is_valid']
        
        # Run all analyses
        time_analysis = TimeResolvedAnalysis(diff_data, spec_data, quantum_sys)
        time_results = time_analysis.run_full_analysis()
        
        struct_analysis = StructuralAnalysis(diff_data)
        struct_results = struct_analysis.run_structural_analysis()
        
        quantum_analysis = QuantumStateAnalysis(spec_data, quantum_sys)
        quantum_results = quantum_analysis.run_quantum_analysis()
        
        # Check that all analyses produced results
        assert isinstance(time_results, dict)
        assert isinstance(struct_results, dict)
        assert isinstance(quantum_results, dict)
        
        # Check for key results
        assert 'time_zero_fs' in time_results
        assert 'peak_analysis' in struct_results
        assert 'coherence_analysis' in quantum_results


if __name__ == '__main__':
    pytest.main([__file__])
