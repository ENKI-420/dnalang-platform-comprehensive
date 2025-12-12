"""
File I/O utilities for loading and saving experimental data.
"""

import numpy as np
import h5py
import json
from pathlib import Path
from typing import Dict, Any, Optional, Union, Tuple
import pandas as pd

from ..core import DiffractionData, SpectroscopyData


def load_experimental_data(
    filepath: Union[str, Path],
    data_format: str = 'auto'
) -> Union[DiffractionData, SpectroscopyData]:
    """
    Load experimental data from various file formats.
    
    Parameters
    ----------
    filepath : str or Path
        Path to the data file
    data_format : str
        File format ('hdf5', 'csv', 'numpy', 'auto')
        
    Returns
    -------
    DiffractionData or SpectroscopyData
        Loaded experimental data
    """
    filepath = Path(filepath)
    
    if data_format == 'auto':
        # Determine format from file extension
        if filepath.suffix in ['.h5', '.hdf5']:
            data_format = 'hdf5'
        elif filepath.suffix == '.csv':
            data_format = 'csv'
        elif filepath.suffix in ['.npy', '.npz']:
            data_format = 'numpy'
        else:
            raise ValueError(f"Cannot determine format for file: {filepath}")
    
    if data_format == 'hdf5':
        return _load_hdf5_data(filepath)
    elif data_format == 'csv':
        return _load_csv_data(filepath)
    elif data_format == 'numpy':
        return _load_numpy_data(filepath)
    else:
        raise ValueError(f"Unsupported format: {data_format}")


def _load_hdf5_data(filepath: Path) -> Union[DiffractionData, SpectroscopyData]:
    """Load data from HDF5 file."""
    with h5py.File(filepath, 'r') as f:
        # Check what type of data this is
        if 'diffraction_patterns' in f:
            return DiffractionData.from_file(filepath)
        elif 'photoelectron_spectra' in f:
            return SpectroscopyData.from_file(filepath)
        else:
            raise ValueError("HDF5 file does not contain recognized data format")


def _load_csv_data(filepath: Path) -> Union[DiffractionData, SpectroscopyData]:
    """Load data from CSV file (simplified format)."""
    # This is a basic CSV loader - real implementation would need more sophisticated parsing
    df = pd.read_csv(filepath)
    
    # Assume first column is time/energy axis, remaining columns are data
    x_axis = df.iloc[:, 0].values
    data_matrix = df.iloc[:, 1:].values
    
    # Simple heuristic: if x_axis looks like energy (0-20 eV range), it's spectroscopy
    if np.max(x_axis) < 50 and np.min(x_axis) >= 0:
        # Treat as energy axis for spectroscopy
        return SpectroscopyData(
            spectra=data_matrix.T[np.newaxis, :, :],  # Add time dimension
            energy_axis=x_axis,
            metadata={'loaded_from': str(filepath), 'format': 'csv'}
        )
    else:
        # Treat as time-resolved diffraction
        return DiffractionData(
            patterns=data_matrix,
            time_delays=x_axis,
            metadata={'loaded_from': str(filepath), 'format': 'csv'}
        )


def _load_numpy_data(filepath: Path) -> Union[DiffractionData, SpectroscopyData]:
    """Load data from numpy file."""
    if filepath.suffix == '.npz':
        data = np.load(filepath)
        
        # Look for specific keys to determine data type
        if 'diffraction_patterns' in data:
            return DiffractionData(
                patterns=data['diffraction_patterns'],
                time_delays=data['time_delays'],
                q_values=data.get('q_values'),
                metadata={'loaded_from': str(filepath), 'format': 'npz'}
            )
        elif 'photoelectron_spectra' in data:
            return SpectroscopyData(
                spectra=data['photoelectron_spectra'],
                energy_axis=data['energy_axis'],
                angle_axis=data.get('angle_axis'),
                time_delays=data.get('time_delays'),
                metadata={'loaded_from': str(filepath), 'format': 'npz'}
            )
        else:
            raise ValueError("NPZ file does not contain recognized data keys")
    
    else:  # .npy file
        data_array = np.load(filepath)
        # Simple assumption: treat as diffraction patterns
        n_times = data_array.shape[0]
        time_delays = np.arange(n_times)  # Dummy time axis
        
        return DiffractionData(
            patterns=data_array,
            time_delays=time_delays,
            metadata={'loaded_from': str(filepath), 'format': 'npy'}
        )


def save_analysis_results(
    results: Dict[str, Any],
    output_path: Union[str, Path],
    format: str = 'hdf5'
) -> None:
    """
    Save analysis results to file.
    
    Parameters
    ----------
    results : dict
        Analysis results dictionary
    output_path : str or Path
        Path for output file
    format : str
        Output format ('hdf5', 'json', 'pickle')
    """
    output_path = Path(output_path)
    
    if format == 'hdf5':
        _save_results_hdf5(results, output_path)
    elif format == 'json':
        _save_results_json(results, output_path)
    elif format == 'pickle':
        import pickle
        with open(output_path, 'wb') as f:
            pickle.dump(results, f)
    else:
        raise ValueError(f"Unsupported format: {format}")


def _save_results_hdf5(results: Dict[str, Any], filepath: Path) -> None:
    """Save results to HDF5 format."""
    with h5py.File(filepath, 'w') as f:
        for key, value in results.items():
            if isinstance(value, dict):
                # Create group for nested dictionaries
                group = f.create_group(key)
                for subkey, subvalue in value.items():
                    if isinstance(subvalue, np.ndarray):
                        group.create_dataset(subkey, data=subvalue)
                    elif isinstance(subvalue, (int, float, str, bool)):
                        group.attrs[subkey] = subvalue
            elif isinstance(value, np.ndarray):
                f.create_dataset(key, data=value)
            elif isinstance(value, (int, float, str, bool)):
                f.attrs[key] = value


def _save_results_json(results: Dict[str, Any], filepath: Path) -> None:
    """Save results to JSON format (with numpy array conversion)."""
    
    def convert_numpy(obj):
        """Convert numpy arrays to lists for JSON serialization."""
        if isinstance(obj, np.ndarray):
            return obj.tolist()
        elif isinstance(obj, dict):
            return {k: convert_numpy(v) for k, v in obj.items()}
        elif isinstance(obj, list):
            return [convert_numpy(item) for item in obj]
        else:
            return obj
    
    json_results = convert_numpy(results)
    
    with open(filepath, 'w') as f:
        json.dump(json_results, f, indent=2, default=str)


def create_sample_files(output_dir: Union[str, Path]) -> Dict[str, Path]:
    """
    Create sample data files for testing and demonstration.
    
    Parameters
    ----------
    output_dir : str or Path
        Directory to create sample files
        
    Returns
    -------
    dict
        Dictionary mapping data types to file paths
    """
    output_dir = Path(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)
    
    # Import sample data creators
    from ..core.diffraction import create_sample_diffraction_data
    from ..core.spectroscopy import create_sample_spectroscopy_data
    
    # Create and save sample diffraction data
    diffraction_data = create_sample_diffraction_data()
    diff_path = output_dir / 'sample_diffraction.h5'
    diffraction_data.to_file(diff_path)
    
    # Create and save sample spectroscopy data
    spectroscopy_data = create_sample_spectroscopy_data()
    spec_path = output_dir / 'sample_spectroscopy.h5'
    spectroscopy_data.to_file(spec_path)
    
    return {
        'diffraction': diff_path,
        'spectroscopy': spec_path
    }


def export_data_for_external_analysis(
    data: Union[DiffractionData, SpectroscopyData],
    output_path: Union[str, Path],
    format: str = 'csv'
) -> None:
    """
    Export data in format suitable for external analysis tools.
    
    Parameters
    ----------
    data : DiffractionData or SpectroscopyData
        Data to export
    output_path : str or Path
        Output file path
    format : str
        Export format ('csv', 'matlab', 'origin')
    """
    output_path = Path(output_path)
    
    if format == 'csv':
        if isinstance(data, DiffractionData):
            # Create DataFrame with time as index, q-values as columns
            if data.q_values is not None:
                df = pd.DataFrame(
                    data.patterns,
                    index=data.time_delays,
                    columns=data.q_values
                )
                df.index.name = 'Time_fs'
                df.columns.name = 'Q_inv_Angstrom'
            else:
                df = pd.DataFrame(data.patterns, index=data.time_delays)
                df.index.name = 'Time_fs'
            
            df.to_csv(output_path)
            
        elif isinstance(data, SpectroscopyData):
            # For spectroscopy, create different exports based on dimensions
            if data.has_time_resolution and not data.has_angular_resolution:
                # 2D: time vs energy
                df = pd.DataFrame(
                    data.spectra,
                    index=data.time_delays,
                    columns=data.energy_axis
                )
                df.index.name = 'Time_fs'
                df.columns.name = 'Energy_eV'
                df.to_csv(output_path)
            
            else:
                # More complex data - save as separate files
                base_path = output_path.with_suffix('')
                
                # Save main spectra
                np.savetxt(f"{base_path}_spectra.csv", 
                          data.spectra.reshape(data.spectra.shape[0], -1),
                          delimiter=',')
                
                # Save axes information
                np.savetxt(f"{base_path}_energy_axis.csv", data.energy_axis, delimiter=',')
                
                if data.has_time_resolution:
                    np.savetxt(f"{base_path}_time_axis.csv", data.time_delays, delimiter=',')
                
                if data.has_angular_resolution:
                    np.savetxt(f"{base_path}_angle_axis.csv", data.angle_axis, delimiter=',')
    
    elif format == 'matlab':
        # Save in MATLAB-compatible format
        from scipy.io import savemat
        
        if isinstance(data, DiffractionData):
            matlab_dict = {
                'diffraction_patterns': data.patterns,
                'time_delays': data.time_delays,
            }
            if data.q_values is not None:
                matlab_dict['q_values'] = data.q_values
        
        elif isinstance(data, SpectroscopyData):
            matlab_dict = {
                'photoelectron_spectra': data.spectra,
                'energy_axis': data.energy_axis,
            }
            if data.has_time_resolution:
                matlab_dict['time_delays'] = data.time_delays
            if data.has_angular_resolution:
                matlab_dict['angle_axis'] = data.angle_axis
        
        savemat(output_path, matlab_dict)
    
    else:
        raise ValueError(f"Unsupported export format: {format}")
