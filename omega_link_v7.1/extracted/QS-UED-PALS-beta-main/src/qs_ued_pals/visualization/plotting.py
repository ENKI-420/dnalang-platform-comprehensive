"""
Plotting utilities for QS-UED-PALS data visualization.
"""

import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
from typing import Optional, Tuple, Dict, Any, List, Union
import seaborn as sns

from ..core import DiffractionData, SpectroscopyData, QuantumSystem

# Set scientific plotting style
plt.style.use('seaborn-v0_8-whitegrid')
sns.set_palette("husl")


def plot_diffraction_pattern(
    diffraction_data: DiffractionData,
    time_indices: Optional[Union[int, List[int]]] = None,
    q_range: Optional[Tuple[float, float]] = None,
    figsize: Tuple[float, float] = (10, 6),
    save_path: Optional[str] = None
) -> plt.Figure:
    """
    Plot diffraction patterns at specified time points.
    
    Parameters
    ----------
    diffraction_data : DiffractionData
        Diffraction data to plot
    time_indices : int or list of int, optional
        Time indices to plot. If None, plots first pattern.
    q_range : tuple, optional
        Q-value range for plotting
    figsize : tuple
        Figure size in inches
    save_path : str, optional
        Path to save the plot
        
    Returns
    -------
    matplotlib.Figure
        The created figure
    """
    fig, ax = plt.subplots(figsize=figsize)
    
    if time_indices is None:
        time_indices = [0]
    elif isinstance(time_indices, int):
        time_indices = [time_indices]
    
    # Plot patterns
    for i, time_idx in enumerate(time_indices):
        pattern = diffraction_data.patterns[time_idx]
        time_delay = diffraction_data.time_delays[time_idx]
        
        if diffraction_data.q_values is not None:
            x_axis = diffraction_data.q_values
            x_label = 'Q (Å⁻¹)'
        else:
            x_axis = np.arange(len(pattern))
            x_label = 'Pixel Index'
        
        # Apply q_range if specified
        if q_range is not None and diffraction_data.q_values is not None:
            mask = (x_axis >= q_range[0]) & (x_axis <= q_range[1])
            x_axis = x_axis[mask]
            pattern = pattern[mask]
        
        label = f't = {time_delay:.1f} fs'
        ax.plot(x_axis, pattern, label=label, linewidth=2)
    
    ax.set_xlabel(x_label, fontsize=12)
    ax.set_ylabel('Intensity (arb. units)', fontsize=12)
    ax.set_title('Diffraction Pattern', fontsize=14, fontweight='bold')
    
    if len(time_indices) > 1:
        ax.legend()
    
    ax.grid(True, alpha=0.3)
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def plot_spectroscopy_data(
    spectroscopy_data: SpectroscopyData,
    time_indices: Optional[Union[int, List[int]]] = None,
    energy_range: Optional[Tuple[float, float]] = None,
    angle: Optional[float] = None,
    figsize: Tuple[float, float] = (10, 6),
    save_path: Optional[str] = None
) -> plt.Figure:
    """
    Plot photoelectron spectra at specified time points.
    
    Parameters
    ----------
    spectroscopy_data : SpectroscopyData
        Spectroscopy data to plot
    time_indices : int or list of int, optional
        Time indices to plot
    energy_range : tuple, optional
        Energy range for plotting
    angle : float, optional
        Detection angle for angular-resolved data
    figsize : tuple
        Figure size
    save_path : str, optional
        Path to save plot
        
    Returns
    -------
    matplotlib.Figure
    """
    fig, ax = plt.subplots(figsize=figsize)
    
    if time_indices is None:
        time_indices = [0] if not spectroscopy_data.has_time_resolution else [0]
    elif isinstance(time_indices, int):
        time_indices = [time_indices]
    
    # Plot spectra
    for i, time_idx in enumerate(time_indices):
        if spectroscopy_data.has_angular_resolution and angle is not None:
            # Find closest angle index
            angle_idx = np.argmin(np.abs(spectroscopy_data.angle_axis - angle))
            spectrum = spectroscopy_data.spectra[time_idx, :, angle_idx]
            angle_label = f', θ = {angle:.0f}°'
        elif spectroscopy_data.has_angular_resolution:
            # Sum over all angles
            spectrum = np.sum(spectroscopy_data.spectra[time_idx], axis=-1)
            angle_label = ', angle-integrated'
        else:
            spectrum = spectroscopy_data.spectra[time_idx]
            angle_label = ''
        
        energy_axis = spectroscopy_data.energy_axis
        
        # Apply energy range if specified
        if energy_range is not None:
            mask = (energy_axis >= energy_range[0]) & (energy_axis <= energy_range[1])
            energy_axis = energy_axis[mask]
            spectrum = spectrum[mask]
        
        if spectroscopy_data.has_time_resolution:
            time_delay = spectroscopy_data.time_delays[time_idx]
            label = f't = {time_delay:.1f} fs{angle_label}'
        else:
            label = f'Spectrum{angle_label}'
        
        ax.plot(energy_axis, spectrum, label=label, linewidth=2)
    
    ax.set_xlabel('Kinetic Energy (eV)', fontsize=12)
    ax.set_ylabel('Photoelectron Intensity (arb. units)', fontsize=12)
    ax.set_title('Photoelectron Spectrum', fontsize=14, fontweight='bold')
    
    if len(time_indices) > 1 or angle is not None:
        ax.legend()
    
    ax.grid(True, alpha=0.3)
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def plot_time_resolved_heatmap(
    data: Union[DiffractionData, SpectroscopyData],
    data_type: str = 'auto',
    time_range: Optional[Tuple[float, float]] = None,
    vmin: Optional[float] = None,
    vmax: Optional[float] = None,
    figsize: Tuple[float, float] = (12, 8),
    save_path: Optional[str] = None
) -> plt.Figure:
    """
    Create a time-resolved heatmap of the data.
    
    Parameters
    ----------
    data : DiffractionData or SpectroscopyData
        Data to visualize
    data_type : str
        Type of data ('diffraction', 'spectroscopy', or 'auto')
    time_range : tuple, optional
        Time range for plotting
    vmin, vmax : float, optional
        Color scale limits
    figsize : tuple
        Figure size
    save_path : str, optional
        Path to save plot
        
    Returns
    -------
    matplotlib.Figure
    """
    fig, ax = plt.subplots(figsize=figsize)
    
    # Determine data type automatically if needed
    if data_type == 'auto':
        if isinstance(data, DiffractionData):
            data_type = 'diffraction'
        elif isinstance(data, SpectroscopyData):
            data_type = 'spectroscopy'
        else:
            raise ValueError("Cannot determine data type automatically")
    
    if data_type == 'diffraction':
        matrix = data.patterns
        times = data.time_delays
        y_axis = data.q_values if data.q_values is not None else np.arange(matrix.shape[1])
        y_label = 'Q (Å⁻¹)' if data.q_values is not None else 'Pixel Index'
        title = 'Time-Resolved Diffraction'
        
    elif data_type == 'spectroscopy':
        if data.has_angular_resolution:
            # Sum over angles for visualization
            matrix = np.sum(data.spectra, axis=-1)
        else:
            matrix = data.spectra
        
        times = data.time_delays if data.has_time_resolution else np.arange(matrix.shape[0])
        y_axis = data.energy_axis
        y_label = 'Kinetic Energy (eV)'
        title = 'Time-Resolved Photoelectron Spectroscopy'
    
    else:
        raise ValueError(f"Unknown data type: {data_type}")
    
    # Apply time range if specified
    if time_range is not None:
        time_mask = (times >= time_range[0]) & (times <= time_range[1])
        times = times[time_mask]
        matrix = matrix[time_mask]
    
    # Create heatmap
    extent = [times.min(), times.max(), y_axis.min(), y_axis.max()]
    
    im = ax.imshow(
        matrix.T,
        aspect='auto',
        origin='lower',
        extent=extent,
        vmin=vmin,
        vmax=vmax,
        cmap='RdYlBu_r'
    )
    
    # Add colorbar
    cbar = plt.colorbar(im, ax=ax)
    cbar.set_label('Intensity (arb. units)', fontsize=12)
    
    ax.set_xlabel('Time Delay (fs)', fontsize=12)
    ax.set_ylabel(y_label, fontsize=12)
    ax.set_title(title, fontsize=14, fontweight='bold')
    
    # Add time zero line if visible
    if times.min() < 0 < times.max():
        ax.axvline(0, color='white', linestyle='--', alpha=0.8, linewidth=2)
        ax.text(5, ax.get_ylim()[1] * 0.95, 't₀', color='white', fontsize=12, fontweight='bold')
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def plot_quantum_evolution(
    quantum_system: QuantumSystem,
    times: np.ndarray,
    plot_type: str = 'populations',
    figsize: Tuple[float, float] = (10, 6),
    save_path: Optional[str] = None
) -> plt.Figure:
    """
    Plot quantum system evolution.
    
    Parameters
    ----------
    quantum_system : QuantumSystem
        Quantum system to simulate
    times : np.ndarray
        Time points for simulation
    plot_type : str
        Type of plot ('populations', 'coherence', 'both')
    figsize : tuple
        Figure size
    save_path : str, optional
        Path to save plot
        
    Returns
    -------
    matplotlib.Figure
    """
    if plot_type == 'both':
        fig, (ax1, ax2) = plt.subplots(2, 1, figsize=(figsize[0], figsize[1] * 1.5))
        axes = [ax1, ax2]
    else:
        fig, ax = plt.subplots(figsize=figsize)
        axes = [ax]
    
    # Population dynamics
    if plot_type in ['populations', 'both']:
        times_pop, populations = quantum_system.population_dynamics(times)
        
        ax_pop = axes[0] if plot_type == 'both' else axes[0]
        
        for i in range(populations.shape[1]):
            ax_pop.plot(times_pop, populations[:, i], 
                       label=f'Level {i}', linewidth=2, marker='o', markersize=3)
        
        ax_pop.set_xlabel('Time (fs)', fontsize=12)
        ax_pop.set_ylabel('Population', fontsize=12)
        ax_pop.set_title('Quantum State Populations', fontsize=14, fontweight='bold')
        ax_pop.legend()
        ax_pop.grid(True, alpha=0.3)
        ax_pop.set_ylim(0, 1)
    
    # Coherence dynamics
    if plot_type in ['coherence', 'both']:
        times_coh, coherence = quantum_system.coherence_dynamics(times)
        
        ax_coh = axes[1] if plot_type == 'both' else axes[0]
        
        ax_coh.plot(times_coh, coherence, 'r-', linewidth=2, label='Total Coherence')
        
        ax_coh.set_xlabel('Time (fs)', fontsize=12)
        ax_coh.set_ylabel('Coherence Magnitude', fontsize=12)
        ax_coh.set_title('Quantum Coherence Dynamics', fontsize=14, fontweight='bold')
        ax_coh.grid(True, alpha=0.3)
    
    plt.tight_layout()
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def plot_analysis_results(
    results: Dict[str, Any],
    analysis_type: str,
    figsize: Tuple[float, float] = (15, 10),
    save_path: Optional[str] = None
) -> plt.Figure:
    """
    Plot comprehensive analysis results.
    
    Parameters
    ----------
    results : dict
        Analysis results dictionary
    analysis_type : str
        Type of analysis ('time_resolved', 'structural', 'quantum')
    figsize : tuple
        Figure size
    save_path : str, optional
        Path to save plot
        
    Returns
    -------
    matplotlib.Figure
    """
    if analysis_type == 'time_resolved':
        return _plot_time_resolved_results(results, figsize, save_path)
    elif analysis_type == 'structural':
        return _plot_structural_results(results, figsize, save_path)
    elif analysis_type == 'quantum':
        return _plot_quantum_results(results, figsize, save_path)
    else:
        raise ValueError(f"Unknown analysis type: {analysis_type}")


def _plot_time_resolved_results(
    results: Dict[str, Any],
    figsize: Tuple[float, float],
    save_path: Optional[str]
) -> plt.Figure:
    """Plot time-resolved analysis results."""
    fig = plt.figure(figsize=figsize)
    gs = fig.add_gridspec(2, 3, hspace=0.3, wspace=0.3)
    
    # Exponential decay fits
    if 'diffraction_decay' in results and results['diffraction_decay'].get('fit_success'):
        ax1 = fig.add_subplot(gs[0, 0])
        decay_data = results['diffraction_decay']
        
        ax1.text(0.05, 0.95, f"τ = {decay_data['decay_time_fs']:.1f} ± {decay_data['decay_time_err']:.1f} fs",
                transform=ax1.transAxes, fontsize=12, verticalalignment='top',
                bbox=dict(boxstyle='round', facecolor='wheat', alpha=0.8))
        ax1.set_title('Diffraction Decay Analysis', fontweight='bold')
        ax1.set_xlabel('Time (fs)')
        ax1.set_ylabel('Signal')
    
    # Oscillation analysis
    if 'diffraction_oscillations' in results:
        ax2 = fig.add_subplot(gs[0, 1])
        osc_data = results['diffraction_oscillations']
        
        if osc_data.get('dominant_frequency_THz') is not None:
            ax2.plot(osc_data['full_spectrum_freqs'], osc_data['full_spectrum_power'])
            ax2.axvline(osc_data['dominant_frequency_THz'], color='red', linestyle='--',
                       label=f"f = {osc_data['dominant_frequency_THz']:.2f} THz")
            ax2.legend()
        
        ax2.set_title('Frequency Analysis', fontweight='bold')
        ax2.set_xlabel('Frequency (THz)')
        ax2.set_ylabel('Power')
        ax2.set_xlim(0, 5)
    
    # PCA results
    if 'diffraction_pca' in results:
        ax3 = fig.add_subplot(gs[0, 2])
        pca_data = results['diffraction_pca']
        
        ax3.bar(range(len(pca_data['explained_variance_ratio'])), 
               pca_data['explained_variance_ratio'] * 100)
        ax3.set_title('PCA Component Analysis', fontweight='bold')
        ax3.set_xlabel('Principal Component')
        ax3.set_ylabel('Explained Variance (%)')
    
    # Spectroscopy results (if available)
    if 'spectroscopy_decay' in results:
        ax4 = fig.add_subplot(gs[1, :])
        # Plot spectroscopy-specific results
        ax4.text(0.5, 0.5, 'Spectroscopy Analysis Results', 
                transform=ax4.transAxes, ha='center', va='center', fontsize=14)
        ax4.set_title('Spectroscopy Analysis Summary', fontweight='bold')
    
    plt.suptitle('Time-Resolved Analysis Results', fontsize=16, fontweight='bold')
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def _plot_structural_results(
    results: Dict[str, Any],
    figsize: Tuple[float, float],
    save_path: Optional[str]
) -> plt.Figure:
    """Plot structural analysis results."""
    fig = plt.figure(figsize=figsize)
    gs = fig.add_gridspec(2, 2, hspace=0.3, wspace=0.3)
    
    # Peak analysis
    if 'peak_analysis' in results:
        ax1 = fig.add_subplot(gs[0, 0])
        peak_data = results['peak_analysis']
        
        ax1.scatter(peak_data['peak_positions_q'], peak_data['peak_intensities'], 
                   s=100, c='red', marker='o')
        ax1.set_title('Diffraction Peak Analysis', fontweight='bold')
        ax1.set_xlabel('Q (Å⁻¹)')
        ax1.set_ylabel('Peak Intensity')
    
    # RDF analysis
    if 'rdf_analysis' in results and results['rdf_analysis'] is not None:
        ax2 = fig.add_subplot(gs[0, 1])
        rdf_data = results['rdf_analysis']
        
        # Plot RDF at first time point
        ax2.plot(rdf_data['r_values'], rdf_data['rdf_matrix'][0])
        ax2.set_title('Radial Distribution Function', fontweight='bold')
        ax2.set_xlabel('r (Å)')
        ax2.set_ylabel('g(r)')
    
    # Strain analysis
    if 'strain_analysis' in results and results['strain_analysis'] is not None:
        ax3 = fig.add_subplot(gs[1, 0])
        strain_data = results['strain_analysis']
        
        ax3.plot(strain_data['times'], strain_data['strain_evolution'] * 100)
        ax3.set_title('Strain Evolution', fontweight='bold')
        ax3.set_xlabel('Time (fs)')
        ax3.set_ylabel('Strain (%)')
        ax3.grid(True, alpha=0.3)
    
    # Lattice parameter refinement
    if 'lattice_refinement' in results and results['lattice_refinement'] is not None:
        ax4 = fig.add_subplot(gs[1, 1])
        lattice_data = results['lattice_refinement']
        
        ax4.text(0.1, 0.8, f"Crystal System: {lattice_data['crystal_system']}", 
                transform=ax4.transAxes, fontsize=12)
        ax4.text(0.1, 0.6, f"Lattice Parameter a: {lattice_data['lattice_parameter_a']:.3f} Å", 
                transform=ax4.transAxes, fontsize=12)
        ax4.text(0.1, 0.4, f"Refinement Success: {lattice_data['refinement_success']}", 
                transform=ax4.transAxes, fontsize=12)
        ax4.set_title('Lattice Parameter Refinement', fontweight='bold')
        ax4.set_xlim(0, 1)
        ax4.set_ylim(0, 1)
        ax4.axis('off')
    
    plt.suptitle('Structural Analysis Results', fontsize=16, fontweight='bold')
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig


def _plot_quantum_results(
    results: Dict[str, Any],
    figsize: Tuple[float, float],
    save_path: Optional[str]
) -> plt.Figure:
    """Plot quantum analysis results."""
    fig = plt.figure(figsize=figsize)
    gs = fig.add_gridspec(2, 2, hspace=0.3, wspace=0.3)
    
    # Coherence analysis
    if 'coherence_analysis' in results and 'error' not in results['coherence_analysis']:
        ax1 = fig.add_subplot(gs[0, 0])
        coh_data = results['coherence_analysis']
        
        ax1.plot(coh_data['times'], coh_data['total_signal'])
        ax1.set_title('Quantum Coherence Dynamics', fontweight='bold')
        ax1.set_xlabel('Time (fs)')
        ax1.set_ylabel('Total Signal')
        ax1.grid(True, alpha=0.3)
        
        # Frequency spectrum
        ax2 = fig.add_subplot(gs[0, 1])
        ax2.plot(coh_data['frequency_axis'], coh_data['power_spectrum'])
        if len(coh_data['coherence_frequencies_THz']) > 0:
            for freq in coh_data['coherence_frequencies_THz']:
                ax2.axvline(freq, color='red', linestyle='--', alpha=0.7)
        ax2.set_title('Coherence Frequency Spectrum', fontweight='bold')
        ax2.set_xlabel('Frequency (THz)')
        ax2.set_ylabel('Power')
        ax2.set_xlim(0, 10)
    
    # Angular anisotropy
    if 'anisotropy_analysis' in results and 'error' not in results['anisotropy_analysis']:
        ax3 = fig.add_subplot(gs[1, 0])
        aniso_data = results['anisotropy_analysis']
        
        ax3.plot(aniso_data['times'], aniso_data['beta2_parameter'])
        ax3.set_title('Angular Anisotropy Parameter β₂', fontweight='bold')
        ax3.set_xlabel('Time (fs)')
        ax3.set_ylabel('β₂')
        ax3.grid(True, alpha=0.3)
    
    # Theory comparison
    if 'theory_comparison' in results and 'error' not in results['theory_comparison']:
        ax4 = fig.add_subplot(gs[1, 1])
        theory_data = results['theory_comparison']
        
        ax4.plot(theory_data['experimental_times'], theory_data['experimental_signal'], 
                'o-', label='Experiment', markersize=4)
        ax4.plot(theory_data['theoretical_times'], np.sum(theory_data['theoretical_populations'], axis=1), 
                '-', label='Theory', linewidth=2)
        
        ax4.set_title(f"Exp-Theory Comparison (r={theory_data['correlation_coefficient']:.3f})", 
                     fontweight='bold')
        ax4.set_xlabel('Time (fs)')
        ax4.set_ylabel('Normalized Signal')
        ax4.legend()
        ax4.grid(True, alpha=0.3)
    
    plt.suptitle('Quantum State Analysis Results', fontsize=16, fontweight='bold')
    
    if save_path:
        fig.savefig(save_path, dpi=300, bbox_inches='tight')
    
    return fig
