"""
Quantum system modeling and analysis tools.
"""

import numpy as np
from typing import Optional, Dict, Any, List, Tuple
import qutip as qt


class QuantumSystem:
    """
    Quantum system representation and dynamics analysis.
    
    This class provides tools for modeling quantum systems and their
    time evolution in the context of UED and PALS experiments.
    """
    
    def __init__(
        self,
        hamiltonian: qt.Qobj,
        initial_state: qt.Qobj,
        collapse_ops: Optional[List[qt.Qobj]] = None,
        metadata: Optional[Dict[str, Any]] = None
    ):
        """
        Initialize quantum system.
        
        Parameters
        ----------
        hamiltonian : qutip.Qobj
            System Hamiltonian
        initial_state : qutip.Qobj
            Initial quantum state
        collapse_ops : list of qutip.Qobj, optional
            Collapse operators for open system dynamics
        metadata : dict, optional
            System metadata and parameters
        """
        self.hamiltonian = hamiltonian
        self.initial_state = initial_state
        self.collapse_ops = collapse_ops or []
        self.metadata = metadata or {}
        
        self._validate_system()
    
    def _validate_system(self) -> None:
        """Validate quantum system components."""
        if not self.hamiltonian.isherm:
            raise ValueError("Hamiltonian must be Hermitian")
        
        if self.hamiltonian.dims != self.initial_state.dims:
            raise ValueError("Hamiltonian and initial state dimensions must match")
        
        for i, cop in enumerate(self.collapse_ops):
            if cop.dims[0] != self.hamiltonian.dims[0]:
                raise ValueError(f"Collapse operator {i} dimensions incompatible with Hamiltonian")
    
    def time_evolution(
        self, 
        times: np.ndarray, 
        expect_ops: Optional[List[qt.Qobj]] = None,
        method: str = 'mesolve'
    ) -> qt.Result:
        """
        Compute time evolution of the quantum system.
        
        Parameters
        ----------
        times : np.ndarray
            Time points for evolution
        expect_ops : list of qutip.Qobj, optional
            Operators to compute expectation values
        method : str
            Evolution method ('sesolve' for closed system, 'mesolve' for open system)
            
        Returns
        -------
        qutip.Result
            Evolution results including states and expectation values
        """
        if method == 'sesolve' or not self.collapse_ops:
            # Closed system evolution (Schrödinger equation)
            result = qt.sesolve(
                self.hamiltonian, 
                self.initial_state, 
                times, 
                e_ops=expect_ops
            )
        elif method == 'mesolve':
            # Open system evolution (master equation)
            result = qt.mesolve(
                self.hamiltonian,
                self.initial_state,
                times,
                self.collapse_ops,
                e_ops=expect_ops
            )
        else:
            raise ValueError(f"Unknown evolution method: {method}")
        
        return result
    
    def coherence_dynamics(self, times: np.ndarray) -> Tuple[np.ndarray, np.ndarray]:
        """
        Analyze coherence dynamics of the quantum system.
        
        Parameters
        ----------
        times : np.ndarray
            Time points for analysis
            
        Returns
        -------
        tuple
            (coherence_times, coherence_values) arrays
        """
        # Define coherence operators (off-diagonal density matrix elements)
        dim = self.hamiltonian.shape[0]
        coherence_ops = []
        
        for i in range(dim):
            for j in range(i + 1, dim):
                # |i><j| + |j><i| (real part of coherence)
                op_real = qt.basis(dim, i) * qt.basis(dim, j).dag() + qt.basis(dim, j) * qt.basis(dim, i).dag()
                coherence_ops.append(op_real)
        
        result = self.time_evolution(times, expect_ops=coherence_ops)
        
        # Sum of coherences as measure of total coherence
        total_coherence = np.sum(np.abs(result.expect), axis=0)
        
        return times, total_coherence
    
    def population_dynamics(self, times: np.ndarray) -> Tuple[np.ndarray, np.ndarray]:
        """
        Analyze population dynamics of quantum states.
        
        Parameters
        ----------
        times : np.ndarray
            Time points for analysis
            
        Returns
        -------
        tuple
            (times, populations) where populations has shape (n_times, n_levels)
        """
        dim = self.hamiltonian.shape[0]
        
        # Define population operators |n><n|
        pop_ops = [qt.basis(dim, n) * qt.basis(dim, n).dag() for n in range(dim)]
        
        result = self.time_evolution(times, expect_ops=pop_ops)
        populations = np.array(result.expect).T
        
        return times, populations
    
    def add_laser_interaction(
        self, 
        laser_freq: float, 
        coupling_strength: float,
        laser_duration: float = None
    ) -> None:
        """
        Add laser interaction to the Hamiltonian.
        
        Parameters
        ----------
        laser_freq : float
            Laser frequency in atomic units
        coupling_strength : float
            Laser-matter coupling strength
        laser_duration : float, optional
            Laser pulse duration (for time-dependent Hamiltonian)
        """
        # Simple two-level approximation
        if self.hamiltonian.shape[0] >= 2:
            # Add dipole interaction term
            sigma_x = qt.sigmax()
            laser_term = coupling_strength * sigma_x
            
            # Extend to system dimensions if needed
            if self.hamiltonian.shape[0] > 2:
                laser_term = qt.tensor(laser_term, qt.qeye(self.hamiltonian.shape[0] // 2))
            
            self.hamiltonian += laser_term
            self.metadata['laser_frequency'] = laser_freq
            self.metadata['coupling_strength'] = coupling_strength
    
    def get_energy_levels(self) -> Tuple[np.ndarray, List[qt.Qobj]]:
        """
        Get energy eigenvalues and eigenstates.
        
        Returns
        -------
        tuple
            (eigenvalues, eigenstates) 
        """
        eigenvalues, eigenstates = self.hamiltonian.eigenstates()
        return eigenvalues, eigenstates
    
    def transition_dipole_moments(self) -> np.ndarray:
        """
        Calculate transition dipole moments between eigenstates.
        
        Returns
        -------
        np.ndarray
            Transition dipole moment matrix
        """
        energies, states = self.get_energy_levels()
        n_levels = len(states)
        
        # Assume dipole operator is sigma_x for simplicity
        dipole_op = qt.sigmax()
        if self.hamiltonian.shape[0] > 2:
            dipole_op = qt.tensor(dipole_op, qt.qeye(self.hamiltonian.shape[0] // 2))
        
        dipole_matrix = np.zeros((n_levels, n_levels), dtype=complex)
        
        for i in range(n_levels):
            for j in range(n_levels):
                dipole_matrix[i, j] = (states[i].dag() * dipole_op * states[j]).tr()
        
        return dipole_matrix
    
    @property
    def dimension(self) -> int:
        """Hilbert space dimension."""
        return self.hamiltonian.shape[0]
    
    def __repr__(self) -> str:
        return f"QuantumSystem(dimension={self.dimension}, n_collapse_ops={len(self.collapse_ops)})"


def create_two_level_system(
    energy_gap: float = 1.0,
    decay_rate: float = 0.01,
    dephasing_rate: float = 0.005
) -> QuantumSystem:
    """
    Create a simple two-level quantum system for testing.
    
    Parameters
    ----------
    energy_gap : float
        Energy difference between levels
    decay_rate : float  
        Spontaneous emission rate
    dephasing_rate : float
        Pure dephasing rate
        
    Returns
    -------
    QuantumSystem
        Two-level quantum system
    """
    # Two-level Hamiltonian
    H = energy_gap / 2 * qt.sigmaz()
    
    # Start in excited state
    initial_state = qt.basis(2, 1)
    
    # Collapse operators for dissipation
    collapse_ops = []
    if decay_rate > 0:
        collapse_ops.append(np.sqrt(decay_rate) * qt.sigmam())
    if dephasing_rate > 0:
        collapse_ops.append(np.sqrt(dephasing_rate) * qt.sigmaz())
    
    metadata = {
        'system_type': 'two_level',
        'energy_gap': energy_gap,
        'decay_rate': decay_rate,
        'dephasing_rate': dephasing_rate
    }
    
    return QuantumSystem(H, initial_state, collapse_ops, metadata)


def create_harmonic_oscillator(
    frequency: float = 1.0,
    n_levels: int = 10,
    initial_n: int = 3,
    damping_rate: float = 0.01
) -> QuantumSystem:
    """
    Create a quantum harmonic oscillator system.
    
    Parameters
    ----------
    frequency : float
        Oscillator frequency
    n_levels : int
        Number of Fock states to include
    initial_n : int
        Initial Fock state
    damping_rate : float
        Oscillator damping rate
        
    Returns
    -------
    QuantumSystem
        Harmonic oscillator quantum system  
    """
    # Harmonic oscillator Hamiltonian
    a = qt.destroy(n_levels)
    H = frequency * (a.dag() * a + 0.5)
    
    # Initial Fock state
    initial_state = qt.basis(n_levels, initial_n)
    
    # Collapse operators
    collapse_ops = []
    if damping_rate > 0:
        collapse_ops.append(np.sqrt(damping_rate) * a)
    
    metadata = {
        'system_type': 'harmonic_oscillator',
        'frequency': frequency,
        'n_levels': n_levels,
        'initial_n': initial_n,
        'damping_rate': damping_rate
    }
    
    return QuantumSystem(H, initial_state, collapse_ops, metadata)
