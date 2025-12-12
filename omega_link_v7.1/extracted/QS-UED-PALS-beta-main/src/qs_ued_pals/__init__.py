"""
QS-UED-PALS: Quantum Systems Ultrafast Electron Diffraction and Photoelectron Angular Laser Spectroscopy

A comprehensive Python framework for analyzing ultrafast electron diffraction 
and photoelectron angular laser spectroscopy data in quantum systems.
"""

__version__ = "0.1.0"
__author__ = "QS-UED-PALS Development Team"
__email__ = "contact@qs-ued-pals.org"

from .core import DiffractionData, SpectroscopyData, QuantumSystem
from .analysis import TimeResolvedAnalysis, StructuralAnalysis, QuantumStateAnalysis
from .visualization import plot_diffraction_pattern, plot_spectroscopy_data, plot_quantum_evolution

__all__ = [
    "DiffractionData",
    "SpectroscopyData", 
    "QuantumSystem",
    "TimeResolvedAnalysis",
    "StructuralAnalysis",
    "QuantumStateAnalysis",
    "plot_diffraction_pattern",
    "plot_spectroscopy_data",
    "plot_quantum_evolution",
]
