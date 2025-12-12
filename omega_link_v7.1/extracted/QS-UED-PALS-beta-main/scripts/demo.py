#!/usr/bin/env python3
"""
QS-UED-PALS demonstration script.

This script demonstrates the complete workflow of the QS-UED-PALS framework,
from data creation through analysis and visualization.
"""

import numpy as np
import matplotlib.pyplot as plt
from pathlib import Path
import sys
import os

# Add src to path for imports
sys.path.insert(0, str(Path(__file__).parent.parent / 'src'))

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
from qs_ued_pals.visualization import (
    plot_diffraction_pattern,
    plot_spectroscopy_data,
    plot_time_resolved_heatmap,
    plot_quantum_evolution,
    plot_analysis_results
)
from qs_ued_pals.utils import (
    validate_experimental_data,
    save_analysis_results,
    create_sample_files,
    UnitConverter
)


def main():
    """Run the QS-UED-PALS demonstration."""
    
    print("=" * 60)
    print("QS-UED-PALS: Quantum Systems Ultrafast Electron Diffraction")
    print("and Photoelectron Angular Laser Spectroscopy Analysis")
    print("=" * 60)
    print()
    
    # Create output directories
    output_dir = Path(__file__).parent.parent
    data_dir = output_dir / 'data'
    for subdir in ['raw', 'processed', 'results']:
        (data_dir / subdir).mkdir(parents=True, exist_ok=True)
    
    # 1. Create and validate experimental data
    print("1. Creating and validating experimental data...")
    
    diffraction_data = create_sample_diffraction_data()
    spectroscopy_data = create_sample_spectroscopy_data()
    
    print(f"   Diffraction data: {diffraction_data}")
    print(f"   Spectroscopy data: {spectroscopy_data}")
    
    # Validate data quality
    diff_validation = validate_experimental_data(diffraction_data)
    spec_validation = validate_experimental_data(spectroscopy_data)
    
    print(f"   Diffraction data valid: {diff_validation['is_valid']}")
    print(f"   Spectroscopy data valid: {spec_validation['is_valid']}")
    print()
    
    # 2. Create quantum system model
    print("2. Creating quantum system model...")
    
    quantum_system = create_two_level_system(
        energy_gap=2.0,
        decay_rate=0.02,
        dephasing_rate=0.01
    )
    
    print(f"   Quantum system: {quantum_system}")
    print()
    
    # 3. Perform comprehensive analysis
    print("3. Performing comprehensive analysis...")
    
    # Time-resolved analysis
    print("   - Time-resolved analysis...")
    time_analysis = TimeResolvedAnalysis(
        diffraction_data=diffraction_data,
        spectroscopy_data=spectroscopy_data,
        quantum_system=quantum_system
    )
    time_results = time_analysis.run_full_analysis()
    
    # Structural analysis
    print("   - Structural analysis...")
    structural_analysis = StructuralAnalysis(diffraction_data)
    structural_results = structural_analysis.run_structural_analysis()
    
    # Quantum state analysis
    print("   - Quantum state analysis...")
    quantum_analysis = QuantumStateAnalysis(
        spectroscopy_data=spectroscopy_data,
        quantum_system=quantum_system
    )
    quantum_results = quantum_analysis.run_quantum_analysis()
    
    print("   Analysis complete!")
    print()
    
    # 4. Display key results
    print("4. Key Analysis Results:")
    print("-" * 30)
    
    # Time-resolved results
    if time_results.get('time_zero_fs') is not None:
        print(f"   Time zero: {time_results['time_zero_fs']:.1f} fs")
    
    if 'diffraction_decay' in time_results and time_results['diffraction_decay']['fit_success']:
        decay_time = time_results['diffraction_decay']['decay_time_fs']
        decay_err = time_results['diffraction_decay']['decay_time_err']
        print(f"   Diffraction decay time: {decay_time:.1f} ± {decay_err:.1f} fs")
    
    if 'diffraction_oscillations' in time_results:
        dom_freq = time_results['diffraction_oscillations'].get('dominant_frequency_THz')
        if dom_freq:
            print(f"   Dominant oscillation: {dom_freq:.2f} THz")
    
    # Structural results
    if 'peak_analysis' in structural_results:
        n_peaks = structural_results['peak_analysis']['n_peaks']
        print(f"   Number of diffraction peaks: {n_peaks}")
    
    # Quantum results
    if 'theory_comparison' in quantum_results and 'error' not in quantum_results['theory_comparison']:
        correlation = quantum_results['theory_comparison']['correlation_coefficient']
        print(f"   Experiment-theory correlation: {correlation:.3f}")
    
    print()
    
    # 5. Unit conversion examples
    print("5. Unit Conversion Examples:")
    print("-" * 30)
    
    converter = UnitConverter()
    
    # Energy-wavelength conversion
    photon_energy = 3.1  # eV
    wavelength = converter.energy_wavelength_conversion(photon_energy, 'eV', 'nm')
    print(f"   {photon_energy} eV photon → {wavelength:.1f} nm wavelength")
    
    # Time-frequency conversion
    period_fs = 200  # fs
    frequency_THz = converter.time_frequency_conversion(period_fs, 'fs', 'THz')
    print(f"   {period_fs} fs period → {frequency_THz:.2f} THz frequency")
    
    # Electron wavelength
    electron_energy = 100  # keV
    electron_wavelength = converter.electron_wavelength_pm(electron_energy)
    print(f"   {electron_energy} keV electrons → {electron_wavelength:.3f} pm wavelength")
    
    # d-spacing conversion
    q_value = 2.0  # Å⁻¹
    d_spacing = converter.q_to_d_spacing(q_value)
    print(f"   Q = {q_value} Å⁻¹ → d = {d_spacing:.2f} Å")
    print()
    
    # 6. Save results and create sample files
    print("6. Saving results and creating sample files...")
    
    # Combine all results
    complete_results = {
        'time_resolved': time_results,
        'structural': structural_results,
        'quantum': quantum_results,
        'validation': {
            'diffraction': diff_validation,
            'spectroscopy': spec_validation
        }
    }
    
    # Save analysis results
    results_path = data_dir / 'results' / 'demo_analysis_results.h5'
    save_analysis_results(complete_results, results_path)
    print(f"   Analysis results saved to: {results_path}")
    
    # Create sample data files
    sample_files = create_sample_files(data_dir / 'raw')
    print(f"   Sample data files created:")
    for data_type, filepath in sample_files.items():
        print(f"     {data_type}: {filepath}")
    
    print()
    
    # 7. Generate example plots (if running interactively)
    if len(sys.argv) > 1 and sys.argv[1] == '--plots':
        print("7. Generating example plots...")
        
        plots_dir = output_dir / 'plots'
        plots_dir.mkdir(exist_ok=True)
        
        # Diffraction pattern plot
        fig = plot_diffraction_pattern(diffraction_data, time_indices=[0, 20, 40])
        fig.savefig(plots_dir / 'diffraction_patterns.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        # Time-resolved heatmap
        fig = plot_time_resolved_heatmap(diffraction_data)
        fig.savefig(plots_dir / 'diffraction_heatmap.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        # Spectroscopy data
        fig = plot_spectroscopy_data(spectroscopy_data, time_indices=[0, 10, 20])
        fig.savefig(plots_dir / 'spectroscopy_data.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        # Quantum evolution
        times = np.linspace(0, 500, 100)
        fig = plot_quantum_evolution(quantum_system, times, plot_type='both')
        fig.savefig(plots_dir / 'quantum_evolution.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        # Analysis results plots
        fig = plot_analysis_results(time_results, 'time_resolved')
        fig.savefig(plots_dir / 'time_resolved_analysis.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        fig = plot_analysis_results(structural_results, 'structural')
        fig.savefig(plots_dir / 'structural_analysis.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        fig = plot_analysis_results(quantum_results, 'quantum')
        fig.savefig(plots_dir / 'quantum_analysis.png', dpi=300, bbox_inches='tight')
        plt.close(fig)
        
        print(f"   Plots saved to: {plots_dir}")
        print()
    
    # 8. Summary
    print("8. Demonstration Summary:")
    print("-" * 30)
    print("   ✓ Created sample experimental data")
    print("   ✓ Validated data quality")
    print("   ✓ Performed comprehensive analysis")
    print("   ✓ Demonstrated unit conversions")
    print("   ✓ Saved results and sample files")
    if len(sys.argv) > 1 and sys.argv[1] == '--plots':
        print("   ✓ Generated example plots")
    print()
    
    print("QS-UED-PALS demonstration complete!")
    print()
    print("Next steps:")
    print("- Explore the Jupyter notebook: notebooks/getting_started.ipynb")
    print("- Load your own data using: qs_ued_pals.utils.load_experimental_data()")
    print("- Customize analysis parameters for your specific experiments")
    print("- Extend the framework with your own analysis methods")
    print()
    print("For help and documentation, see: https://github.com/qs-ued-pals/qs-ued-pals")


if __name__ == '__main__':
    main()
