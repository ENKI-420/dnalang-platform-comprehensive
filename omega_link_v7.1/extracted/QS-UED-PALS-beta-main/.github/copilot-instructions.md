<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# QS-UED-PALS Project Instructions

This is a scientific computing project for Quantum Systems Ultrafast Electron Diffraction and Photoelectron Angular Laser Spectroscopy analysis.

## Project Context
- **Domain**: Quantum physics, ultrafast electron diffraction, photoelectron spectroscopy
- **Primary Language**: Python
- **Key Libraries**: NumPy, SciPy, matplotlib, scikit-learn, opencv-python, qutip
- **Data Types**: Time-series data, diffraction patterns, spectroscopic data, quantum state data

## Code Guidelines
1. Follow scientific Python conventions and PEP 8 style guidelines
2. Use type hints for all function parameters and return values
3. Include comprehensive docstrings with parameter descriptions and units
4. Implement proper error handling for experimental data processing
5. Use meaningful variable names that reflect physical quantities (e.g., `energy_eV`, `time_fs`)
6. Include unit conversions where appropriate using the `pint` library
7. Structure code for reproducible scientific analysis

## Data Handling
- Raw experimental data should be stored in `data/raw/`
- Processed data goes in `data/processed/`
- Analysis results in `data/results/`
- Use HDF5 format for large datasets
- Include metadata with all data files

## Analysis Patterns
- Implement data validation and quality checks
- Use vectorized operations with NumPy for performance
- Create visualization functions for each analysis step
- Write unit tests for critical calculations
- Document physical assumptions and approximations

## File Organization
- Core algorithms in `src/qs_ued_pals/core/`
- Analysis pipelines in `src/qs_ued_pals/analysis/`
- Plotting utilities in `src/qs_ued_pals/visualization/`
- Helper functions in `src/qs_ued_pals/utils/`
- Jupyter notebooks for exploration in `notebooks/`
