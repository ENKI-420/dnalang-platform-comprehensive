"""
Time-resolved analysis tools for UED and PALS data.
"""

import numpy as np
from typing import Optional, Tuple, Dict, Any, List
from scipy import optimize, signal
from sklearn.decomposition import PCA
import matplotlib.pyplot as plt

from ..core import DiffractionData, SpectroscopyData, QuantumSystem


class TimeResolvedAnalysis:
    """
    Comprehensive time-resolved analysis for UED and PALS experiments.
    
    This class provides methods for analyzing time-dependent changes in
    diffraction patterns and photoelectron spectra.
    """
    
    def __init__(
        self, 
        diffraction_data: Optional[DiffractionData] = None,
        spectroscopy_data: Optional[SpectroscopyData] = None,
        quantum_system: Optional[QuantumSystem] = None
    ):
        """
        Initialize time-resolved analysis.
        
        Parameters
        ----------
        diffraction_data : DiffractionData, optional
            UED data for analysis
        spectroscopy_data : SpectroscopyData, optional
            PALS data for analysis
        quantum_system : QuantumSystem, optional
            Quantum system model for comparison
        """
        self.diffraction_data = diffraction_data
        self.spectroscopy_data = spectroscopy_data
        self.quantum_system = quantum_system
        
        self.results = {}
    
    def find_time_zero(self, method: str = 'cross_correlation') -> float:
        """
        Determine time zero from the experimental data.
        
        Parameters
        ----------
        method : str
            Method for time zero determination ('cross_correlation', 'derivative')
            
        Returns
        -------
        float
            Time zero value in femtoseconds
        """
        if self.diffraction_data is None and self.spectroscopy_data is None:
            raise ValueError("No data available for time zero determination")
        
        if method == 'cross_correlation':
            return self._time_zero_cross_correlation()
        elif method == 'derivative':
            return self._time_zero_derivative()
        else:
            raise ValueError(f"Unknown method: {method}")
    
    def _time_zero_cross_correlation(self) -> float:
        """Find time zero using cross-correlation analysis."""
        if self.diffraction_data is not None:
            # Use diffraction data
            patterns = self.diffraction_data.patterns
            times = self.diffraction_data.time_delays
            
            # Calculate difference from first pattern
            diff_patterns = patterns - patterns[0]
            
            # Sum over all q-values to get time trace
            signal_trace = np.sum(np.abs(diff_patterns), axis=1)
            
        elif self.spectroscopy_data is not None:
            # Use spectroscopy data
            spectra = self.spectroscopy_data.spectra
            times = self.spectroscopy_data.time_delays
            
            # Calculate difference from first spectrum
            diff_spectra = spectra - spectra[0]
            
            # Sum over all energies and angles
            signal_trace = np.sum(np.abs(diff_spectra), axis=tuple(range(1, diff_spectra.ndim)))
        
        # Find maximum change as time zero
        max_idx = np.argmax(signal_trace)
        return times[max_idx]
    
    def _time_zero_derivative(self) -> float:
        """Find time zero using derivative analysis."""
        if self.diffraction_data is not None:
            patterns = self.diffraction_data.patterns
            times = self.diffraction_data.time_delays
            signal_trace = np.sum(patterns, axis=1)
        elif self.spectroscopy_data is not None:
            spectra = self.spectroscopy_data.spectra
            times = self.spectroscopy_data.time_delays
            signal_trace = np.sum(spectra, axis=tuple(range(1, spectra.ndim)))
        
        # Calculate derivative
        dt = np.mean(np.diff(times))
        derivative = np.gradient(signal_trace, dt)
        
        # Find maximum absolute derivative
        max_deriv_idx = np.argmax(np.abs(derivative))
        return times[max_deriv_idx]
    
    def exponential_decay_fit(
        self, 
        data_type: str = 'diffraction',
        q_range: Optional[Tuple[float, float]] = None,
        energy_range: Optional[Tuple[float, float]] = None
    ) -> Dict[str, float]:
        """
        Fit exponential decay to time-resolved data.
        
        Parameters
        ----------
        data_type : str
            Type of data to fit ('diffraction' or 'spectroscopy')
        q_range : tuple, optional
            Q-value range for diffraction data
        energy_range : tuple, optional
            Energy range for spectroscopy data
            
        Returns
        -------
        dict
            Fit parameters including decay times and amplitudes
        """
        if data_type == 'diffraction' and self.diffraction_data is not None:
            times, signal = self._prepare_diffraction_signal(q_range)
        elif data_type == 'spectroscopy' and self.spectroscopy_data is not None:
            times, signal = self._prepare_spectroscopy_signal(energy_range)
        else:
            raise ValueError(f"Cannot fit {data_type} data - not available or invalid type")
        
        # Only use positive times for decay fit
        positive_mask = times >= 0
        times_pos = times[positive_mask]
        signal_pos = signal[positive_mask]
        
        # Define exponential decay function
        def exp_decay(t, A, tau, offset):
            return A * np.exp(-t / tau) + offset
        
        # Initial guess
        A0 = signal_pos[0] - signal_pos[-1]
        tau0 = times_pos[len(times_pos) // 2]
        offset0 = signal_pos[-1]
        
        try:
            popt, pcov = optimize.curve_fit(
                exp_decay, times_pos, signal_pos,
                p0=[A0, tau0, offset0],
                bounds=([0, 1, -np.inf], [np.inf, np.inf, np.inf])
            )
            
            # Calculate fit errors
            perr = np.sqrt(np.diag(pcov))
            
            return {
                'amplitude': popt[0],
                'decay_time_fs': popt[1],
                'offset': popt[2],
                'amplitude_err': perr[0],
                'decay_time_err': perr[1],
                'offset_err': perr[2],
                'fit_success': True
            }
        except:
            return {'fit_success': False}
    
    def oscillation_analysis(
        self,
        data_type: str = 'diffraction',
        freq_range: Tuple[float, float] = (0.1, 10.0)
    ) -> Dict[str, Any]:
        """
        Analyze oscillatory components in time-resolved data.
        
        Parameters
        ----------
        data_type : str
            Type of data to analyze
        freq_range : tuple
            Frequency range for analysis in THz
            
        Returns
        -------
        dict
            Oscillation analysis results
        """
        if data_type == 'diffraction' and self.diffraction_data is not None:
            times, signal = self._prepare_diffraction_signal()
        elif data_type == 'spectroscopy' and self.spectroscopy_data is not None:
            times, signal = self._prepare_spectroscopy_signal()
        else:
            raise ValueError(f"Cannot analyze {data_type} data - not available")
        
        # Calculate sampling rate and perform FFT
        dt = np.mean(np.diff(times))  # in fs
        sample_rate = 1000 / dt  # Convert to THz
        
        # Apply window function to reduce spectral leakage
        windowed_signal = signal * signal.hann(len(signal))
        
        # FFT analysis
        freqs = np.fft.fftfreq(len(signal), d=1/sample_rate)
        fft_signal = np.fft.fft(windowed_signal)
        power_spectrum = np.abs(fft_signal)**2
        
        # Only positive frequencies
        positive_freqs = freqs[freqs > 0]
        positive_power = power_spectrum[freqs > 0]
        
        # Find peaks within frequency range
        freq_mask = (positive_freqs >= freq_range[0]) & (positive_freqs <= freq_range[1])
        masked_freqs = positive_freqs[freq_mask]
        masked_power = positive_power[freq_mask]
        
        # Find significant peaks
        peak_indices, _ = signal.find_peaks(masked_power, height=np.max(masked_power) * 0.1)
        peak_freqs = masked_freqs[peak_indices]
        peak_powers = masked_power[peak_indices]
        
        return {
            'frequencies_THz': peak_freqs,
            'powers': peak_powers,
            'full_spectrum_freqs': positive_freqs,
            'full_spectrum_power': positive_power,
            'dominant_frequency_THz': peak_freqs[np.argmax(peak_powers)] if len(peak_freqs) > 0 else None
        }
    
    def principal_component_analysis(self, data_type: str = 'diffraction', n_components: int = 5) -> Dict[str, Any]:
        """
        Perform PCA on time-resolved data to identify main dynamics.
        
        Parameters
        ----------
        data_type : str
            Type of data for PCA
        n_components : int
            Number of principal components to extract
            
        Returns
        -------
        dict
            PCA results including components and explained variance
        """
        if data_type == 'diffraction' and self.diffraction_data is not None:
            data_matrix = self.diffraction_data.patterns
            times = self.diffraction_data.time_delays
        elif data_type == 'spectroscopy' and self.spectroscopy_data is not None:
            # Reshape to 2D for PCA
            spectra = self.spectroscopy_data.spectra
            data_matrix = spectra.reshape(spectra.shape[0], -1)
            times = self.spectroscopy_data.time_delays
        else:
            raise ValueError(f"Cannot perform PCA on {data_type} data - not available")
        
        # Perform PCA
        pca = PCA(n_components=n_components)
        transformed_data = pca.fit_transform(data_matrix)
        
        return {
            'components': pca.components_,
            'explained_variance_ratio': pca.explained_variance_ratio_,
            'transformed_data': transformed_data,
            'times': times,
            'cumulative_variance': np.cumsum(pca.explained_variance_ratio_)
        }
    
    def _prepare_diffraction_signal(self, q_range: Optional[Tuple[float, float]] = None) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare diffraction signal for analysis."""
        patterns = self.diffraction_data.patterns
        times = self.diffraction_data.time_delays
        
        if q_range is not None and self.diffraction_data.q_values is not None:
            q_mask = ((self.diffraction_data.q_values >= q_range[0]) & 
                     (self.diffraction_data.q_values <= q_range[1]))
            signal = np.sum(patterns[:, q_mask], axis=1)
        else:
            signal = np.sum(patterns, axis=1)
        
        return times, signal
    
    def _prepare_spectroscopy_signal(self, energy_range: Optional[Tuple[float, float]] = None) -> Tuple[np.ndarray, np.ndarray]:
        """Prepare spectroscopy signal for analysis."""
        spectra = self.spectroscopy_data.spectra
        times = self.spectroscopy_data.time_delays
        
        if energy_range is not None:
            energy_mask = ((self.spectroscopy_data.energy_axis >= energy_range[0]) & 
                          (self.spectroscopy_data.energy_axis <= energy_range[1]))
            if spectra.ndim == 3:  # Has angular dimension
                signal = np.sum(spectra[:, energy_mask, :], axis=(1, 2))
            else:
                signal = np.sum(spectra[:, energy_mask], axis=1)
        else:
            signal = np.sum(spectra, axis=tuple(range(1, spectra.ndim)))
        
        return times, signal
    
    def run_full_analysis(self) -> Dict[str, Any]:
        """
        Run comprehensive time-resolved analysis.
        
        Returns
        -------
        dict
            Complete analysis results
        """
        results = {}
        
        # Time zero determination
        try:
            results['time_zero_fs'] = self.find_time_zero()
        except:
            results['time_zero_fs'] = None
        
        # Exponential decay analysis
        if self.diffraction_data is not None:
            results['diffraction_decay'] = self.exponential_decay_fit('diffraction')
            results['diffraction_oscillations'] = self.oscillation_analysis('diffraction')
            results['diffraction_pca'] = self.principal_component_analysis('diffraction')
        
        if self.spectroscopy_data is not None:
            results['spectroscopy_decay'] = self.exponential_decay_fit('spectroscopy')
            results['spectroscopy_oscillations'] = self.oscillation_analysis('spectroscopy')
            results['spectroscopy_pca'] = self.principal_component_analysis('spectroscopy')
        
        self.results = results
        return results
