"""
Data validation utilities for experimental data quality control.
"""

import numpy as np
from typing import Dict, List, Any, Optional, Tuple, Union
import warnings

from ..core import DiffractionData, SpectroscopyData


def validate_experimental_data(
    data: Union[DiffractionData, SpectroscopyData],
    strict: bool = False
) -> Dict[str, Any]:
    """
    Validate experimental data for quality and consistency.
    
    Parameters
    ----------
    data : DiffractionData or SpectroscopyData
        Data to validate
    strict : bool
        If True, raises exceptions on validation failures
        
    Returns
    -------
    dict
        Validation results with warnings and suggestions
    """
    results = {
        'is_valid': True,
        'warnings': [],
        'errors': [],
        'suggestions': [],
        'statistics': {}
    }
    
    if isinstance(data, DiffractionData):
        results.update(_validate_diffraction_data(data, strict))
    elif isinstance(data, SpectroscopyData):
        results.update(_validate_spectroscopy_data(data, strict))
    else:
        results['is_valid'] = False
        results['errors'].append("Unknown data type")
    
    return results


def _validate_diffraction_data(data: DiffractionData, strict: bool) -> Dict[str, Any]:
    """Validate diffraction data specifically."""
    results = {
        'warnings': [],
        'errors': [],
        'suggestions': [],
        'statistics': {}
    }
    
    # Check data shape consistency
    if len(data.time_delays) != data.patterns.shape[0]:
        error_msg = "Time delays length doesn't match number of patterns"
        results['errors'].append(error_msg)
        if strict:
            raise ValueError(error_msg)
    
    # Check for NaN or infinite values
    nan_count = np.sum(np.isnan(data.patterns))
    inf_count = np.sum(np.isinf(data.patterns))
    
    if nan_count > 0:
        warning_msg = f"Found {nan_count} NaN values in diffraction patterns"
        results['warnings'].append(warning_msg)
        if strict:
            raise ValueError(warning_msg)
    
    if inf_count > 0:
        warning_msg = f"Found {inf_count} infinite values in diffraction patterns"
        results['warnings'].append(warning_msg)
        if strict:
            raise ValueError(warning_msg)
    
    # Check for negative values (which might indicate background subtraction issues)
    negative_count = np.sum(data.patterns < 0)
    if negative_count > data.patterns.size * 0.1:  # More than 10% negative
        warning_msg = f"Large number of negative values ({negative_count}) - check background subtraction"
        results['warnings'].append(warning_msg)
    
    # Check time ordering
    if not np.all(np.diff(data.time_delays) > 0):
        if not np.all(np.diff(data.time_delays) >= 0):
            error_msg = "Time delays are not monotonically increasing"
            results['errors'].append(error_msg)
            if strict:
                raise ValueError(error_msg)
        else:
            warning_msg = "Some time delays are repeated"
            results['warnings'].append(warning_msg)
    
    # Check Q-values if present
    if data.q_values is not None:
        if len(data.q_values) != data.patterns.shape[1]:
            error_msg = "Q-values length doesn't match pattern dimensions"
            results['errors'].append(error_msg)
            if strict:
                raise ValueError(error_msg)
        
        if not np.all(np.diff(data.q_values) > 0):
            warning_msg = "Q-values are not monotonically increasing"
            results['warnings'].append(warning_msg)
        
        if np.min(data.q_values) < 0:
            warning_msg = "Negative Q-values found"
            results['warnings'].append(warning_msg)
    
    # Statistical analysis
    results['statistics'] = {
        'n_time_points': len(data.time_delays),
        'n_q_points': data.patterns.shape[1] if len(data.patterns.shape) > 1 else 1,
        'time_range_fs': (float(np.min(data.time_delays)), float(np.max(data.time_delays))),
        'pattern_intensity_range': (float(np.min(data.patterns)), float(np.max(data.patterns))),
        'mean_intensity': float(np.mean(data.patterns)),
        'std_intensity': float(np.std(data.patterns)),
        'nan_fraction': nan_count / data.patterns.size,
        'negative_fraction': negative_count / data.patterns.size
    }
    
    # Quality suggestions
    if data.q_values is None:
        results['suggestions'].append("Consider adding Q-value calibration for better analysis")
    
    if len(data.time_delays) < 20:
        results['suggestions'].append("Limited time sampling - consider more time points for better dynamics")
    
    if results['statistics']['negative_fraction'] > 0.05:
        results['suggestions'].append("High fraction of negative values - check background subtraction")
    
    return results


def _validate_spectroscopy_data(data: SpectroscopyData, strict: bool) -> Dict[str, Any]:
    """Validate spectroscopy data specifically."""
    results = {
        'warnings': [],
        'errors': [],
        'suggestions': [],
        'statistics': {}
    }
    
    # Check data shape consistency
    if data.has_time_resolution and len(data.time_delays) != data.spectra.shape[0]:
        error_msg = "Time delays length doesn't match number of spectra"
        results['errors'].append(error_msg)
        if strict:
            raise ValueError(error_msg)
    
    if len(data.energy_axis) != data.spectra.shape[1]:
        error_msg = "Energy axis length doesn't match spectra dimensions"
        results['errors'].append(error_msg)
        if strict:
            raise ValueError(error_msg)
    
    if data.has_angular_resolution and len(data.angle_axis) != data.spectra.shape[2]:
        error_msg = "Angle axis length doesn't match spectra dimensions"
        results['errors'].append(error_msg)
        if strict:
            raise ValueError(error_msg)
    
    # Check for NaN or infinite values
    nan_count = np.sum(np.isnan(data.spectra))
    inf_count = np.sum(np.isinf(data.spectra))
    
    if nan_count > 0:
        warning_msg = f"Found {nan_count} NaN values in spectra"
        results['warnings'].append(warning_msg)
        if strict:
            raise ValueError(warning_msg)
    
    if inf_count > 0:
        warning_msg = f"Found {inf_count} infinite values in spectra"
        results['warnings'].append(warning_msg)
        if strict:
            raise ValueError(warning_msg)
    
    # Check for negative values
    negative_count = np.sum(data.spectra < 0)
    if negative_count > data.spectra.size * 0.1:
        warning_msg = f"Large number of negative values ({negative_count}) - check background subtraction"
        results['warnings'].append(warning_msg)
    
    # Check energy axis
    if not np.all(np.diff(data.energy_axis) > 0):
        error_msg = "Energy axis is not monotonically increasing"
        results['errors'].append(error_msg)
        if strict:
            raise ValueError(error_msg)
    
    if np.min(data.energy_axis) < 0:
        warning_msg = "Negative kinetic energies found"
        results['warnings'].append(warning_msg)
    
    # Check angle axis if present
    if data.has_angular_resolution:
        if np.min(data.angle_axis) < 0 or np.max(data.angle_axis) > 360:
            warning_msg = "Angles outside 0-360° range"
            results['warnings'].append(warning_msg)
    
    # Check time ordering if present
    if data.has_time_resolution:
        if not np.all(np.diff(data.time_delays) > 0):
            if not np.all(np.diff(data.time_delays) >= 0):
                error_msg = "Time delays are not monotonically increasing"
                results['errors'].append(error_msg)
                if strict:
                    raise ValueError(error_msg)
    
    # Statistical analysis
    results['statistics'] = {
        'n_time_points': len(data.time_delays) if data.has_time_resolution else 1,
        'n_energy_points': len(data.energy_axis),
        'n_angle_points': len(data.angle_axis) if data.has_angular_resolution else 1,
        'energy_range_eV': (float(np.min(data.energy_axis)), float(np.max(data.energy_axis))),
        'spectra_intensity_range': (float(np.min(data.spectra)), float(np.max(data.spectra))),
        'mean_intensity': float(np.mean(data.spectra)),
        'std_intensity': float(np.std(data.spectra)),
        'nan_fraction': nan_count / data.spectra.size,
        'negative_fraction': negative_count / data.spectra.size,
        'has_time_resolution': data.has_time_resolution,
        'has_angular_resolution': data.has_angular_resolution
    }
    
    if data.has_time_resolution:
        results['statistics']['time_range_fs'] = (
            float(np.min(data.time_delays)), 
            float(np.max(data.time_delays))
        )
    
    if data.has_angular_resolution:
        results['statistics']['angle_range_deg'] = (
            float(np.min(data.angle_axis)), 
            float(np.max(data.angle_axis))
        )
    
    # Quality suggestions
    if not data.has_time_resolution:
        results['suggestions'].append("No time resolution - consider time-resolved measurements for dynamics")
    
    if not data.has_angular_resolution:
        results['suggestions'].append("No angular resolution - consider angle-resolved measurements for complete characterization")
    
    if data.has_time_resolution and len(data.time_delays) < 15:
        results['suggestions'].append("Limited time sampling - consider more time points")
    
    if results['statistics']['negative_fraction'] > 0.05:
        results['suggestions'].append("High fraction of negative values - check background subtraction")
    
    energy_range = np.max(data.energy_axis) - np.min(data.energy_axis)
    if energy_range < 2.0:
        results['suggestions'].append("Limited energy range - consider wider energy window")
    
    return results


def check_data_quality(
    data: Union[DiffractionData, SpectroscopyData],
    signal_to_noise_threshold: float = 2.0
) -> Dict[str, Any]:
    """
    Perform signal-to-noise analysis and quality assessment.
    
    Parameters
    ----------
    data : DiffractionData or SpectroscopyData
        Data to analyze
    signal_to_noise_threshold : float
        Minimum acceptable signal-to-noise ratio
        
    Returns
    -------
    dict
        Quality assessment results
    """
    if isinstance(data, DiffractionData):
        signal_matrix = data.patterns
    else:
        # For spectroscopy, sum over non-time dimensions
        signal_matrix = data.spectra
        if signal_matrix.ndim > 2:
            signal_matrix = np.sum(signal_matrix, axis=tuple(range(2, signal_matrix.ndim)))
    
    # Estimate noise from high-frequency components
    # Use the difference between adjacent points as noise estimate
    noise_estimate = np.std(np.diff(signal_matrix, axis=1))
    
    # Signal is the mean absolute value
    signal_estimate = np.mean(np.abs(signal_matrix))
    
    snr = signal_estimate / noise_estimate if noise_estimate > 0 else np.inf
    
    results = {
        'signal_to_noise_ratio': float(snr),
        'signal_estimate': float(signal_estimate),
        'noise_estimate': float(noise_estimate),
        'quality_grade': 'A' if snr > 10 else 'B' if snr > 5 else 'C' if snr > signal_to_noise_threshold else 'D',
        'passes_threshold': snr >= signal_to_noise_threshold
    }
    
    return results


def suggest_analysis_parameters(
    data: Union[DiffractionData, SpectroscopyData]
) -> Dict[str, Any]:
    """
    Suggest analysis parameters based on data characteristics.
    
    Parameters
    ----------
    data : DiffractionData or SpectroscopyData
        Data to analyze
        
    Returns
    -------
    dict
        Suggested analysis parameters
    """
    suggestions = {}
    
    if isinstance(data, DiffractionData):
        # Suggest time zero search range
        time_range = np.max(data.time_delays) - np.min(data.time_delays)
        suggestions['time_zero_search_range'] = (
            np.min(data.time_delays),
            np.min(data.time_delays) + time_range * 0.3
        )
        
        # Suggest frequency analysis range based on time sampling
        dt = np.mean(np.diff(data.time_delays))
        max_freq = 0.5 / dt * 1000  # Nyquist frequency in THz (assuming dt in fs)
        suggestions['frequency_analysis_range'] = (0.1, min(max_freq, 10.0))
        
        # Suggest Q-range for analysis if available
        if data.q_values is not None:
            q_range = np.max(data.q_values) - np.min(data.q_values)
            suggestions['structure_analysis_q_range'] = (
                np.min(data.q_values) + q_range * 0.1,
                np.max(data.q_values) - q_range * 0.1
            )
    
    elif isinstance(data, SpectroscopyData):
        # Suggest energy windows for population analysis
        energy_range = np.max(data.energy_axis) - np.min(data.energy_axis)
        n_windows = min(3, int(energy_range / 2))  # 2 eV per window, max 3 windows
        
        windows = []
        for i in range(n_windows):
            start = np.min(data.energy_axis) + i * energy_range / n_windows
            end = np.min(data.energy_axis) + (i + 1) * energy_range / n_windows
            windows.append((float(start), float(end)))
        
        suggestions['population_analysis_energy_windows'] = windows
        
        # Suggest anisotropy analysis energy range
        energy_mid = np.mean(data.energy_axis)
        suggestions['anisotropy_analysis_energy_range'] = (
            float(energy_mid - 1.0), 
            float(energy_mid + 1.0)
        )
    
    return suggestions
