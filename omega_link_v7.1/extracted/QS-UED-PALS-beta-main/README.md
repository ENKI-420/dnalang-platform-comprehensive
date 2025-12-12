# QS-UED-PALS: Quantum Systems Ultrafast Electron Diffraction and Photoelectron Angular Laser Spectroscopy

A comprehensive Python framework for analyzing ultrafast electron diffraction and photoelectron angular laser spectroscopy data in quantum systems.

## Overview

This project provides tools and algorithms for:
- **Ultrafast Electron Diffraction (UED)** data processing and analysis
- **Photoelectron Angular Laser Spectroscopy (PALS)** data interpretation  
- **Quantum Systems** dynamics analysis
- Time-resolved measurements of atomic and molecular systems
- Diffraction pattern analysis and structure determination

## Features

- ⚡ High-performance data processing with NumPy/SciPy
- 📊 Advanced visualization tools for spectroscopic data
- 🔬 Quantum state analysis with QuTiP integration
- 📈 Statistical analysis and machine learning capabilities
- 🧪 Experimental data validation and quality control
- 📝 Comprehensive documentation and examples

## Project Structure

```
QS-UED-PALS/
├── src/qs_ued_pals/          # Main package source code
│   ├── core/                 # Core algorithms and data structures
│   ├── analysis/             # Analysis pipelines and workflows
│   ├── visualization/        # Plotting and visualization utilities  
│   └── utils/                # Helper functions and utilities
├── tests/                    # Unit tests and integration tests
├── notebooks/                # Jupyter notebooks for analysis
├── data/                     # Data directories
│   ├── raw/                  # Raw experimental data
│   ├── processed/            # Processed/cleaned data
│   └── results/              # Analysis results and outputs
├── docs/                     # Documentation files
├── scripts/                  # Command-line scripts and tools
└── requirements.txt          # Python dependencies
```

## Installation

1. Clone the repository and navigate to the project directory
2. Create and activate a virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # On Windows: .venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Quick Start

```python
import numpy as np
from qs_ued_pals.core import DiffractionData, SpectroscopyData
from qs_ued_pals.analysis import TimeResolvedAnalysis
from qs_ued_pals.visualization import plot_diffraction_pattern

# Load experimental data
diffraction_data = DiffractionData.from_file("data/raw/experiment_001.h5")
pals_data = SpectroscopyData.from_file("data/raw/pals_001.h5")

# Perform time-resolved analysis
analysis = TimeResolvedAnalysis(diffraction_data, pals_data)
results = analysis.run_analysis()

# Visualize results
plot_diffraction_pattern(results.diffraction_evolution)
```

## Requirements

- Python 3.8+
- NumPy, SciPy, matplotlib
- scikit-learn, pandas
- QuTiP (quantum toolbox)
- OpenCV, scikit-image
- Jupyter for interactive analysis

## Development

Run tests:
```bash
python -m pytest tests/
```

Format code:
```bash
python -m black src/ tests/
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

## License

This project is released under the MIT License.

## Citation

If you use this software in your research, please cite:
```
QS-UED-PALS: A Python framework for quantum systems ultrafast electron diffraction 
and photoelectron angular laser spectroscopy analysis. (2024)
```

## Contact

For questions and support, please open an issue on the GitHub repository.
