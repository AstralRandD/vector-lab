# TB #34 — V0.3 acceptance checklist

**Purpose:** A practical set of experiments to run on the published website or in `offline.html`. Results below use the initial settings unless stated otherwise. This is a developer sanity check, not a substitute for academic peer review.

## First checks

1. Open the [public laboratory](https://astralrandd.github.io/vector-lab/) and confirm the masthead reads **TB #34 · V0.3**.
2. Check that all eleven entries in the left sidebar have green ticks.
3. Open **Theory**: F1–F4 and CH1–CH11 should still be available.
4. Open **Exercises** and check that you can mark a simple numeric answer.

## New apparatus

| Experiment | What to try | Expected behaviour |
|---|---|---|
| **6 — Line integrals** | Select `Circular flow`, then **Use circle**. Click **Reverse ↔**. | Positive circulation becomes negative, with similar magnitude. **Clear** and mouse-click to create a new path. |
| **7 — Surface integrals** | Select **Along +z**, set tilt **0°** and side **1.70**. Then tilt to **90°**. | Signed flux starts at **2.8900** and falls to approximately **0**. Physical area is unchanged. |
| **8 — Gauss's theorem** | Set **Radial source**, side **1.70**, strength **1.00**. Switch to **Radial sink**, then **Stretch / compression**. | Source total flux **+14.7390** = divergence×volume; sink **−14.7390**; divergence-free stretch **0**. |
| **9 — Stokes' theorem** | Use circular vortex; switch to **Square** then **Clockwise**. | Boundary and surface calculations agree within quadrature tolerance. Changing to clockwise reverses both signs. |
| **10 — Laplacian** | Use **Gaussian hill**; increase model time. Switch to **Wave pattern**, increase time. | Hill spreads and cools. The ripple decays toward zero. Local `α∇²T` is the exact instantaneous temperature-change rate. |
| **11 — Maxwell's equations** | Cycle through all four equations. | Each shows equal left- and right-hand sides for a deliberately idealised field. Faraday is **−1** at k=1; Ampère–Maxwell **+1**; magnetic divergence **0**; electric divergence **+1**. |

### Checks on the mathematics

`node --test tests/*.test.mjs` should report **19 passing tests**.

The Stokes circular boundary is approximated by a 640-sided polygon for line integration. A small difference between boundary circulation and the exact circular-area quadrature is expected. Compare signs and approximate values rather than insisting on precisely matching decimals.

Maxwell demonstrations are exact idealised 3D fields shown as a **z = 0** section in **ε₀ = μ₀ = 1** units; they are not a full electrodynamics solver. The heat simulation is an exact initial-value solution on an infinite plane, not a finite laboratory boundary-value solver.

### Deferred work

Independent specialist review; full keyboard/screen-reader audit; more physical field models; a guided-prediction mode; expanded exercise bank and exam machinery; user evaluation of explanations and difficulty.