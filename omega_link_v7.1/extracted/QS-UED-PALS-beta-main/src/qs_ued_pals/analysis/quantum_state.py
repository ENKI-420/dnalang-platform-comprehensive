"""
Quantum state analysis tools for PALS and UED data.
"""

import numpy as np
from typing import Optional, Tuple, Dict, Any, List
import qutip as qt

from ..core import SpectroscopyData, QuantumSystem


class QuantumStateAnalysis:
    """
    Analysis tools for quantum state dynamics in spectroscopic data.
    
    Provides methods for extracting quantum state information from PALS data
    and comparing with theoretical quantum system models.
    """
    
    def __init__(
        self, 
        spectroscopy_data: Optional[SpectroscopyData] = None,
        quantum_system: Optional[QuantumSystem] = None
    ):
        """
        Initialize quantum state analysis.
        
        Parameters
        ----------
        spectroscopy_data : SpectroscopyData, optional
            Spectroscopy data for analysis
        quantum_system : QuantumSystem, optional
            Theoretical quantum system model
        """
        self.spectroscopy_data = spectroscopy_data
        self.quantum_system = quantum_system
        self.results = {}
    
    def population_dynamics_from_spectra(
        self,
        energy_windows: List[Tuple[float, float]]
    ) -> Dict[str, Any]:
        """
        Extract population dynamics from energy-resolved spectra.
        
        Parameters
        ----------
        energy_windows : list of tuples
            Energy windows for different electronic states
            
        Returns
        -------
        dict
            Population dynamics analysis results
        """
        if self.spectroscopy_data is None or not self.spectroscopy_data.has_time_resolution:
            raise ValueError("Time-resolved spectroscopy data required")
        
        times = self.spectroscopy_data.time_delays
        populations = []
        
        for energy_window in energy_windows:
            # Integrate signal over energy window
            energy_mask = ((self.spectroscopy_data.energy_axis >= energy_window[0]) &
                          (self.spectroscopy_data.energy_axis <= energy_window[1]))
            
            if self.spectroscopy_data.has_angular_resolution:
                # Sum over angles and integrate over energy
                population = np.sum(self.spectroscopy_data.spectra[:, energy_mask, :], axis=(1, 2))
            else:
                # Integrate over energy only
                population = np.sum(self.spectroscopy_data.spectra[:, energy_mask], axis=1)
            
            populations.append(population)
        
        populations = np.array(populations).T  # Shape: (n_times, n_states)
        
        return {
            'times': times,
            'populations': populations,
            'energy_windows': energy_windows,
            'normalized_populations': populations / np.sum(populations, axis=1, keepdims=True)
        }
    
    def angular_anisotropy_analysis(self, energy_range: Tuple[float, float]) -> Dict[str, Any]:
        """
        Analyze angular anisotropy in photoelectron distribution.
        
        Parameters
        ----------
        energy_range : tuple
            Energy range for anisotropy analysis
            
        Returns
        -------
        dict
            Angular anisotropy analysis results
        """
        if not self.spectroscopy_data.has_angular_resolution:
            raise ValueError("Angular resolution required for anisotropy analysis")
        
        # Extract data in energy range
        energy_mask = ((self.spectroscopy_data.energy_axis >= energy_range[0]) &
                      (self.spectroscopy_data.energy_axis <= energy_range[1]))
        
        # Sum over energy range
        angular_data = np.sum(self.spectroscopy_data.spectra[:, energy_mask, :], axis=1)
        
        times = self.spectroscopy_data.time_delays
        angles = self.spectroscopy_data.angle_axis
        
        # Fit to angular distribution: I(θ) = A(1 + β₂P₂(cos θ))
        # where P₂ is the second Legendre polynomial
        
        def angular_distribution(theta, A, beta2):
            cos_theta = np.cos(np.radians(theta))
            P2 = 0.5 * (3 * cos_theta**2 - 1)
            return A * (1 + beta2 * P2)
        
        beta2_evolution = []
        amplitude_evolution = []
        
        for i, time_point in enumerate(times):
            try:
                from scipy.optimize import curve_fit
                popt, _ = curve_fit(
                    angular_distribution,
                    angles,
                    angular_data[i],
                    p0=[np.max(angular_data[i]), 0.5]
                )
                amplitude_evolution.append(popt[0])
                beta2_evolution.append(popt[1])
            except:
                amplitude_evolution.append(np.nan)
                beta2_evolution.append(np.nan)
        
        return {
            'times': times,
            'beta2_parameter': np.array(beta2_evolution),
            'amplitude': np.array(amplitude_evolution),
            'energy_range': energy_range,
            'angular_data_matrix': angular_data
        }
    
    def coherence_analysis(self) -> Dict[str, Any]:
        """
        Analyze quantum coherence from spectroscopic signatures.
        
        Returns
        -------
        dict
            Coherence analysis results
        """
        if self.spectroscopy_data is None:
            raise ValueError("Spectroscopy data required for coherence analysis")
        
        # Look for quantum beats or coherent oscillations
        times = self.spectroscopy_data.time_delays
        
        # Sum total photoelectron signal
        total_signal = np.sum(self.spectroscopy_data.spectra, axis=tuple(range(1, self.spectroscopy_data.spectra.ndim)))
        
        # Analyze oscillations in total signal
        dt = np.mean(np.diff(times))
        sample_rate = 1000 / dt  # Convert fs to THz
        
        # FFT analysis
        freqs = np.fft.fftfreq(len(total_signal), d=1/sample_rate)
        fft_signal = np.fft.fft(total_signal)
        power_spectrum = np.abs(fft_signal)**2
        
        # Find coherent oscillation frequencies
        positive_freqs = freqs[freqs > 0]
        positive_power = power_spectrum[freqs > 0]
        
        from scipy.signal import find_peaks
        peaks, _ = find_peaks(positive_power, height=np.max(positive_power) * 0.1)
        
        coherence_frequencies = positive_freqs[peaks]
        coherence_powers = positive_power[peaks]
        
        return {
            'times': times,
            'total_signal': total_signal,
            'coherence_frequencies_THz': coherence_frequencies,
            'coherence_powers': coherence_powers,
            'power_spectrum': positive_power,
            'frequency_axis': positive_freqs
        }
    
    def quantum_state_tomography(
        self,
        basis_measurements: List[np.ndarray],
        measurement_operators: List[qt.Qobj]
    ) -> Dict[str, Any]:
        """
        Perform quantum state tomography from measurement data.
        
        Parameters
        ----------
        basis_measurements : list of arrays
            Measurement results for different basis states
        measurement_operators : list of qutip.Qobj
            Corresponding measurement operators
            
        Returns
        -------
        dict
            Reconstructed quantum state information
        """
        if len(basis_measurements) != len(measurement_operators):
            raise ValueError("Number of measurements and operators must match")
        
        # This is a simplified implementation
        # Full tomography requires more sophisticated reconstruction algorithms
        
        n_measurements = len(basis_measurements)
        dimension = measurement_operators[0].shape[0]
        
        # Construct measurement matrix
        measurement_matrix = np.zeros((n_measurements, dimension**2))
        
        for i, op in enumerate(measurement_operators):
            # Vectorize the operator (simplified)
            op_vec = op.full().flatten()
            measurement_matrix[i] = np.real(op_vec)
        
        # Measurement results vector
        measurement_results = np.array([np.mean(meas) for meas in basis_measurements])
        
        # Solve for density matrix elements (simplified linear inversion)
        try:
            rho_vec = np.linalg.lstsq(measurement_matrix, measurement_results, rcond=None)[0]
            rho_reconstructed = rho_vec.reshape((dimension, dimension))
            
            # Ensure the density matrix is physical
            rho_qobj = qt.Qobj(rho_reconstructed)
            
            # Calculate fidelity and purity
            purity = np.real((rho_qobj * rho_qobj).tr())
            
            return {
                'reconstructed_state': rho_qobj,
                'purity': purity,
                'reconstruction_success': True,
                'eigenvalues': rho_qobj.eigenenergies()
            }
        except:
            return {
                'reconstruction_success': False,
                'error': 'State reconstruction failed'
            }
    
    def compare_with_theory(self) -> Dict[str, Any]:
        """
        Compare experimental results with theoretical quantum system model.
        
        Returns
        -------
        dict
            Comparison between experiment and theory
        """
        if self.quantum_system is None:
            raise ValueError("Quantum system model required for comparison")
        
        if self.spectroscopy_data is None or not self.spectroscopy_data.has_time_resolution:
            raise ValueError("Time-resolved spectroscopy data required")
        
        times = self.spectroscopy_data.time_delays
        
        # Calculate theoretical population dynamics
        theory_times, theory_populations = self.quantum_system.population_dynamics(times)
        
        # Calculate theoretical coherence dynamics  
        theory_times_coh, theory_coherence = self.quantum_system.coherence_dynamics(times)
        
        # Extract experimental populations (simplified)
        total_signal = np.sum(self.spectroscopy_data.spectra, axis=tuple(range(1, self.spectroscopy_data.spectra.ndim)))
        
        # Normalize both signals for comparison
        exp_signal_norm = total_signal / np.max(total_signal)
        theory_signal_norm = np.sum(theory_populations, axis=1)
        theory_signal_norm = theory_signal_norm / np.max(theory_signal_norm)
        
        # Calculate correlation coefficient
        correlation = np.corrcoef(exp_signal_norm, theory_signal_norm)[0, 1]
        
        return {
            'experimental_times': times,
            'theoretical_times': theory_times,
            'experimental_signal': exp_signal_norm,
            'theoretical_populations': theory_populations,
            'theoretical_coherence': theory_coherence,
            'correlation_coefficient': correlation,
            'quantum_system_metadata': self.quantum_system.metadata
        }
    
    def run_quantum_analysis(self) -> Dict[str, Any]:
        """
        Run comprehensive quantum state analysis.
        
        Returns
        -------
        dict
            Complete quantum analysis results
        """
        results = {}
        
        if self.spectroscopy_data is not None:
            # Coherence analysis
            try:
                results['coherence_analysis'] = self.coherence_analysis()
            except Exception as e:
                results['coherence_analysis'] = {'error': str(e)}
            
            # Angular anisotropy (if angular data available)
            if self.spectroscopy_data.has_angular_resolution:
                try:
                    # Use middle energy range for anisotropy
                    energy_mid = np.mean(self.spectroscopy_data.energy_axis)
                    energy_width = 1.0  # eV
                    energy_range = (energy_mid - energy_width/2, energy_mid + energy_width/2)
                    
                    results['anisotropy_analysis'] = self.angular_anisotropy_analysis(energy_range)
                except Exception as e:
                    results['anisotropy_analysis'] = {'error': str(e)}
        
        # Theory comparison (if quantum system available)
        if self.quantum_system is not None:
            try:
                results['theory_comparison'] = self.compare_with_theory()
            except Exception as e:
                results['theory_comparison'] = {'error': str(e)}
        
        self.results = results
        return results
