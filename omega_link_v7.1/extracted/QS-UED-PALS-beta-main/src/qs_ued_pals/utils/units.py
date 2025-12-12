"""
Unit conversion utilities using the Pint library.
"""

import pint
from typing import Union, Tuple
import numpy as np

# Create unit registry
ureg = pint.UnitRegistry()

# Define commonly used units in ultrafast spectroscopy
ureg.define('angstrom = 1e-10 * meter = Å = A')
ureg.define('femtosecond = 1e-15 * second = fs')
ureg.define('picosecond = 1e-12 * second = ps')
ureg.define('THz = 1e12 * hertz')


class UnitConverter:
    """
    Unit conversion utilities for QS-UED-PALS data analysis.
    
    Provides convenient methods for converting between different units
    commonly used in ultrafast spectroscopy and electron diffraction.
    """
    
    def __init__(self):
        self.ureg = ureg
    
    def energy_wavelength_conversion(
        self, 
        value: Union[float, np.ndarray], 
        from_unit: str, 
        to_unit: str
    ) -> Union[float, np.ndarray]:
        """
        Convert between energy and wavelength using E = hc/λ.
        
        Parameters
        ----------
        value : float or array
            Input value(s)
        from_unit : str
            Input unit ('eV', 'nm', 'cm-1', etc.)
        to_unit : str
            Output unit
            
        Returns
        -------
        float or array
            Converted value(s)
        """
        # Physical constants
        h = 4.135667696e-15  # eV·s (Planck constant)
        c = 2.99792458e8     # m/s (speed of light)
        
        # Convert input to eV
        if from_unit in ['eV', 'ev']:
            energy_eV = value
        elif from_unit in ['nm', 'nanometer']:
            energy_eV = (h * c * 1e9) / value  # Convert nm to eV
        elif from_unit in ['cm-1', 'wavenumber']:
            energy_eV = value * 1.239841984e-4  # Convert cm⁻¹ to eV
        elif from_unit in ['J', 'joule']:
            energy_eV = value / 1.602176634e-19  # Convert J to eV
        else:
            raise ValueError(f"Unknown input unit: {from_unit}")
        
        # Convert from eV to output unit
        if to_unit in ['eV', 'ev']:
            return energy_eV
        elif to_unit in ['nm', 'nanometer']:
            return (h * c * 1e9) / energy_eV
        elif to_unit in ['cm-1', 'wavenumber']:
            return energy_eV / 1.239841984e-4
        elif to_unit in ['J', 'joule']:
            return energy_eV * 1.602176634e-19
        else:
            raise ValueError(f"Unknown output unit: {to_unit}")
    
    def time_frequency_conversion(
        self,
        value: Union[float, np.ndarray],
        from_unit: str,
        to_unit: str
    ) -> Union[float, np.ndarray]:
        """
        Convert between time and frequency units.
        
        Parameters
        ----------
        value : float or array
            Input value(s)
        from_unit : str
            Input unit ('fs', 'ps', 'THz', 'cm-1', etc.)
        to_unit : str
            Output unit
            
        Returns
        -------
        float or array
            Converted value(s)
        """
        # Convert to base units using pint
        quantity = value * self.ureg(from_unit)
        
        if 'time' in str(quantity.dimensionality) and to_unit in ['THz', 'Hz']:
            # Convert time to frequency: f = 1/T
            freq_Hz = 1 / quantity.to('second').magnitude
            if to_unit == 'THz':
                return freq_Hz * 1e-12
            else:
                return freq_Hz
        
        elif 'frequency' in str(quantity.dimensionality) and to_unit in ['fs', 'ps', 's']:
            # Convert frequency to time: T = 1/f
            freq_Hz = quantity.to('Hz').magnitude
            time_s = 1 / freq_Hz
            return (time_s * self.ureg.second).to(to_unit).magnitude
        
        else:
            # Direct unit conversion
            return quantity.to(to_unit).magnitude
    
    def momentum_transfer_conversion(
        self,
        value: Union[float, np.ndarray],
        from_unit: str,
        to_unit: str,
        electron_energy_keV: float = None
    ) -> Union[float, np.ndarray]:
        """
        Convert momentum transfer units for electron diffraction.
        
        Parameters
        ----------
        value : float or array
            Input value(s)
        from_unit : str
            Input unit ('inv_angstrom', 'inv_nm', 'mrad', 'deg')
        to_unit : str
            Output unit
        electron_energy_keV : float, optional
            Electron beam energy in keV (needed for angle conversions)
            
        Returns
        -------
        float or array
            Converted value(s)
        """
        if from_unit in ['inv_angstrom', '1/Å', 'Å-1']:
            q_inv_angstrom = value
        elif from_unit in ['inv_nm', '1/nm', 'nm-1']:
            q_inv_angstrom = value * 10  # nm⁻¹ to Å⁻¹
        elif from_unit in ['mrad', 'milliradian'] and electron_energy_keV is not None:
            # Convert scattering angle to q
            # q = (4π/λ) sin(θ/2), where λ is electron wavelength
            lambda_pm = self.electron_wavelength_pm(electron_energy_keV)
            lambda_angstrom = lambda_pm / 100  # pm to Å
            theta_rad = value * 1e-3  # mrad to rad
            q_inv_angstrom = (4 * np.pi / lambda_angstrom) * np.sin(theta_rad / 2)
        elif from_unit in ['deg', 'degree'] and electron_energy_keV is not None:
            # Convert degrees to radians then to q
            lambda_pm = self.electron_wavelength_pm(electron_energy_keV)
            lambda_angstrom = lambda_pm / 100
            theta_rad = np.radians(value)
            q_inv_angstrom = (4 * np.pi / lambda_angstrom) * np.sin(theta_rad / 2)
        else:
            raise ValueError(f"Unknown input unit or missing electron energy: {from_unit}")
        
        # Convert to output unit
        if to_unit in ['inv_angstrom', '1/Å', 'Å-1']:
            return q_inv_angstrom
        elif to_unit in ['inv_nm', '1/nm', 'nm-1']:
            return q_inv_angstrom / 10
        elif to_unit in ['mrad', 'milliradian'] and electron_energy_keV is not None:
            lambda_pm = self.electron_wavelength_pm(electron_energy_keV)
            lambda_angstrom = lambda_pm / 100
            sin_half_theta = q_inv_angstrom * lambda_angstrom / (4 * np.pi)
            theta_rad = 2 * np.arcsin(sin_half_theta)
            return theta_rad * 1000  # rad to mrad
        elif to_unit in ['deg', 'degree'] and electron_energy_keV is not None:
            lambda_pm = self.electron_wavelength_pm(electron_energy_keV)
            lambda_angstrom = lambda_pm / 100
            sin_half_theta = q_inv_angstrom * lambda_angstrom / (4 * np.pi)
            theta_rad = 2 * np.arcsin(sin_half_theta)
            return np.degrees(theta_rad)
        else:
            raise ValueError(f"Unknown output unit or missing electron energy: {to_unit}")
    
    def electron_wavelength_pm(self, energy_keV: float) -> float:
        """
        Calculate electron de Broglie wavelength in picometers.
        
        Parameters
        ----------
        energy_keV : float
            Electron kinetic energy in keV
            
        Returns
        -------
        float
            Wavelength in picometers
        """
        # Relativistic electron wavelength
        # λ = h / p, where p = √[(E+mc²)² - (mc²)²] / c
        
        h = 6.62607015e-34  # J·s
        c = 2.99792458e8    # m/s
        m_e = 9.1093837015e-31  # kg
        e = 1.602176634e-19     # C
        
        E_J = energy_keV * 1000 * e  # Convert keV to J
        mc2_J = m_e * c**2
        
        # Relativistic momentum
        p = np.sqrt((E_J + mc2_J)**2 - mc2_J**2) / c
        
        # Wavelength in meters
        wavelength_m = h / p
        
        # Convert to picometers
        return wavelength_m * 1e12
    
    def d_spacing_to_q(self, d_angstrom: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
        """
        Convert d-spacing to momentum transfer.
        
        Parameters
        ----------
        d_angstrom : float or array
            d-spacing in Angstroms
            
        Returns
        -------
        float or array
            Momentum transfer in Å⁻¹
        """
        return 2 * np.pi / d_angstrom
    
    def q_to_d_spacing(self, q_inv_angstrom: Union[float, np.ndarray]) -> Union[float, np.ndarray]:
        """
        Convert momentum transfer to d-spacing.
        
        Parameters
        ----------
        q_inv_angstrom : float or array
            Momentum transfer in Å⁻¹
            
        Returns
        -------
        float or array
            d-spacing in Angstroms
        """
        return 2 * np.pi / q_inv_angstrom


# Create global converter instance
converter = UnitConverter()
