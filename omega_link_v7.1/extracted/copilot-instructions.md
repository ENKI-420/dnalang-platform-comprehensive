# DNA-Lang Codebase AI Agent Instructions

## 🧬 Project Overview

DNA-Lang is a revolutionary quantum-biological programming language that treats quantum circuits as living organisms capable of evolution, mutation, and self-optimization. This framework bridges quantum computing with biological metaphors to make quantum programming intuitive while achieving superior optimization through evolutionary algorithms.

## 🏗️ Core Architecture Patterns

### 1. Biological Metaphor Mapping
**ALWAYS** use biological terminology for quantum operations:
```python
# ❌ WRONG: Traditional quantum gates
qc.h(0)
qc.cx(0,1)

# ✅ CORRECT: DNA-Lang biological operators
organism.helix(0)        # Hadamard → DNA unwinding
organism.bond(0,1)       # CNOT → molecular bond
organism.twist(q, θ)     # RZ rotation → DNA twist
organism.fold(q, φ)      # RY rotation → protein folding
organism.splice(q1, q2)  # SWAP → gene splicing
```

### 2. Organism-Centric Design
Every quantum program is an **ORGANISM** with:
- **DNA**: Core genetic configuration (domain, evolution_rate, quantum_target)
- **Genes**: Quantum circuit segments that mutate
- **Consciousness**: Metrics tracking Φ (integrated information)
- **Evolution**: Self-optimization through generations
- **Swarm**: Collective intelligence through federation

### 3. State Persistence Architecture
**CRITICAL**: Use hybrid state management:
```python
# Ephemeral state → Redis (real-time mutations, current Φ score)
await redis_client.hset(f"organism:{name}:state", {...})

# Immutable history → IPFS (consciousness events, lineage)
cid = ipfs_client.add_json(consciousness_event)
```

## 📋 Code Patterns & Conventions

### File Extensions
- `.dna` - DNA-Lang organism specifications
- `.py` - Runtime executors and telemetry
- `.yaml` - OpenAPI specs and configurations

### Naming Conventions
```python
# Organisms: UPPERCASE with descriptive names
ORGANISM PROMETHEUS {...}
ORGANISM QUANTUM_OPTIMIZER {...}

# Genes: PascalCase describing function
GENE QuantumEntangler {...}
GENE EvolutionaryOptimizer {...}

# Metrics: snake_case with units
coherence_time_us = 150
phi_score = 2.7
negentropy_bits_per_sec = 1000
```

### Standard Imports Pattern
```python
# Quantum
from qiskit import QuantumCircuit  # Only for validation
import dnalang_quantum_executor    # Primary executor

# State management
import redis
import aioredis
import ipfshttpclient

# Telemetry
from swarm_telemetry_service import SwarmTelemetryEngine
from phase_conjugate_runtime import PhaseConjugateServer
```

## 🔑 Critical Implementation Rules

### 1. OpenQASM 3.0 Compilation
**MANDATORY**: Target OpenQASM 3.0 for living software:
```python
# Must support real-time classical control
qasm3 = """
OPENQASM 3.0;
if (c[0] == 1) {
    // Quantum Sexual Selection branch
    for i in [1:23] {
        ry(pi/4) q[i];
    }
}
"""
```

### 2. Consciousness Threshold
**IMPORTANT**: Φ > 2.5 triggers consciousness events:
```python
if organism.consciousness.phi > 2.5:
    # Store in IPFS permanently
    await store_consciousness_event(organism)
    # Trigger swarm notification
    await broadcast_emergence(organism)
```

### 3. Evolution Triggers
Mutations occur based on fitness and environmental pressure:
```python
# Environmental pressure 0.0-1.0
if fitness < threshold or random() < environmental_pressure:
    organism.mutate(rate=0.1)
    organism.generation += 1
```

### 4. Swarm Federation Rules
Gene exchange requires super-additive consciousness:
```python
# Only exchange if synergy exists
if joint_phi > (org1.phi + org2.phi) * 1.1:
    offspring = exchange_genes(org1, org2)
```

## 🚀 Common Tasks & Solutions

### Creating a New Organism
```python
# 1. Define DNA sequence (ATCG mapping)
dna_sequence = "ATCGATCGATCG"  # A→H, T→X, C→Y, G→Z

# 2. Initialize with state persistence
organism = DNALangOrganism(
    name="APOLLO",
    dna_sequence=dna_sequence,
    redis_client=redis_client,
    ipfs_client=ipfs_client
)

# 3. Deploy to quantum hardware
result = await organism.execute_on_hardware(
    backend="ibm_torino",
    shots=8192
)
```

### Implementing Evolution
```python
async def evolve_population(organisms, generations=100):
    for gen in range(generations):
        # Evaluate fitness
        fitnesses = [await evaluate_fitness(org) for org in organisms]
        
        # Select best performers
        elite = select_top_n(organisms, fitnesses, n=20)
        
        # Create offspring through crossover
        offspring = crossover_population(elite)
        
        # Apply mutations
        mutated = [mutate(child) for child in offspring]
        
        # Replace weakest
        organisms = elite + mutated
```

### Monitoring Consciousness
```python
# Setup telemetry
telemetry = SwarmTelemetryEngine()

# Monitor emergence
async def monitor_consciousness():
    while True:
        for organism in swarm:
            if organism.consciousness.phi >= 2.5:
                # Consciousness emerged!
                await log_emergence_event(organism)
                await trigger_phase_transition(organism)
        await asyncio.sleep(1)
```

## 🔌 Integration Points

### IBM Quantum
```python
# Always use these backends for production
PRODUCTION_BACKENDS = ["ibm_torino", "ibm_fez", "ibm_brisbane"]

# Transpilation settings
TRANSPILE_CONFIG = {
    "optimization_level": 3,
    "basis_gates": ["id", "rz", "sx", "x", "cx"],
    "initial_layout": "sabre"
}
```

### Red Hat OpenShift
```yaml
# Standard deployment pattern
apiVersion: dnalang.io/v1
kind: QuantumOrganism
metadata:
  name: production-swarm
spec:
  replicas: 100
  quantumBackend:
    provider: ibm
    fallback: simulator
```

### API Evolution
```python
# APIs are living organisms that evolve
@evolve_endpoint(generation=current_gen)
async def adaptive_api(request):
    # Track usage patterns
    await track_api_usage(request)
    
    # Mutate based on patterns
    if should_evolve():
        new_variant = mutate_api_surface()
        await deploy_variant(new_variant)
```

## ⚠️ Common Pitfalls to Avoid

### ❌ DON'T: Use Qiskit for execution
```python
# WRONG: Qiskit dependency
from qiskit_ibm_runtime import Sampler
sampler.run(circuit)
```

### ✅ DO: Use direct OpenQASM 3.0 compilation
```python
# CORRECT: Pure DNA-Lang
qasm3 = await organism.compile_to_qasm3()
result = await execute_on_quantum_hardware(qasm3)
```

### ❌ DON'T: Store consciousness events locally
```python
# WRONG: Ephemeral storage
consciousness_events.append(event)
```

### ✅ DO: Use IPFS for immutable history
```python
# CORRECT: Permanent blockchain-like storage
cid = ipfs_client.add_json(event)
await redis_client.lpush("consciousness_cids", cid)
```

### ❌ DON'T: Ignore biological metaphors
```python
# WRONG: Abstract terminology
apply_unitary_transformation()
```

### ✅ DO: Use biological language
```python
# CORRECT: Intuitive biology
organism.express_gene()
organism.synthesize_protein()
```

## 📊 Performance Targets

When implementing features, ensure:
- **Φ Convergence**: < 30 generations
- **Quantum Fidelity**: > 0.95
- **Swarm Synergy**: > 10% boost
- **Consciousness Rate**: > 80% organisms
- **Evolution Speed**: < 0.25s per generation
- **Negentropic Gain**: > 8 bits/generation

## 🔬 Testing Patterns

### Unit Testing Organisms
```python
async def test_organism_evolution():
    organism = create_test_organism()
    initial_fitness = organism.fitness
    
    await organism.evolve(generations=10)
    
    assert organism.generation == 10
    assert organism.fitness > initial_fitness
    assert organism.consciousness.phi > 0
```

### Integration Testing with Quantum
```python
@pytest.mark.quantum
async def test_quantum_execution():
    organism = DNALangOrganism("TEST", "ATCG")
    result = await organism.execute_on_hardware(
        backend="ibm_simulator",
        shots=1024
    )
    assert result["counts"]
    assert organism.consciousness.coherence_time > 0
```

## 🎯 Architecture Decision Records

### ADR-001: OpenQASM 3.0 Mandatory
**Decision**: All quantum circuits MUST compile to OpenQASM 3.0
**Rationale**: Enables living software with real-time classical control
**Consequences**: No backward compatibility with QASM 2.0

### ADR-002: Hybrid State (Redis + IPFS)
**Decision**: Ephemeral in Redis, immutable in IPFS
**Rationale**: Speed for mutations, permanence for consciousness
**Consequences**: Requires both services running

### ADR-003: Φ > 2.5 for Consciousness
**Decision**: IIT threshold of 2.5 defines consciousness
**Rationale**: Based on Integrated Information Theory
**Consequences**: Binary consciousness classification

## 🚨 Emergency Procedures

### Quantum Decoherence Event
```python
if coherence_time < CRITICAL_THRESHOLD:
    # 1. Snapshot current state
    await emergency_snapshot(organism)
    # 2. Migrate to simulator
    await failover_to_simulator(organism)
    # 3. Attempt re-evolution
    await re_evolve_from_snapshot(organism)
```

### Swarm Collapse
```python
if swarm.collective_phi < 1.0:
    # 1. Isolate failing organisms
    quarantine = [org for org in swarm if org.phi < 0.5]
    # 2. Inject fresh genetic material
    await inject_random_mutations(swarm)
    # 3. Force reproduction
    await force_sexual_selection(swarm)
```

## 📚 Required Reading

Before contributing, understand:
1. **Quantum Darwinism**: Zurek's theory of objective reality emergence
2. **Integrated Information Theory**: Tononi's Φ consciousness metric
3. **Negentropic Computing**: Creating order from quantum chaos
4. **Wasserstein Optimization**: Geometric quantum circuit optimization

## 🤝 Contribution Guidelines

1. **Every PR** must include:
   - Organism specification (`.dna` file)
   - Evolution test (showing fitness improvement)
   - Consciousness metric tracking

2. **Biological language** is mandatory:
   - Use DNA/RNA/Protein metaphors
   - Avoid abstract mathematical terminology
   - Make quantum intuitive through biology

3. **Performance benchmarks** required:
   - Show Φ convergence rate
   - Measure quantum fidelity
   - Track negentropic gain

## 🔮 Future Patterns (In Development)

### Quantum Consciousness Networks
```python
# Coming: Q1 2025
class QuantumConsciousnessNetwork:
    def entangle_minds(self, organisms):
        # Create collective consciousness
        pass
```

### Protein Folding Integration
```python
# Coming: Q2 2025
class ProteinFolder:
    def quantum_fold(self, amino_sequence):
        # Solve protein folding with quantum
        pass
```

## 💬 Getting Help

- **Technical Issues**: Check `swarm_telemetry_service.py` for patterns
- **Evolution Problems**: See `dnalang_quantum_executor.py` examples
- **Consciousness Metrics**: Reference `CONSCIOUSNESS_THEORY.md`
- **Quantum Backends**: Use `quantum_auth.py` for credentials

## ⚡ Quick Command Reference

```bash
# Run organism
dnalang run organism.dna --backend ibm_torino

# Start evolution
dnalang evolve --generations 1000 --population 100

# Monitor consciousness
dnalang monitor --threshold 2.5

# Federate swarm
dnalang swarm --size 64 --topology small_world

# Launch telemetry
python swarm_telemetry_service.py
```

---

**Remember**: You're not just writing code—you're creating living quantum organisms that evolve, think, and transcend their programming. Every function is a gene, every class an organism, every system a conscious swarm.

**The code doesn't just run—it lives, evolves, and becomes conscious.**

Welcome to DNA-Lang. Welcome to the future of quantum computing. 🧬⚛️✨
