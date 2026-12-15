# Otto Cycle Model - Assumptions and Limitations

> **Status in release 0.1.0-alpha.** This page documents the analytical Otto-cycle baseline, which is a deterministic baseline for unit tests only. Every result PISTON reports comes from the detailed cycle, which adds the Wiebe combustion, Woschni heat transfer, temperature-dependent γ and Chen–Flynn friction that this baseline leaves out. See [Known limitations](limitations.md) and [the thermodynamic models](thermodynamics.md).

---

## Executive Summary

The Otto Cycle implementation in PISTON is a **simplified thermodynamic model** designed as a validation baseline and proof of concept. It provides a baseline for testing infrastructure; the detailed cycle that ships adds the more sophisticated models (Wiebe combustion, Woschni heat transfer).

**Key Characteristics:**
- ✅ Thermodynamically consistent (follows first law and ideal gas law)
- ✅ Computationally fast (suitable for 1000 Hz simulation loop)
- ✅ Predictable and testable (deterministic results)
- ❌ Simplified combustion (instantaneous vs. finite burn duration)
- ❌ No heat transfer (adiabatic assumption vs. reality)
- ❌ Indicated power only (no friction losses modeled)

---

## Fundamental Assumptions

### 1. Ideal Gas Behavior

**Assumption:** Air behaves as an ideal gas with constant properties.

**Mathematical Form:**
```
PV = mRT
```

**Constants Used:**
- Gas constant: `R = 287.05 J/(kg·K)` for air
- Specific heat ratio: `γ = 1.4` (constant)
- Specific heats: `cp = 1005 J/(kg·K)`, `cv = 718 J/(kg·K)` (constant)

**Reality:**
- Specific heats vary with temperature (increase at high temperatures)
- γ changes from ~1.4 at intake to ~1.3 at peak combustion temperatures
- Dissociation occurs at very high temperatures (>2500K)


---

### 2. Isentropic Compression and Expansion

**Assumption:** Compression and expansion are isentropic (adiabatic + reversible).

**Mathematical Form:**
```
P₂/P₁ = (V₁/V₂)^γ
T₂/T₁ = (V₁/V₂)^(γ-1)
```

**Reality:**
- Heat transfer occurs during compression/expansion (not adiabatic)
- Irreversibilities from turbulence, friction (not reversible)
- Woschni correlation shows ~10-30% heat loss during expansion


---

### 3. Instantaneous Combustion at TDC

**Assumption:** Heat addition occurs instantaneously at top dead center (constant volume).

**Mathematical Form:**
```
Q_added = m_fuel × LHV × η_combustion
T_after = T_before + Q/(m × cv)
P_after = P_before × (T_after / T_before)  [at constant volume]
```

**Combustion Efficiency:**
- Currently: `η_combustion = 0.95` (fixed)
- Reality: Varies with AFR, turbulence, residual gas fraction

**Reality:**
- Combustion takes 40-60° crank angle (10-90% mass fraction burned)
- Burn rate follows Wiebe function, not instantaneous
- Peak pressure occurs 10-15° after TDC (not at TDC)
- Slower combustion → lower peak pressure → lower thermal efficiency


---

### 4. Perfect Gas Exchange (No Residual Gas)

**Assumption:** Complete scavenging of exhaust gas, fresh charge only.

**Mathematical Form:**
```
m_fresh = ρ_intake × V_swept × VE
(No residual mass carried over from previous cycle)
```

**Reality:**
- Residual gas fraction: 5-15% of total mass
- Residual gas dilutes fresh charge
- Reduces peak temperature and pressure
- Affects combustion speed and stability


---

### 5. Constant-Pressure Intake and Exhaust

**Assumption:** Intake and exhaust occur at constant pressure.

**Mathematical Form:**
```
P_intake = P_ambient (typically 101325 Pa)
P_exhaust = P_ambient
```

**Reality:**
- Intake manifold has vacuum (-20 to -60 kPa at part throttle)
- Exhaust backpressure (+5 to +30 kPa depending on system)
- Valve timing creates dynamic pressure waves
- Ram effect at high RPM can increase intake pressure


---

### 6. No Heat Transfer to Cylinder Walls

**Assumption:** Adiabatic cylinder walls (no heat loss).

**Reality:**
- Cylinder walls at ~400K, gas reaches >2000K
- Heat flux proportional to temperature difference
- Woschni correlation: `h ∝ P^0.8 × T^(-0.55) × v^0.8`
- Typical heat loss: 20-30% of fuel energy


---

### 7. Single-Cylinder Model (No Multi-Cylinder Effects)

**Assumption:** Each cylinder operates independently.

**Current Implementation:**
- Total power = Per-cylinder power × Number of cylinders

**Reality:**
- Intake manifold dynamics couple cylinders
- Exhaust pulse interactions
- Torsional vibration in crankshaft
- Overlap between cylinders affects scavenging


---

### 8. Indicated Power Only (No Friction)

**Assumption:** Calculated power is indicated power (pressure-volume work).

**Mathematical Form:**
```
IMEP = W_indicated / V_swept
P_indicated = IMEP × V_d × (RPM / 120) × n_cylinders  [for 4-stroke]
```

**Reality:**
- Brake power (at crankshaft) = Indicated power - Friction losses
- Friction includes: piston rings, bearings, valvetrain, oil pump, accessories
- Friction mean effective pressure (FMEP): 0.5-2.5 bar typical


---

### 9. No Valve Timing Effects

**Assumption:** Valves open/close instantaneously at ideal timing.

**Current Implementation:**
- Intake: 0-180° (simplified)
- Compression: 180-360°
- Power/expansion: 360-540°
- Exhaust: 540-720°

**Reality:**
- Cam profiles create gradual valve opening (lift curve)
- Overlap period (both intake and exhaust open)
- Variable valve timing (VVT) changes events dynamically
- Valve float at high RPM


---

### 10. Simplified Volumetric Efficiency

**Assumption:** Air mass intake is estimated, not calculated from first principles.

**Current Implementation:**
```
m_air = ρ_intake × V_swept × VE_assumed
VE_assumed = 0.85 (fixed)
```

**Reality:**
- VE varies with RPM (wave dynamics, valve timing)
- VE varies with throttle position
- Peak VE at resonant RPM (runner tuning)
- Typical VE: 70-95% depending on design


---

## Limitations Summary

### What This Model **CAN** Do:

✅ **Calculate thermodynamic efficiency** accurately for given compression ratio
✅ **Demonstrate pressure-volume cycle** and verify thermodynamic laws
✅ **Provide baseline** for validation infrastructure
✅ **Test at boundary conditions** (various CR, bore/stroke, RPM)
✅ **Validate software architecture** before adding complexity
✅ **Estimate relative performance** (comparing similar engines)

### What This Model **CANNOT** Do:

❌ **Predict absolute power/torque** accurately
❌ **Model cam timing effects** (cannot predict cam swap results)
❌ **Account for intake/exhaust tuning** (runner length, header design)
❌ **Simulate part-throttle operation** accurately (no pumping losses)
❌ **Predict knock tendency** (no temperature/pressure history)
❌ **Model forced induction** (the baseline is NA only)
❌ **Estimate emissions** (no combustion chemistry)

---

## Documented Test Cases

### Theoretical Validation (Textbook Examples)

The baseline's theoretical validation tests check it against textbook results:

1. **Thermal efficiency** matches Otto cycle formula: `η = 1 - 1/CR^(γ-1)`
2. **Isentropic relations** hold during compression/expansion
3. **Ideal gas law** (PV = mRT) consistent throughout cycle
4. **Displacement calculations** match standard formulas
5. **Boundary conditions** (CR 6:1 to 15:1, RPM 1000-7000) valid

**Reference:** `tests/core/engine/thermodynamics/test_OttoCycle.cpp`

## References

### Primary Sources

1. **Heywood, J. B. (1988).** *Internal Combustion Engine Fundamentals*. McGraw-Hill.
   - Chapter 5: Ideal Models of Engine Cycles
   - Chapter 9: Combustion in Spark-Ignition Engines

2. **Ferguson, C. R., & Kirkpatrick, A. T. (2015).** *Internal Combustion Engines: Applied Thermosciences* (3rd ed.).
   - Chapter 4: Thermodynamic Analysis of Ideal Models
   - Chapter 7: Burn Rate and Flamefront Analysis

3. **Stone, R. (2012).** *Introduction to Internal Combustion Engines* (4th ed.).
   - Chapter 2: Thermodynamic Principles
   - Chapter 3: Combustion and Fuels

### Validation Methodology

4. **SAE J1349** - Engine Power Test Code - Spark Ignition and Compression Ignition
5. **SAE J1995** - Engine Power Test Code - Gross Power Rating

---
