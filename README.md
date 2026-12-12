# Astral R&D — Virtual Vector Calculus Laboratory

**Technical Bulletin #34 · Version 0.3 · 12 December 2026**  
**Status: eleven interactive educational prototypes — awaiting independent academic review**

![Astral R&D vector calculus laboratory concept artwork](docs/reference-mockup.webp)

**Explore · Experiment · Understand.** A free, offline-capable mathematical laboratory for first-year physics students and independent learners returning to calculus. The project keeps its distinctive mid-century Astral R&D educational-instrument appearance.

## Try it online

**[Open the live laboratory](https://astralrandd.github.io/vector-lab/)** — published from the `main` branch using GitHub Pages. If GitHub is still processing an update, the site may briefly display the previous version.

For a completely offline experience, **download the project as a ZIP**, extract it and double-click `offline.html`. Nothing needs to be installed and no account is needed.

## Version 0.3: eleven interactive experiments

| No. | Subject | Interactive apparatus |
| ---: | --- | --- |
| 1 | Scalars and vectors | Vector components, resultant and dot product |
| 2 | Vector fields | Draggable vector probe, six fields and streamlines |
| 3 | Gradient | Four scalar maps and live gradient arrows |
| 4 | Divergence | Moveable flux box, boundary flux and local divergence |
| 5 | Curl | Animated ideal paddle wheel, angular velocity = curl/2 |
| 6 | **Line integrals** | **Draw a piecewise-linear path, reverse it, close it or choose a circle. Live numerical integral** |
| 7 | **Surface integrals** | **Tilt a finite 3D patch and calculate oriented flux through its actual area** |
| 8 | **Gauss's theorem** | **Inspect a closed 3D cube: six outward face fluxes against divergence × volume** |
| 9 | **Stokes' theorem** | **Compare independent boundary and surface quadratures for circles and squares** |
| 10 | **Laplacian** | **Four exact, evolving 2D heat-equation solutions and local ∂T/∂t** |
| 11 | **Maxwell's equations** | **Four idealized 3D analytic examples, displayed as 2D slices and checked term-by-term** |

### Accompanying textbook

Select **Theory** for fifteen first-draft lessons: **four foundations lessons** (coordinates, graphs, algebraic functions, derivatives, integrals and partial derivatives) followed by **chapters 1–11** through Maxwell's equations. There are worked examples, questions with revealable answers, and links to the related experiments. `textbook.html` is the continuous printable edition.

### Exercises

There are currently eight randomised numerical exercise templates with hints, feedback and worked solutions. This is a prototype question bank, **not a complete examination system**. Scores exist only for the current browser session.

## Scientific interpretation and limits

The goal is to show mathematics, **not just pictures that look plausible**:

- The six new instruments use separate pure functions in `advanced-core.mjs`, with an independent set of numerical tests.
- Experiment 7 works with a true **3D** oriented planar patch in a uniform field.
- Experiment 8 uses a true **3D** cube, not a 2D cartoon of the divergence theorem.
- Experiment 9 illustrates the planar special case of Stokes' theorem. Its numerical boundary circulation and curl-area integral are computed independently, so a small residual from quadrature is expected.
- Experiment 10 uses four exact time-dependent solutions to **∂T/∂t = α∇²T** on an unbounded 2D plane: bowl, plane, Gaussian hill and sinusoidal ripple. It does **not** model arbitrary thermal boundary conditions.
- Experiment 11 uses **idealised, mathematically consistent 3D fields** in **normalised units, ε₀ = μ₀ = 1**. The plots show a `z = 0` cross-section. They do not constitute a full Maxwell/EM-wave solver or a model of a finite antenna or charge distribution.
- The original curl wheel uses **angular velocity = half the curl**, not curl itself.

All materials remain draft educational content and have **not** been externally peer-reviewed. More edge-case checking, screen-reader testing, real pedagogical review and an extension of the exercise bank are priorities.

## Installation and files

For offline students: double-click **`offline.html`**.

For developers: because the modular source uses JavaScript ES modules, serve the directory using e.g.:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`.

```text
index.html               GitHub Pages / modular website
styles.css               Responsive Astral blue-and-cream design
app.mjs                  Original experiments 1–5, textbook & exercises
math-core.mjs            Original analytic vector-field mathematics
advanced-labs.mjs        Experiments 6–11, interaction and canvas drawings
advanced-core.mjs        Independently testable advanced mathematics
theory-content.mjs       All 15 textbook lessons
textbook.html            Continuous printable companion textbook
offline.html             Single-file offline edition (generated)
make_offline.py          Regenerate offline.html from the modular code
assets/retro-guide.svg   Original mid-century guide illustration
docs/TB-34.md            Technical Bulletin, mathematics and limitations
docs/reference-mockup.webp  Design concept image
tests/math.test.mjs      V0.1 core tests
tests/advanced.test.mjs  V0.3 core tests
```

On a machine with Node.js 18 or newer, run the tests with:

```sh
node --test tests/*.test.mjs
```

A local headless Chromium smoke test was run for **all eleven** experiments with no JavaScript errors, in addition to **19 passing mathematical unit tests**. This is not a claim of exhaustive browser or physics validation.

**Licence:** this public GitHub repository does **not** yet have a declared open-source licence. The project owner will choose licence terms for the software, artwork and textbook before third-party redistribution.

Created by Astral R&D with AI development assistance. The aim is to use artificial intelligence to develop **human** intelligence.