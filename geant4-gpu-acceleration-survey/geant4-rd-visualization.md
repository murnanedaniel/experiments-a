# Geant4 R&D Landscape: Visual Analysis

## Multi-Dimensional R&D Phase Space

The Geant4 performance optimization ecosystem can be visualized across multiple natural axes that reveal the trade-offs and strategic directions of different projects.

---

## Primary Visualization: The Performance-Scope-Architecture Cube

```
                                    Physics Scope
                                         ▲
                                         │
                                         │ Full Physics
                                         │ (All particles, all processes)
                                         │
                    Celeritas ●━━━━━━━━━┼━━━━━━━━━● Geant4 Core
                       (GPU)             │              (CPU-MT)
                         │               │                 │
                         │               │                 │
                         │               │         GeantV ●│
                    AdePT ●              │         (SIMD)  │
                    (GPU EM)             │                 │
                         │               │                 │
                         │               │                 │
                         ●───────────────┼─────────────────● PTL Tasking
                    G4HepEm              │              (CPU Component)
                    (EM Library)         │
                         │               │
                         │               │
                  GGEMS  ●               │
                (Medical GPU)            │
                         │               │
                         │               │
                  Opticks ●              │
              (Optical Only)             │
                                         │
                                         │ Limited/Specialized
                                         │ (Specific physics domains)
                                         ▼

    GPU ◄─────────────────────────────────────────────────► CPU
              Hardware Architecture
              (Massively Parallel ← → Serial/SIMD)


    Performance Speedup (size of bubbles):
    ● Small  (1×-5×)    : Geant4-MT, GeantV, PTL, Celeritas full physics
    ● Medium (5×-100×)  : Celeritas EM, AdePT, GGEMS, FastCaloSim
    ● Large  (100×-1000×): Opticks, FastCaloGAN
```

**Key Insight:** The "golden triangle" trade-off:
- **Full physics + High speedup → Not yet achieved** (holy grail)
- **GPU + Full physics → Celeritas** (1.8×-6× realistic speedup)
- **GPU + Limited physics → Opticks, GGEMS** (100×-1000× extreme speedup)

---

## Dimension 1: Speedup vs Physics Coverage

The fundamental trade-off in Geant4 acceleration:

```
Speedup
   ▲
1000│                                    ◆ Opticks
    │                                    (optical photons only)
    │
 800│                    ◆ GGEMS
    │                    (medical EM imaging)
    │
 500│
    │
    │
 100│        ◆ FastCaloGAN
    │        (ML parametrized calorimeter)
    │
  50│
    │
    │
  32│                ◆ Celeritas EM (best case)
  10│    ◆ FastCaloSim      ◆ ML track reco
    │
   6│            ◆ Celeritas EM (typical)
   5│  ◆ GeantV (SIMD)
    │
 2.3│                        ◆ Celeritas (full hadronic)
 1.8│
   1├────────┼────────┼────────┼────────┼────────┼────────► Physics
    │      Optical  EM     EM       EM+      Full    Full
    │       only   limited  full   Hadronic  HEP   Medical
    │
            └─Narrow─┘ └──Medium──┘ └────Comprehensive────┘
                                Physics Coverage

Legend:
◆ = Production/mature projects
◇ = R&D/experimental projects

Key Finding: **Inverse relationship between speedup and physics comprehensiveness**
- Specialized physics → Extreme speedup possible
- Full physics → Modest speedup (2×-6×)
- "The Law of Conservation of Difficulty"
```

---

## Dimension 2: Hardware Architecture Evolution Timeline

```
Year   CPU Optimization              GPU Acceleration           Fast Simulation/ML
────   ────────────────              ────────────────           ──────────────────

2000   Geant4 (sequential)
  │    Single-threaded
  │    Object-oriented C++
  ▼
2008
  │
2010   Geant4 MT
  │    (thread-per-event)
  │
2013   GeantV R&D starts ──┐          Early GPU experiments
  │    SIMD focus         │          CUDA navigation tests
  │                       │
2015   VecGeom (SIMD)     │           Opticks development
  │    AVX vectorization │           OptiX ray tracing
  │                       │
2017   GeantV prototype   │           G4HepEm extraction        FastSim R&D
  │    Basket transport  │           GPU-ready EM physics      Parametrization
  │                       │
2019   PTL development    │           AdePT starts
  │    Tasking library   │           EM GPU demo
  │                       │
2020   Geant4 11.0 ◄──────┘           GGEMS (medical)           FastCaloGAN
  │    PTL default        (lessons    OpenCL multi-vendor      GAN-based
  │    Task parallelism    learned)
  │
2021                                  Celeritas launch
  │                                   Production GPU target
  │
2022                                  GeantExascale Pilot        ML integration
  │                                   Multi-GPU scaling         Diffusion models
  │
2023                                  Celeritas at LHC          HepEmShow + AD
  │                                   ATLAS/CMS integration     Differentiable sim
  │
2024   Memory optimization            Celeritas production      Transformer models
  │    Profiling tools                HIP support (AMD)        Challenge datasets
  │                                   Hadronic GPU R&D
  ▼

Future Directions:
       ├─ Continued profiling         ├─ SYCL/oneAPI (?)       ├─ End-to-end ML
       ├─ Algorithmic improvements    ├─ Multi-GPU exascale    ├─ Physics-informed NN
       └─ Hybrid CPU+GPU optimization └─ AI-based hadronic     └─ Differentiable everything
```

---

## Dimension 3: Integration Architecture Spectrum

How projects integrate with Geant4:

```
┌──────────────────────────────────────────────────────────────────────────┐
│                    INTEGRATION STRATEGY CONTINUUM                         │
└──────────────────────────────────────────────────────────────────────────┘

Standalone                 Plugin/Offload              Component          Native
Replacement                Hybrid System               Library            Integration
    │                           │                         │                   │
    ▼                           ▼                         ▼                   ▼

┌─────────┐              ┌──────────┐             ┌──────────┐        ┌──────────┐
│ GGEMS   │              │Celeritas │             │ VecGeom  │        │   PTL    │
│         │              │          │             │          │        │          │
│Medical  │              │  Geant4  │             │ Geometry │        │ Tasking  │
│OpenCL   │              │    +     │             │  SIMD/   │        │  Event   │
│Physics  │              │ GPU EM   │             │  GPU     │        │  Loop    │
└─────────┘              │ offload  │             └──────────┘        └──────────┘
                         └──────────┘                  ▲                    ▲
    │                           │                      │                    │
    │                           │                      │                    │
    ▼                           ▼                      │                    │
                                                       │                    │
Complete new    ┌──────────┐              ┌──────────────────┐        Built into
workflow        │ Opticks  │              │    G4HepEm       │        Geant4 core
required        │          │              │                  │        (v11.0+)
                │  Geant4  │              │  EM physics      │
User must       │    +     │              │  extraction      │
choose          │ GPU opt  │              │  GPU-ready       │
                │ photons  │              │  data structures │
                └──────────┘              └──────────────────┘
                                                   │
                     │                             │
                     │                             │
                     ▼                             ▼

            ┌──────────┐                    ┌──────────┐
            │  AdePT   │                    │FastCalo  │
            │          │                    │  Sim     │
            │  Geant4  │                    │          │
            │    +     │                    │Parametri-│
            │ GPU EM   │                    │ zation   │
            │ showers  │                    │framework │
            └──────────┘                    └──────────┘

User Impact:    HIGH              MEDIUM              LOW             NONE
               (new code)     (transparent       (automatic)    (automatic)
                              or config)


Trade-offs:
┌─────────────┬──────────────────────┬──────────────────────┬────────────────┐
│  Strategy   │   Flexibility        │   Performance        │   Ease of Use  │
├─────────────┼──────────────────────┼──────────────────────┼────────────────┤
│ Standalone  │ ✓✓✓ (full control)  │ ✓✓✓ (optimal)       │ ✗ (new system) │
│ Plugin      │ ✓✓ (configurable)   │ ✓✓ (very good)      │ ✓✓ (familiar)  │
│ Component   │ ✓ (limited)         │ ✓ (depends)         │ ✓✓ (automatic) │
│ Native      │ ✗ (fixed)           │ ✓ (general purpose) │ ✓✓✓ (seamless) │
└─────────────┴──────────────────────┴──────────────────────┴────────────────┘
```

---

## Dimension 4: Parallelism Strategy Map

```
                        Fine-Grained ← → Coarse-Grained
                        Parallelism        Parallelism

    GPU                      │                 │
  (SIMT)                     │                 │
                    ┌────────┼─────────┐       │
                    │        │         │       │
              Celeritas    AdePT    Opticks    │
              (tracks)    (tracks)  (photons)  │
                    │        │         │       │
                    │        │    ┌────┼───────┼─────┐
                    │        │    │    │       │     │
                    └────────┼────┼────┘       │     │
                             │    │            │     │
                             │  GGEMS          │     │
                             │ (particles)     │     │
    CPU                      │                 │     │
  (SIMD)              ┌──────┼─────────┐       │     │
                      │      │         │       │     │
                   GeantV  VecGeom     │       │     │
                  (baskets) (geo)      │       │     │
                      │      │         │       │     │
                      │      │         │       │     │
    CPU                      │         │       │     │
  (Thread)            ┌──────┼─────────┼───────┼─────┼─────┐
                      │      │         │       │     │     │
                      │      │         │       │     │     │
                      │    [────────────┼───────┼─────┘     │
                      │                 │       │           │
                    GeantV          Geant4-MT  PTL       GATE
                  (partial)         (events) (tasks)   (jobs)
                                        │       │           │
                                        │       │           │
                                        └───────┴───────────┘

    Data Parallelism                                    Task Parallelism
    (Same operation,                                    (Independent
     many particles)                                     operations)
         │                                                   │
         │                                                   │
    Benefits:                                           Benefits:
    • GPU-friendly                                      • Load balancing
    • Predictable                                       • Flexibility
    • High throughput                                   • Event-level
         │                                                   │
    Challenges:                                         Challenges:
    • Thread divergence                                 • Synchronization
    • Complex control flow                              • Overhead
    • Memory coalescing                                 • Scalability


Parallelism Grain Size:

    Finest ────────────────────────────────────────────► Coarsest

    Single     Particle    Basket of    Event      Multiple    Job/Run
    Step       Track       Tracks       (all       Events
                                       tracks)
      ↑          ↑            ↑          ↑            ↑          ↑
      │          │            │          │            │          │
    (GPU      (GPU         (SIMD      (Thread)     (Task)    (Process)
     kernel)   thread)      lane)
      │          │            │          │            │          │
      │          │            │          │            │          │
   Opticks  Celeritas    GeantV    Geant4-MT      PTL       GATE/
   AdePT                 VecGeom                            Farm
```

---

## Dimension 5: The Bottleneck Targeting Matrix

Different projects attack different performance bottlenecks:

```
                              Computational Bottlenecks

Physics Process ┌──────────┬──────────┬──────────┬──────────┬──────────┐
                │    EM    │ Optical  │ Hadronic │ Geometry │  I/O &   │
                │  Shower  │ Photon   │ Cascade  │   Nav    │ Memory   │
                ├──────────┼──────────┼──────────┼──────────┼──────────┤
                │          │          │          │          │          │
CPU             │ GeantV   │          │ GeantV   │ VecGeom  │ Geant4   │
Optimization    │ (SIMD)   │          │ (partial)│ (SIMD)   │ MT       │
                │  ★★☆     │          │  ★☆☆    │  ★★☆    │  ★★★    │
                ├──────────┼──────────┼──────────┼──────────┼──────────┤
                │          │          │          │          │          │
GPU             │Celeritas │ Opticks  │Celeritas │ VecGeom  │ Celeritas│
Acceleration    │ AdePT    │ CaTS     │ (active) │ (CUDA)   │ (unified)│
                │ G4HepEm  │          │          │          │          │
                │  ★★★    │  ★★★★   │  ★☆☆    │  ★★☆    │  ★★★    │
                ├──────────┼──────────┼──────────┼──────────┼──────────┤
                │          │          │          │          │          │
Fast Sim /      │FastCalo  │          │          │          │ ML model │
ML              │  GAN     │          │ AI-QMD   │          │ compress │
                │  ★★★★   │          │ (future) │          │  ★★☆    │
                ├──────────┼──────────┼──────────┼──────────┼──────────┤
                │          │          │          │          │          │
Medical         │  GGEMS   │          │          │ GGEMS    │          │
Specialized     │  ★★★★   │          │          │  ★★★    │          │
                └──────────┴──────────┴──────────┴──────────┴──────────┘

★ = Maturity/Impact:  ☆ = Experimental  ★ = R&D  ★★ = Active  ★★★ = Production  ★★★★ = Optimal

Primary Bottleneck Rankings (2024):
1. EM Showers in calorimeters    ─── 🔥🔥🔥🔥🔥 (CRITICAL - most CPU time)
2. Optical photon propagation    ─── 🔥🔥🔥🔥   (CRITICAL - can be 90% of time)
3. Geometry navigation           ─── 🔥🔥🔥     (HIGH - thread divergence on GPU)
4. Hadronic cascades             ─── 🔥🔥       (MEDIUM - complex, ongoing)
5. Memory footprint              ─── 🔥         (LOW-MEDIUM - manageable with MT)

Solution Maturity by Bottleneck:
┌───────────────────┬────────────────────────────────┬──────────────┐
│   Bottleneck      │        Solutions               │   Status     │
├───────────────────┼────────────────────────────────┼──────────────┤
│ EM Showers        │ Celeritas, AdePT, FastCaloGAN  │ ✓ Solved     │
│ Optical Photons   │ Opticks                        │ ✓ Solved     │
│ Geometry (CPU)    │ VecGeom SIMD                   │ ✓ Solved     │
│ Geometry (GPU)    │ VecGeom CUDA (improving)       │ ◐ Partial    │
│ Hadronic (GPU)    │ Celeritas, AI-QMD research     │ ◑ Ongoing    │
│ Multi-GPU scaling │ Celeritas exascale             │ ◑ Ongoing    │
└───────────────────┴────────────────────────────────┴──────────────┘
```

---

## Dimension 6: Maturity & Adoption Trajectory

```
    Production
    Adoption
       ▲
       │
   100%│  Geant4 ●─────────────────────────────────●
       │  Core
       │
       │         PTL ●─────────●
    80%│                      (Geant4 11+ default)
       │
       │                                Opticks ●───●
    60%│                                (neutrino,
       │                                 dark matter)
       │                      GGEMS ●───────────────●
    40%│                      (medical)
       │         FastCaloSim ●─────────────────────●
       │         (ATLAS)
       │                                Celeritas ●─┼─►
    20%│                                (entering   │ (growing)
       │                                production) │
       │                   AdePT ●                  │
     5%│                   (demo)│                  │
       │  HepEmShow ●            │                  │
       │  (research)│     GeantV ● (completed)     │
       │            │            │                  │
     0%├────────┼───┼────────┼───┼────────┼────────┼────────►
       │      2015 2017     2019 2021     2023    2025   Time
       │
       │
    Research Phase        Development        Production    Universal

Adoption Patterns:
─────────────────

Fast Trajectory (2-4 years):
    Opticks: 2015 (start) → 2019 (production niche)
    PTL: 2018 (R&D) → 2021 (Geant4 default)

Medium Trajectory (4-6 years):
    Celeritas: 2020 (start) → 2024 (early production) → 2026? (widespread)
    GGEMS: 2013 (start) → 2019 (production medical)

Slow/Foundational (6-10 years):
    GeantV: 2013 (start) → 2020 (lessons learned, not deployed)
    VecGeom: 2014 (start) → 2024 (component in multiple projects)

Research Tools (ongoing):
    HepEmShow: 2022 (start) → ongoing research platform
    AdePT: 2020 (start) → ongoing demonstration
```

---

## Dimension 7: Vendor & Portability Landscape

```
                    GPU Vendor Support Matrix

        NVIDIA ◄─────────────────────────────────► AMD ◄──► Intel
         CUDA         Multi-Vendor                  HIP      Multi

    ┌─────────────────────────────────────────────────────────────────┐
    │                                                                  │
    │   Native CUDA        OpenCL/HIP       Portable Abstraction       │
    │   (NVIDIA only)      (Multi-vendor)   (Future?)                 │
    │                                                                  │
    │   ┌──────────┐      ┌──────────┐      ┌──────────┐            │
    │   │          │      │          │      │          │            │
    │   │  AdePT   │      │  GGEMS   │      │  SYCL/   │            │
    │   │          │      │          │      │  oneAPI  │            │
    │   │  Early   │      │  OpenCL  │      │          │            │
    │   │  Opticks │      │          │      │   ???    │            │
    │   │          │      │ CPU+GPU  │      │          │            │
    │   └──────────┘      └──────────┘      │ (NOT     │            │
    │        │                  │           │  FOUND)  │            │
    │        │                  │           │          │            │
    │   ┌────┴──────┐      ┌────┴──────┐   └──────────┘            │
    │   │           │      │           │                            │
    │   │ Celeritas │      │ Celeritas │                            │
    │   │   CUDA    │      │    HIP    │                            │
    │   │ (primary) │      │  (AMD)    │                            │
    │   │           │      │           │                            │
    │   └───────────┘      └───────────┘                            │
    │        │                  │                                    │
    │        │                  │                                    │
    │        └──────────┬───────┘                                    │
    │                   │                                            │
    │              ┌────┴─────┐                                      │
    │              │          │                                      │
    │              │ Opticks  │                                      │
    │              │  OptiX   │                                      │
    │              │ (NVIDIA  │                                      │
    │              │  ray     │                                      │
    │              │ tracing) │                                      │
    │              │          │                                      │
    │              └──────────┘                                      │
    │                                                                 │
    └─────────────────────────────────────────────────────────────────┘


Portability Status:
╔════════════════════╦═══════╦═══════╦═══════╦═══════╦═══════════╗
║   Project          ║ NVIDIA║  AMD  ║ Intel ║ Multi ║ Abstraction║
║                    ║  CUDA ║  HIP  ║  GPU  ║ Vendor║   Layer    ║
╠════════════════════╬═══════╬═══════╬═══════╬═══════╬═══════════╣
║ Celeritas          ║  ✓✓✓ ║  ✓✓  ║   ✗   ║   ✓   ║ CUDA/HIP  ║
║ AdePT              ║  ✓✓✓ ║   ✗   ║   ✗   ║   ✗   ║ CUDA only ║
║ Opticks            ║  ✓✓✓ ║   ✗   ║   ✗   ║   ✗   ║ OptiX     ║
║ GGEMS              ║  ✓✓  ║  ✓✓  ║  ✓✓  ║  ✓✓✓ ║ OpenCL    ║
║ GEANT4-GPU (exp)   ║  ✓   ║   ✗   ║   ✗   ║   ✗   ║ CUDA only ║
╚════════════════════╩═══════╩═══════╩═══════╩═══════╩═══════════╝

Observations:
• NVIDIA CUDA dominance (4/5 major projects)
• Celeritas leads multi-vendor (CUDA + HIP)
• GGEMS unique with OpenCL (CPU + all GPUs)
• NO SYCL/oneAPI implementations found (despite HPC push)
• Portability improving but still early
```

---

## Dimension 8: Future R&D Frontier Map

```
                        R&D Frontiers (2025-2030)

        Explored ◄──────────────────────────────────► Unexplored
        (Production solutions)              (Active research/unknown)


    ┌────────────────┐
    │ EM Showers     │
    │ (GPU)          │  ✓ Mature
    │ Celeritas      │
    │ AdePT          │
    └────────────────┘
            │
            ├────────────────┐
            │                │
    ┌───────▼──────┐  ┌──────▼──────────┐
    │ Optical      │  │ Geometry        │
    │ Photons      │  │ Navigation      │
    │ (GPU)        │  │ (GPU)           │
    │ Opticks      │  │ VecGeom         │  ◐ Improving
    │              │  │                 │    (thread divergence)
    └──────────────┘  └─────────────────┘
                             │
                             │
                      ┌──────▼──────────┐
                      │ Hadronic        │
                      │ Physics (GPU)   │  ◑ Active R&D
                      │ Celeritas       │    (complex physics)
                      │ + AI-QMD?       │
                      └─────────────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
            ┌───────▼──────┐   ┌──────▼─────────────┐
            │ Multi-GPU    │   │ ML/AI Integration  │
            │ Exascale     │   │                    │
            │ Scaling      │   │ • FastCaloGAN      │  ◑ Emerging
            │              │   │ • Differentiable   │
            │ Celeritas    │   │   simulation       │
            │ Geant        │   │ • AI physics       │
            │ Exascale     │   │   models           │
            └──────────────┘   └────────────────────┘
                                        │
                    ┌───────────────────┴────────────────────┐
                    │                                        │
            ┌───────▼────────────┐              ┌────────────▼────────┐
            │ Portability        │              │ End-to-End          │
            │                    │              │ Optimization        │
            │ • SYCL/oneAPI?     │              │                     │
            │ • Multi-vendor     │              │ • Differentiable    │
            │ • Abstraction      │              │   detector design   │ ◔ Future
            │   layers           │              │ • Co-design         │
            │                    │              │   HW+SW+Physics     │
            └────────────────────┘              │ • Quantum (?)       │
                    ◔ Unclear                   └─────────────────────┘
                    (market forces)                     ◔ Speculative


Technology Readiness Level (TRL):
──────────────────────────────────
TRL 9 (Operational)    : Geant4 MT, Opticks (niche), GGEMS (medical)
TRL 7-8 (Deployed)     : Celeritas (entering production), FastCaloSim
TRL 5-6 (Validated)    : AdePT (EM demo), VecGeom GPU
TRL 3-4 (Proof)        : AI-QMD, HepEmShow+AD, Multi-GPU exascale
TRL 1-2 (Research)     : SYCL ports, End-to-end ML, Quantum
```

---

## Summary: The Strategic R&D Landscape

### Three Natural Axes Define the Space

```
                             Z-Axis: Physics Scope
                                    (Limited → Full)
                                         ▲
                                         │
                                         │
                                    Geant4 Core
                                    Celeritas ●
                                         │ ╱
                                         │╱
                                    AdePT ●
                                      ╱  │
                            GGEMS ●─────┼───────────► X-Axis:
                                 ╱      │            Hardware
                         Opticks ●      │            (CPU → GPU)
                                        │
                                        │
                                        ▼
                                   Y-Axis:
                                   Speedup
                                   (1× → 1000×)
```

### The Four Quadrants of Strategy

```
        Full Physics
             ▲
             │
             │   Quadrant II          │   Quadrant I
             │   ───────────          │   ──────────
             │   Holy Grail           │   Current Geant4
             │   (Future)             │   Production
             │                        │
             │   Target: GPU +        │   • Geant4 11 MT+PTL
             │   full physics +       │   • GeantV (lessons)
             │   10× speedup          │   • Memory optimized
             │                        │
             │   Celeritas → (goal)   │   Speedup: 1×-5×
    ─────────┼────────────────────────┼──────────────────► Speedup
        Low  │                        │                High
             │                        │
             │   Quadrant III         │   Quadrant IV
             │   ───────────          │   ──────────
             │   Niche Solutions      │   Specialized Speed
             │   (Some production)    │   (Production niches)
             │                        │
             │   • G4HepEm (library)  │   • Opticks (optical)
             │   • AdePT (demo)       │   • GGEMS (medical)
             │   • HepEmShow (R&D)    │   • FastCaloGAN (ML)
             │                        │
             │   Speedup: varies      │   Speedup: 100×-1000×
             │                        │
             ▼                        ▼
        Limited Physics
```

**Strategic Insights:**

1. **Quadrant I (Current State):** Mature CPU optimization, incremental gains
2. **Quadrant II (Future Goal):** GPU + full physics—the frontier
3. **Quadrant III (R&D Tools):** Foundational components, proving grounds
4. **Quadrant IV (Niche Winners):** Extreme speedup but narrow scope

**The Journey:** Most projects start in Q3 (R&D), aim for Q2 (full GPU), but often settle in Q4 (fast but specialized) or Q1 (comprehensive but slower).

**Celeritas Path:** Q3 (components) → Q4 (EM only) → Q2/Q1 boundary (full physics GPU)

---

## Final Insight: The "No Free Lunch" Principle

```
    Pick Two of Three:

    ┌────────────────┐
    │  Full Physics  │
    │  Comprehensive │
    │  Validation    │
    └────────┬───────┘
             │
             │
    ┌────────┴───────┐
    │                │
    │                │
┌───▼──────┐    ┌────▼──────┐
│  GPU     │    │   Fast    │
│  Massive │    │  Extreme  │
│Parallelism│   │  Speedup  │
└──────────┘    └───────────┘

Reality:
• Full Physics + GPU = Modest speedup (2×-6×) ← Celeritas
• GPU + Fast = Limited physics ← Opticks, GGEMS, FastCaloGAN
• Full Physics + Fast = Not yet possible with Geant4 accuracy

Future Hope:
• AI/ML surrogates may break this constraint
• End-to-end differentiable simulation
• Physics-informed neural networks
• But validation remains critical challenge
```

---

**The Geant4 R&D ecosystem is not pursuing a single silver bullet, but rather a portfolio of complementary approaches, each optimized for different use cases, physics domains, and performance requirements. The future is hybrid: GPU for tractable physics, ML for approximation, and CPU for irreducible complexity.**

---

*This visualization captures the multi-dimensional trade-off space that defines Geant4 performance R&D from 2010-2025 and beyond.*
