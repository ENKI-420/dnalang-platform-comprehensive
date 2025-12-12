"""
Structural analysis tools for diffraction data.
"""

import numpy as np
from typing import Optional, Tuple, Dict, Any, List
from scipy import optimize
import matplotlib.pyplot as plt

from ..core import DiffractionData


class StructuralAnalysis:
    """
    Structural analysis tools for interpreting diffraction patterns.
    
    Provides methods for extracting structural information from UED data,
    including radial distribution functions and structural refinement.
    """
    
    def __init__(self, diffraction_data: DiffractionData):
        """
        Initialize structural analysis.
        
        Parameters
        ----------
        diffraction_data : DiffractionData
            Diffraction data for structural analysis
        """
        self.diffraction_data = diffraction_data
        self.results = {}
    
    def calculate_rdf(
        self, 
        time_index: int = 0,
        r_max: float = 10.0,
        n_points: int = 200
    ) -> Tuple[np.ndarray, np.ndarray]:
        """
        Calculate radial distribution function from diffraction pattern.
        
        Parameters
        ----------
        time_index : int
            Time index for analysis
        r_max : float
            Maximum radial distance in Angstroms
        n_points : int
            Number of points in RDF
            
        Returns
        -------
        tuple
            (r_values, rdf) arrays
        """
        if self.diffraction_data.q_values is None:
            raise ValueError("Q-values required for RDF calculation")
        
        pattern = self.diffraction_data.patterns[time_index]
        q_values = self.diffraction_data.q_values
        
        # Create radial grid
        r_values = np.linspace(0.1, r_max, n_points)
        
        # Calculate RDF using Fourier transform
        rdf = np.zeros_like(r_values)
        
        for i, r in enumerate(r_values):
            # Simplified RDF calculation (sine transform)
            integrand = q_values * pattern * np.sin(q_values * r)
            rdf[i] = np.trapz(integrand, q_values)
        
        # Normalize
        rdf = rdf / (4 * np.pi * r_values**2)
        
        return r_values, rdf
    
    def time_resolved_rdf(
        self, 
        r_max: float = 10.0,
        n_points: int = 200
    ) -> Tuple[np.ndarray, np.ndarray, np.ndarray]:
        """
        Calculate time-resolved radial distribution functions.
        
        Parameters
        ----------
        r_max : float
            Maximum radial distance
        n_points : int
            Number of radial points
            
        Returns
        -------
        tuple
            (times, r_values, rdf_matrix) arrays
        """
        times = self.diffraction_data.time_delays
        n_times = len(times)
        
        # Calculate RDF for first time point to get r_values
        r_values, _ = self.calculate_rdf(0, r_max, n_points)
        
        # Initialize RDF matrix
        rdf_matrix = np.zeros((n_times, len(r_values)))
        
        # Calculate RDF for all time points
        for i in range(n_times):
            _, rdf_matrix[i] = self.calculate_rdf(i, r_max, n_points)
        
        return times, r_values, rdf_matrix
    
    def peak_analysis(
        self, 
        time_index: int = 0,
        peak_search_range: Optional[Tuple[float, float]] = None
    ) -> Dict[str, Any]:
        """
        Analyze diffraction peaks for structural information.
        
        Parameters
        ----------
        time_index : int
            Time index for analysis
        peak_search_range : tuple, optional
            Q-range for peak search
            
        Returns
        -------
        dict
            Peak analysis results
        """
        if self.diffraction_data.q_values is None:
            raise ValueError("Q-values required for peak analysis")
        
        pattern = self.diffraction_data.patterns[time_index]
        q_values = self.diffraction_data.q_values
        
        # Apply search range if specified
        if peak_search_range is not None:
            mask = ((q_values >= peak_search_range[0]) & 
                   (q_values <= peak_search_range[1]))
            q_search = q_values[mask]
            pattern_search = pattern[mask]
        else:
            q_search = q_values
            pattern_search = pattern
        
        # Find peaks
        from scipy.signal import find_peaks
        peaks, properties = find_peaks(
            pattern_search, 
            height=np.max(pattern_search) * 0.1,
            distance=5
        )
        
        peak_positions = q_search[peaks]
        peak_intensities = pattern_search[peaks]
        
        # Calculate d-spacings (Bragg condition: d = 2π/q)
        d_spacings = 2 * np.pi / peak_positions
        
        return {
            'peak_positions_q': peak_positions,
            'peak_intensities': peak_intensities,
            'd_spacings_angstrom': d_spacings,
            'n_peaks': len(peaks)
        }
    
    def time_resolved_peak_tracking(self) -> Dict[str, Any]:
        """
        Track diffraction peaks over time to monitor structural changes.
        
        Returns
        -------
        dict
            Time-resolved peak tracking results
        """
        times = self.diffraction_data.time_delays
        n_times = len(times)
        
        # Analyze peaks at each time point
        all_peaks = []
        for i in range(n_times):
            peak_results = self.peak_analysis(i)
            all_peaks.append(peak_results)
        
        # Extract peak positions over time
        peak_positions_time = []
        peak_intensities_time = []
        
        for peak_data in all_peaks:
            peak_positions_time.append(peak_data['peak_positions_q'])
            peak_intensities_time.append(peak_data['peak_intensities'])
        
        return {
            'times': times,
            'peak_positions': peak_positions_time,
            'peak_intensities': peak_intensities_time,
            'all_peak_data': all_peaks
        }
    
    def lattice_parameter_refinement(
        self,
        crystal_system: str = 'cubic',
        initial_params: Optional[Dict[str, float]] = None
    ) -> Dict[str, Any]:
        """
        Refine lattice parameters from diffraction data.
        
        Parameters
        ----------
        crystal_system : str
            Crystal system ('cubic', 'tetragonal', 'orthorhombic', etc.)
        initial_params : dict, optional
            Initial lattice parameter guesses
            
        Returns
        -------
        dict
            Refined lattice parameters
        """
        # This is a simplified implementation
        # In practice, would use more sophisticated indexing and refinement
        
        peak_data = self.peak_analysis(0)  # Use first time point
        observed_q = peak_data['peak_positions_q']
        
        if crystal_system == 'cubic':
            # For cubic system: q_hkl = (2π/a) * sqrt(h² + k² + l²)
            def cubic_peak_positions(a, hkl_indices):
                q_calc = []
                for h, k, l in hkl_indices:
                    q_hkl = (2 * np.pi / a) * np.sqrt(h**2 + k**2 + l**2)
                    q_calc.append(q_hkl)
                return np.array(q_calc)
            
            # Assume simple cubic reflections (100), (110), (200), etc.
            hkl_list = [(1,0,0), (1,1,0), (2,0,0), (2,1,0), (2,2,0)]
            
            def residual(params):
                a = params[0]
                q_calc = cubic_peak_positions(a, hkl_list[:len(observed_q)])
                return np.sum((observed_q - q_calc)**2)
            
            # Initial guess for lattice parameter
            a_initial = initial_params.get('a', 4.0) if initial_params else 4.0
            
            result = optimize.minimize(residual, [a_initial], method='L-BFGS-B')
            
            refined_a = result.x[0]
            
            return {
                'crystal_system': crystal_system,
                'lattice_parameter_a': refined_a,
                'refinement_success': result.success,
                'residual': result.fun
            }
        
        else:
            raise NotImplementedError(f"Crystal system {crystal_system} not implemented")
    
    def strain_analysis(self, reference_time_index: int = 0) -> Dict[str, Any]:
        """
        Analyze strain evolution from diffraction peak shifts.
        
        Parameters
        ----------
        reference_time_index : int
            Index of reference time point (unstrained state)
            
        Returns
        -------
        dict
            Strain analysis results
        """
        peak_tracking = self.time_resolved_peak_tracking()
        times = peak_tracking['times']
        
        # Use reference time point
        ref_peaks = peak_tracking['peak_positions'][reference_time_index]
        
        # Calculate strain for each time point
        strain_evolution = []
        
        for i, current_peaks in enumerate(peak_tracking['peak_positions']):
            if len(current_peaks) >= len(ref_peaks):
                # Calculate strain as relative change in q-position
                # Strain ≈ -Δq/q (negative because compression increases q)
                strain = -(current_peaks[:len(ref_peaks)] - ref_peaks) / ref_peaks
                strain_evolution.append(np.mean(strain))
            else:
                strain_evolution.append(np.nan)
        
        strain_evolution = np.array(strain_evolution)
        
        return {
            'times': times,
            'strain_evolution': strain_evolution,
            'reference_time_index': reference_time_index,
            'average_strain_percent': np.nanmean(strain_evolution) * 100
        }
    
    def run_structural_analysis(self) -> Dict[str, Any]:
        """
        Run comprehensive structural analysis.
        
        Returns
        -------
        dict
            Complete structural analysis results
        """
        results = {}
        
        # Peak analysis
        results['peak_analysis'] = self.peak_analysis(0)
        results['peak_tracking'] = self.time_resolved_peak_tracking()
        
        # RDF analysis
        try:
            times, r_vals, rdf_matrix = self.time_resolved_rdf()
            results['rdf_analysis'] = {
                'times': times,
                'r_values': r_vals,
                'rdf_matrix': rdf_matrix
            }
        except:
            results['rdf_analysis'] = None
        
        # Lattice parameter refinement
        try:
            results['lattice_refinement'] = self.lattice_parameter_refinement()
        except:
            results['lattice_refinement'] = None
        
        # Strain analysis
        try:
            results['strain_analysis'] = self.strain_analysis()
        except:
            results['strain_analysis'] = None
        
        self.results = results
        return results
