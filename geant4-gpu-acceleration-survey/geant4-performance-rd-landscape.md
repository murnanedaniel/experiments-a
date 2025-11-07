# Geant4 Performance R&D Landscape

A comprehensive survey of Geant4 performance optimization efforts, GPU acceleration projects, and fast simulation approaches for high-energy physics detector simulation.

---

## Table of Contents

1. [Core Geant4 Infrastructure](#core-geant4-infrastructure)
2. [GPU Acceleration Projects](#gpu-acceleration-projects)
3. [CPU Performance Optimization](#cpu-performance-optimization)
4. [Geometry Libraries](#geometry-libraries)
5. [Fast Simulation & Machine Learning](#fast-simulation--machine-learning)
6. [Medical Physics Applications](#medical-physics-applications)
7. [Experimental & Research Projects](#experimental--research-projects)
8. [R&D Phase Space Analysis](#rd-phase-space-analysis)

---

## Core Geant4 Infrastructure

### Geant4 Toolkit
**Repository:** https://github.com/Geant4/geant4
**Official GitLab:** https://gitlab.cern.ch/geant4/geant4
**Website:** https://geant4.web.cern.ch/

**Description:**
The foundational toolkit for simulation of particle passage through matter. Used across high-energy, nuclear, accelerator physics, medical, and space science applications.

**R&D Focus:**
- Multi-threading and tasking-based parallelism
- Memory footprint reduction
- Physics process optimization
- Integration with GPU offload frameworks

**Performance Evolution:**
- **Geant4 10.x**: Multi-threading support introduced
- **Geant4 11.0 (2021)**: Tasking-based parallelism using PTL became default
- **Geant4 11.1+**: Continued optimization of tasking, geometry initialization speedups

---

## GPU Acceleration Projects

### 1. Celeritas
**Repository:** https://github.com/celeritas-project/celeritas
**Website:** https://celeritas-project.github.io/celeritas/
**Official G4RD:** [G4RD12](https://geant4.web.cern.ch/collaboration/working_groups/task_force_rd/g4rd12)

**Description:**
Production-quality Monte Carlo transport code designed for GPU acceleration, targeting HL-LHC computational requirements. The most comprehensive and mature GPU acceleration effort.

**R&D Focus:**
- Full event-based GPU simulation for EM and hadronic physics
- Integration with Geant4 as both standalone and offload mode
- Multi-GPU and exascale system support
- Cross-vendor GPU support (CUDA and HIP for AMD)

**Performance Achieved:**
- **6-32× speedup** on NVIDIA GPUs for EM physics (Summit supercomputer)
- **1.8-2.3× overall speedup** for ATLAS test beam with full hadronic physics (GPU mode)
- **1.2× speedup** on CPU using Celeritas optimizations

**Technical Approach:**
- All transport (propagation, physics, detectors) on GPU
- VecGeom for geometry navigation
- G4HepEm for EM physics data
- Parallelism over particle tracks
- ORANGE geometry component for multi-vendor portability

**Development Team:**
Multi-lab collaboration: Oak Ridge National Laboratory, Fermilab, Argonne National Laboratory, Lawrence Berkeley National Laboratory

**Status:** Active development, production use at LHC experiments

---

### 2. AdePT
**Repository:** https://github.com/apt-sim/AdePT
**Official G4RD:** [G4RD14](https://geant4.web.cern.ch/collaboration/working_groups/task_force_rd/g4rd14)
**Documentation:** [CERN Indico](https://indico.cern.ch/event/1123314/contributions/4774238/attachments/2436130/4172288/AdePT_project_overview-3.pdf)

**Description:**
Accelerated demonstrator of electromagnetic Particle Transport - GPU demonstration project for EM shower simulation.

**R&D Focus:**
- EM shower acceleration in calorimeters
- Geant4 plugin architecture
- VecGeom GPU geometry navigation
- Proof-of-concept for GPU EM physics

**Technical Approach:**
- Uses G4HepEm for physics data and models
- CUDA-based implementation
- Can run standalone or integrated with Geant4
- Focuses specifically on EM showers (e, γ, e⁺)

**Performance Phase Space:**
- Demonstrated full EM shower simulation on GPU
- Integration with standard Geant4 CPU workflow
- Geometry identified as bottleneck due to thread divergence

**Status:** Active R&D, demonstration phase

---

### 3. Opticks
**Repository:** https://github.com/simoncblyth/opticks
**Website:** https://simoncblyth.bitbucket.io/opticks/
**Documentation:** [Presentations](https://simoncblyth.bitbucket.io)

**Description:**
GPU optical photon simulation using NVIDIA OptiX ray tracing, integrated with Geant4.

**R&D Focus:**
- Optical photon propagation offload to GPU
- Ray tracing acceleration using OptiX 7
- Exact geometry translation from Geant4 (no approximation)

**Performance Achieved:**
- **>1000× speedup** for optical photon simulation
- 400M photons: Geant4 >1 day → Opticks <1 minute

**Technical Approach:**
- NVIDIA OptiX ray tracing API
- Full geometry translation of G4Boolean trees
- Only optical photons on GPU, all other particles on CPU
- OpenCL support in earlier versions

**Integration Example:**
- CaTS (Calorimeter and Tracker Simulation) demonstrates G4Opticks hybrid workflow

**Status:** Mature, production use in neutrino and dark matter experiments

---

### 4. GGEMS
**Repository:** https://github.com/GGEMS/ggems
**Website:** https://ggems.fr/about

**Description:**
GPU Geant4-based Monte Carlo simulation platform for medical applications using OpenCL.

**R&D Focus:**
- Medical imaging (CBCT, CT, PET, SPECT)
- Radiation therapy (brachytherapy, external beam)
- CPU and GPU with OpenCL (vendor-neutral)

**Performance Achieved:**
- **80-90× speedup** for photon/electron physics validation
- **400-800× speedup** for emission/transmission imaging vs GATE

**Technical Approach:**
- OpenCL for multi-vendor GPU support (NVIDIA, Intel, AMD)
- Geant4 physics models as foundation
- Python interface for ease of use
- Voxelized geometry navigation

**Status:** Production use in medical physics, GPL 3.0 licensed

---

### 5. GeantExascale Pilot
**Repository:** https://github.com/Geant-RnD/GeantExascalePilot
**Publication:** [EPJ Web of Conferences](https://www.epj-conferences.org/articles/epjconf/ref/2020/21/epjconf_chep2020_09015/epjconf_chep2020_09015.html)

**Description:**
Pilot project for adapting Geant4 to exascale computing architectures with GPU support.

**R&D Focus:**
- Multi-GPU scalability
- Exascale system architecture exploration
- GPU-based Monte Carlo neutron transport

**Status:** R&D phase

---

### 6. Experimental GPU Ports

#### studouglas/GEANT4-GPU
**Repository:** https://github.com/studouglas/GEANT4-GPU

**Description:**
Port of Geant4 calculations to GPU using CUDA for hadronic and EM physics.

**Focus:** Proof-of-concept CUDA implementations, includes Hadr04 example

---

#### junmuz/geant4-cuda
**Repository:** https://github.com/junmuz/geant4-cuda

**Description:**
GPU implementation of Geant4 Navigator.

**Technical Approach:**
- C++ to C99 transformation for CUDA/OpenCL compilation
- Virtual function calls replaced with switch statements
- Navigation algorithm GPU port

---

## CPU Performance Optimization

### 1. GeantV
**Website:** http://geant.cern.ch/
**GitLab:** https://gitlab.cern.ch/VecGeom/VecGeom
**Publications:** [Computing and Software for Big Science](https://link.springer.com/article/10.1007/s41781-020-00048-6), [arXiv:2005.00949](https://arxiv.org/abs/2005.00949)

**Description:**
Vector transport R&D project to redesign particle transport for SIMD vectorization and fine-grained parallelism.

**R&D Focus:**
- SIMD vectorization (AVX, AVX2, SSE)
- Basket-of-tracks processing instead of single-track
- Locality optimization for instructions and data
- Modern CPU architecture exploitation

**Performance Target:**
- **2-5× speedup** on modern CPUs vs Geant4

**Technical Approach:**
- VecGeom vectorized geometry library
- Vc SIMD library for explicit vectorization
- Track baskets processed together
- Electromagnetic physics vectorization

**Vectorization Results:**
- **2× or better** with AVX instruction set for geometry primitives
- **1.6-5.4× speedup** for vectorized EM physics vs scalar

**Status:** R&D completed, lessons learned feeding into Celeritas and VecGeom

---

### 2. PTL (Parallel Tasking Library)
**Repository:** https://github.com/jrmadsen/PTL
**Integrated in Geant4:** 11.0+

**Description:**
Lightweight C++11 multithreading tasking system featuring thread-pool, task-groups, and lock-free task queue.

**R&D Focus:**
- Event-level parallelism via tasking
- Dynamic load balancing
- TBB compatibility
- Overhead reduction vs traditional threading

**Integration:**
- Default parallelism scheme in Geant4 11.0+
- G4TaskRunManager and G4RunManagerFactory
- Compatible with Intel TBB (optional)

**Performance Phase Space:**
- Better work balancing than thread-per-event
- Reduced overhead for short events
- Improved CPU utilization

---

### 3. Memory Optimization Efforts

**Focus Areas:**
- Multi-threading data sharing (geometry, physics tables)
- Physics model memory footprint reduction
- Efficient event/track management

**Achievements:**
- Shared geometry and physics tables between threads
- Bertini cascade model memory reduction
- ML model quantization for fast simulation (see below)

---

## Geometry Libraries

### VecGeom
**GitLab:** https://gitlab.cern.ch/VecGeom/VecGeom
**GitHub Mirror:** https://github.com/amadio/vecgeom
**Documentation:** [Papers and talks](https://indico.cern.ch/event/881310/contributions/3713351/attachments/1972167/3281083/GPUnavigation.pdf)

**Description:**
Vectorized geometry library for CPU (SIMD) and GPU (CUDA) navigation in complex detector geometries.

**R&D Focus:**
- SIMD optimization for CPU geometry queries
- GPU geometry navigation (CUDA)
- Unified CPU/GPU geometry representation
- Integration with GeantV, Celeritas, AdePT

**Technical Features:**
- Hierarchical detector geometry from primitives
- SIMD vector instructions (AVX, SSE)
- CUDA support for GPU
- Used in production by both Geant4 (plugin) and GPU projects

**Challenges Identified:**
- Thread divergence on GPU for complex CSG geometries
- Work balancing issues with GPU architecture
- Navigation identified as bottleneck in early AdePT work

**Status:** Active development, production use

---

## Fast Simulation & Machine Learning

### 1. ML-Based Fast Simulation in Geant4
**Documentation:** [Geant4 G4RD7](https://geant4.web.cern.ch/collaboration/working_groups/task_force_rd/g4rd7)
**GSoC Projects:** [2022 ML Pipeline](https://hepsoftwarefoundation.org/gsoc/2022/proposal_Geant4_ML-Pipeline-FastSim.html), [2024 Fast Diffusion](https://hepsoftwarefoundation.org/gsoc/2024/proposal_Geant4-fast_diffusion.html)

**Description:**
Integration of machine learning generative models for calorimeter shower simulation.

**R&D Focus:**
- Generative models (VAE, GAN, Diffusion, Transformers)
- ML pipeline: preprocessing, model design, validation, inference, optimization
- Calorimeter shower parametrization
- Integration with Geant4 fast simulation framework

**Performance Achieved:**
- **~10× faster** than full Geant4 simulation (traditional parametrization)
- **~150× faster** for track parameter reconstruction with ML

**Technical Approaches:**
- Variational Autoencoders (VAE)
- Generative Adversarial Networks (GAN)
- Diffusion models with transformer architecture
- Neural network surrogates for physics processes

---

### 2. ATLAS FastCaloSim / FastCaloGAN
**GitLab:** https://gitlab.cern.ch/atlas/athena (Simulation/FastShower/FastCaloSim/)
**Challenge:** [Fast Calorimeter Simulation Challenge 2022](https://calochallenge.github.io/homepage/)
**Publications:** ATL-SOFT-PUB-2020-006, SIMU-2018-04

**Description:**
ATLAS fast simulation chain using parametrization and GANs for calorimeter response.

**R&D Focus:**
- Parametrized calorimeter cell-level simulation
- GAN-based shower generation (FastCaloGAN)
- AtlFast3 framework integration
- Correlation modeling between calorimeter layers

**Performance:**
- **~10× speedup** vs FullSim (Geant4 + reconstruction)

**Open Datasets:**
- ATLAS GEANT4 open datasets for ML training
- Community challenge repositories on GitHub

---

### 3. Deep Learning for Simulation
**Example:** https://github.com/deepaksamuel/simple

**Description:**
Geant4-based simulation front-end for learning particle interactions using simplified fast simulations.

**Focus:** Educational and R&D tool for ML integration

---

## Medical Physics Applications

### GATE (GEANT4 Application for Tomographic Emission)
**Website:** https://opengate.readthedocs.io/
**Documentation:** [PMC Article](https://pmc.ncbi.nlm.nih.gov/articles/PMC3267383/)

**Description:**
Geant4-based toolkit for nuclear medicine simulations (PET, SPECT, CT) and radiotherapy.

**R&D Focus:**
- Medical imaging modalities
- Radiotherapy planning
- Scripted interface (no C++ required)
- GPU acceleration efforts (separate from GATE core)

**GPU Acceleration Results (separate implementations):**
- **80-90× speedup** for photon/electron physics
- **400-800× speedup** for emission/transmission imaging vs CPU GATE

**Status:** Production use in medical physics community

---

## Experimental & Research Projects

### 1. G4HepEm
**Repository:** https://github.com/mnovak42/g4hepem
**Documentation:** https://g4hepem.readthedocs.io/

**Description:**
Standalone electromagnetic physics library extracted from Geant4 for performance optimization and GPU readiness.

**R&D Focus:**
- Reduce EM physics performance bottleneck
- GPU-friendly data structures and kernels
- Tight integration with Geant4
- Foundation for AdePT and Celeritas EM physics

**Technical Approach:**
- Initialization-time data generation from Geant4
- Run-time GPU kernel examples
- Self-contained EM shower simulation
- Simplified calorimeter geometry

**Usage:**
- Required by: AdePT, Celeritas
- Example application: HepEmShow

**Status:** Active development, foundational for GPU projects

---

### 2. HepEmShow
**Original:** https://github.com/mnovak42/hepemshow
**Fork:** https://github.com/SciCompKL/hepemshow
**Publication:** [Computer Physics Communications (2024)](https://www.sciencedirect.com/science/article/pii/S0010465524004144), [arXiv:2405.07944](https://arxiv.org/abs/2405.07944)

**Description:**
Minimalist, self-contained HEP electromagnetic shower simulation based on G4HepEm. First application of algorithmic differentiation to full HEP simulation.

**R&D Focus:**
- Pathwise algorithmic derivatives for geometry/beam parameter optimization
- Lightweight EM shower code for algorithm R&D
- GPU support via G4HepEm
- Geant4-independent mock-up of typical HEP simulation

**Innovation:**
- First successful integration of algorithmic differentiation (AD) in HEP simulation
- Enables gradient-based optimization of detector parameters
- Sampling calorimeter energy deposition derivatives

**Applications:**
- Detector design optimization
- Beam parameter tuning
- Machine learning training data generation

**Status:** Research tool, active development

---

### 3. CaTS (Calorimeter and Tracker Simulation)
**Repository:** https://github.com/hanswenzel/CaTS
**Legacy:** https://github.com/hanswenzel/CaTS_legacy

**Description:**
Advanced example demonstrating Opticks integration with Geant4 for optical photon GPU acceleration.

**Features:**
- G4Opticks hybrid workflow
- Optical photons → GPU (OptiX)
- Other particles → CPU (Geant4)
- Flexible, extensible framework for various detector systems

---

### 4. Multi-threading Examples
**Repository:** https://github.com/simonspa/geant4-multithreading

**Description:**
Educational examples showing different multi-threading possibilities in Geant4.

**Coverage:**
- Traditional multi-threading
- Tasking-based parallelism
- Performance comparisons

---

## R&D Phase Space Analysis

The Geant4 performance R&D landscape can be characterized along multiple dimensions:

### 1. **Hardware Architecture Axis**

| Project | CPU | GPU | Hybrid | Multi-GPU |
|---------|-----|-----|--------|-----------|
| **Geant4 Core** | ✓✓✓ | ✗ | ✗ | ✗ |
| **GeantV** | ✓✓✓ (SIMD) | ✗ | ✗ | ✗ |
| **Celeritas** | ✓ | ✓✓✓ | ✓✓✓ | ✓✓ |
| **AdePT** | ✗ | ✓✓✓ | ✓✓ | ✓ |
| **Opticks** | ✗ | ✓✓✓ | ✓✓✓ | ✓ |
| **GGEMS** | ✓✓ | ✓✓✓ | ✓ | ✓ |
| **FastCaloSim** | ✓✓✓ | ✓ (ML) | ✓ | ✗ |

### 2. **Physics Coverage Axis**

| Project | EM | Optical | Hadronic | Full Physics |
|---------|-------|---------|----------|--------------|
| **Geant4 Core** | ✓✓✓ | ✓✓✓ | ✓✓✓ | ✓✓✓ |
| **Celeritas** | ✓✓✓ | ✗ | ✓✓ | ✓✓ |
| **AdePT** | ✓✓✓ | ✗ | ✗ | ✗ |
| **Opticks** | ✗ | ✓✓✓ | ✗ | ✗ |
| **G4HepEm** | ✓✓✓ | ✗ | ✗ | ✗ |
| **GGEMS** | ✓✓ | ✗ | ✗ | ✗ |
| **GeantV** | ✓✓ | ✗ | ✓ | Partial |

### 3. **Performance Speedup Achieved**

```
1000×+ ──────────── Opticks (optical photons only)

 400×-800× ─────── GGEMS (medical imaging)

 100×+ ──────────── FastCaloGAN (ML-based, limited scope)

  80×-90× ────────── GPU EM physics validation (various)

  32× ──────────────  Celeritas EM (best case, GPU)

  10× ──────────────  Traditional FastSim, ML track reco

  6× ───────────────  Celeritas EM (typical, GPU)

  2×-5× ────────────  GeantV (SIMD on CPU), Celeritas (integrated)

  1.2×-2.3× ───────  Celeritas (full physics with offload)

  1× ───────────────  Baseline: Geant4
```

### 4. **Integration Strategy Axis**

| Approach | Projects | Maturity | User Impact |
|----------|----------|----------|-------------|
| **Standalone Replacement** | Celeritas, GGEMS | Production | High (new workflow) |
| **Geant4 Plugin/Offload** | Celeritas, AdePT, Opticks | Production/R&D | Medium (transparent) |
| **Library/Component** | G4HepEm, VecGeom, PTL | Production | Low (internal) |
| **Fast Simulation** | FastCaloSim, ML models | Production | Medium (validation needed) |
| **Research Prototype** | GeantV, HepEmShow | Completed/Ongoing | N/A (learning) |

### 5. **Parallelism Strategy Phase Space**

```
Fine-Grained Parallelism
    │
    │   GeantV (baskets)
    │   │
    │   │ Celeritas (tracks)
    │   │ │
    │   │ │  AdePT (tracks)
    │   │ │  │
    ▼   ▼ ▼  ▼
    ┌──────────────────────┐
    │                      │
    │  SIMD (CPU)         │  CUDA/HIP (GPU)
    │  AVX/AVX2           │  Thread blocks
    │                      │
    └──────────────────────┘
            │
            │ Opticks (OptiX ray tracing)
            │ VecGeom (geometry)
            ▼

Coarse-Grained Parallelism
    │
    │ Geant4 Multi-threading (events)
    │ │
    │ │ PTL Tasking (events/tasks)
    │ │ │
    ▼ ▼ ▼
```

### 6. **Key Performance Bottlenecks Addressed**

| Bottleneck | Solutions | Projects |
|------------|-----------|----------|
| **EM Shower Simulation** | GPU offload, ML surrogate | Celeritas, AdePT, G4HepEm, FastCaloGAN |
| **Optical Photon Propagation** | GPU ray tracing | Opticks, CaTS |
| **Geometry Navigation** | SIMD vectorization, GPU | VecGeom, GeantV, Celeritas |
| **Event Parallelism** | Tasking, fine-grained | PTL, Celeritas |
| **Memory Footprint** | Sharing, optimization | Geant4-MT, ML quantization |
| **Hadronic Physics** | GPU (ongoing), ML (R&D) | Celeritas |

### 7. **Technology Stack Evolution**

```
2000s: Geant4 single-threaded
         │
         ├─ Sequential CPU
         └─ Object-oriented C++

2010s: Multi-core exploitation
         │
         ├─ Geant4 Multi-threading
         ├─ GeantV (SIMD vectorization)
         ├─ VecGeom (geometry library)
         └─ Early GPU experiments

2015-2020: GPU acceleration R&D
         │
         ├─ Opticks (optical photons)
         ├─ G4HepEm (EM physics extraction)
         ├─ AdePT (EM demonstration)
         ├─ GeantExascale Pilot
         └─ GGEMS (medical, OpenCL)

2020-Present: Production GPU + ML
         │
         ├─ Celeritas (full physics GPU)
         ├─ PTL Tasking (Geant4 11+)
         ├─ FastCaloGAN / ML fast sim
         ├─ Algorithmic differentiation
         └─ Multi-vendor GPU support

Future: Exascale + AI/ML
         │
         ├─ Multi-GPU scaling
         ├─ SYCL/oneAPI portability (?)
         ├─ AI-based physics models
         └─ End-to-end differentiable simulation
```

### 8. **Vendor Landscape**

| GPU Vendor | CUDA (NVIDIA) | HIP (AMD) | OpenCL (Multi) | OptiX (NVIDIA) | SYCL/oneAPI |
|------------|---------------|-----------|----------------|----------------|-------------|
| **Celeritas** | ✓✓✓ | ✓✓ | ✗ | ✗ | ✗ |
| **AdePT** | ✓✓✓ | ✗ | ✗ | ✗ | ✗ |
| **Opticks** | ✓ (via OptiX) | ✗ | Legacy | ✓✓✓ | ✗ |
| **GGEMS** | ✓ (via OpenCL) | ✓ (via OpenCL) | ✓✓✓ | ✗ | ✗ |
| **GEANT4-GPU** | ✓ | ✗ | ✗ | ✗ | ✗ |

**Observation:** Most GPU efforts focus on NVIDIA CUDA. Celeritas leads in multi-vendor support (AMD HIP). GGEMS uniquely uses OpenCL for vendor neutrality. **No SYCL/oneAPI implementations found.**

---

## Key Findings: The R&D Optimization Space

### Primary Optimization Dimensions

The Geant4 R&D ecosystem explores a multi-dimensional optimization space:

1. **Computation Architecture**
   - Single-core → Multi-core (threading) → Many-core (SIMD) → Massively parallel (GPU) → Multi-GPU/exascale
   - CPU optimization: GeantV (SIMD), PTL (tasking)
   - GPU acceleration: Celeritas (comprehensive), AdePT (EM demo), Opticks (optical), GGEMS (medical)

2. **Physics Fidelity vs Speed Trade-off**
   - Full physics simulation (Geant4, Celeritas)
   - Domain-specific (Opticks optical, G4HepEm EM)
   - Parametrized fast simulation (FastCaloSim ~10×)
   - ML-based surrogates (FastCaloGAN ~100×, limited scope)

3. **Software Integration Strategy**
   - Monolithic replacement (Celeritas standalone)
   - Hybrid offload (Celeritas/AdePT/Opticks + Geant4)
   - Component libraries (VecGeom, G4HepEm, PTL)
   - Fast simulation framework (Geant4 built-in + ML)

4. **Target Use Case**
   - HEP experiments (Celeritas, AdePT, FastCaloSim)
   - Medical physics (GGEMS, GATE)
   - Neutrino/rare event (Opticks for optical)
   - Research/algorithm development (HepEmShow, GeantV)

### Speedup vs Scope Trade-off

**Key Insight:** Extreme speedups (100×-1000×) achieved only with **narrow physics scope**:
- Opticks: 1000×+ but **optical photons only**
- GGEMS: 400×-800× but **medical EM only**
- FastCaloGAN: ~100× but **parametrized calorimeter only**

**Comprehensive solutions** achieve **modest speedups** (2×-6×):
- Celeritas: 6×-32× EM, but 1.8×-2.3× for **full hadronic physics**
- GeantV: 2×-5× target with **full physics** (SIMD CPU)

**Implication:** No silver bullet. Best strategy is **hybrid**:
- GPU offload for bottlenecks (EM showers, optical photons)
- CPU for complex hadronic physics
- ML for ultra-fast approximate regions

### Maturity Progression

1. **Production (2024)**
   - Geant4 multi-threading + PTL tasking
   - Opticks (optical photons)
   - GGEMS (medical)
   - FastCaloSim / FastCaloGAN (ATLAS)
   - Celeritas (early production at LHC)

2. **Advanced R&D**
   - Celeritas multi-GPU scaling
   - AdePT EM offload
   - ML-based fast simulation integration
   - Algorithmic differentiation (HepEmShow)

3. **Completed/Lessons Learned**
   - GeantV → informed Celeritas, VecGeom design
   - Early GPU attempts → identified navigation bottleneck
   - CUDA-only → multi-vendor awareness (HIP, OpenCL)

### Emerging Trends (2024-2025)

- **Multi-vendor GPU support:** HIP for AMD (Celeritas), OpenCL (GGEMS)
- **AI/ML integration:** GANs, diffusion models, differentiable simulation
- **Hadronic GPU acceleration:** Major frontier, AI-based QMD under study
- **Exascale readiness:** Multi-GPU, task-based parallelism
- **Geometry optimization:** Remains bottleneck for GPU (thread divergence)

### Open Questions / Future Directions

1. **SYCL/oneAPI portability?** No implementations found despite performance portability push
2. **Hadronic physics GPU acceleration?** Most challenging, early AI exploration
3. **Full differentiable simulation?** HepEmShow pioneering, huge potential for optimization
4. **Unified framework?** Celeritas emerging as leading candidate
5. **Energy efficiency?** GPU performance/watt increasingly important for sustainability

---

## Summary Table: All Projects at a Glance

| Project | Type | Hardware | Physics | Speedup | Status | Key Link |
|---------|------|----------|---------|---------|--------|----------|
| **Geant4** | Toolkit | CPU-MT | Full | 1× (baseline) | Production | https://github.com/Geant4/geant4 |
| **Celeritas** | Full transport | GPU/CPU | EM+Hadronic | 1.8×-32× | Production | https://github.com/celeritas-project/celeritas |
| **AdePT** | Demonstrator | GPU | EM only | Demo | R&D | https://github.com/apt-sim/AdePT |
| **Opticks** | Optical | GPU (OptiX) | Optical only | 1000×+ | Production | https://github.com/simoncblyth/opticks |
| **GGEMS** | Medical MC | GPU/CPU (OpenCL) | EM | 80×-800× | Production | https://github.com/GGEMS/ggems |
| **GeantV** | Vectorization | CPU (SIMD) | Partial | 2×-5× | Completed | http://geant.cern.ch/ |
| **G4HepEm** | EM library | CPU/GPU-ready | EM only | Foundation | Active | https://github.com/mnovak42/g4hepem |
| **VecGeom** | Geometry | CPU/GPU | N/A | Component | Active | https://gitlab.cern.ch/VecGeom/VecGeom |
| **PTL** | Tasking | CPU | N/A | Component | Geant4 11+ | https://github.com/jrmadsen/PTL |
| **FastCaloSim** | Fast sim | CPU | Parametrized | ~10× | Production | GitLab CERN (ATLAS) |
| **FastCaloGAN** | ML fast sim | CPU/GPU | EM calorimeter | ~100× | Production | GitLab CERN (ATLAS) |
| **HepEmShow** | Research | CPU/GPU-ready | EM shower | Tool | R&D | https://github.com/SciCompKL/hepemshow |
| **GATE** | Medical | CPU | Full | Framework | Production | https://opengate.readthedocs.io/ |
| **GeantExascale** | Exascale | GPU/Multi-GPU | Pilot | Pilot | R&D | https://github.com/Geant-RnD/GeantExascalePilot |
| **CaTS** | Example | Hybrid | Optical+Other | Demo | Example | https://github.com/hanswenzel/CaTS |

---

## References & Resources

### Official Geant4 R&D Pages
- [Geant4 R&D Task Force](https://geant4.web.cern.ch/collaboration/working_groups/task_force_rd/)
- [2024 Planned Features](https://geant4.web.cern.ch/news/2024-03-11-planned-dev)
- [2025 Planned Features](https://geant4.web.cern.ch/news/2025-03-11-planned-dev)

### Key Publications
- GeantV: [Computing and Software for Big Science (2020)](https://link.springer.com/article/10.1007/s41781-020-00048-6)
- Celeritas: [EPJ Web of Conferences (2024)](https://www.epj-conferences.org/articles/epjconf/abs/2024/05/epjconf_chep2024_11005/epjconf_chep2024_11005.html)
- HepEmShow + AD: [Computer Physics Communications (2024)](https://www.sciencedirect.com/science/article/pii/S0010465524004144)
- GeantExascale: [EPJ Web of Conferences (2020)](https://www.epj-conferences.org/articles/epjconf/ref/2020/21/epjconf_chep2020_09015/epjconf_chep2020_09015.html)

### Community Resources
- [Fast Calorimeter Simulation Challenge 2022](https://calochallenge.github.io/homepage/)
- [HSF GSoC Projects](https://hepsoftwarefoundation.org/gsoc/)
- [Geant4 Forum](https://geant4-forum.web.cern.ch/)

---

**Document Version:** 1.0
**Last Updated:** 2024
**Compiled by:** Comprehensive web research of Geant4 ecosystem
