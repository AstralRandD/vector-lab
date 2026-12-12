# Astral R&D — Virtual Vector Calculus Laboratory

**Technical Bulletin #34 · Version 0.2 · 12 December 2026**  
**Status: working educational prototype — not independently peer reviewed**

![Preview of the Astral R&D Vector Calculus Laboratory](docs/reference-mockup.webp)

An experimental, friendly introduction to vector calculus for first-year university physics and mathematics students. Inspired by classic mid-century educational instruments: **Explore · Experiment · Understand**.

## What's new in V0.2 — complete first-draft textbook

The **Theory** tab is now an actual book, not a set of experiment links. It opens at **Foundations F1** and offers four gentle prerequisite lessons for those returning to mathematics after many years:

1. Coordinates, numbers and graphs
2. Equations, functions and graphs
3. Slopes and derivatives
4. Areas, integrals and partial derivatives

These lead to **all eleven** core vector-calculus chapters, from Scalars and Vectors to Maxwell's Equations. Every lesson includes a plain-English narrative, illustrated figures where helpful, explained notation, a worked example, a question with hidden answer, and chapter navigation. Chapters 6–11 are **written lessons**, not yet interactive simulators.

The entire book is also available as **[`textbook.html`](textbook.html)** for continuous reading or **Print / Save as PDF**. The self-contained **`offline.html`** includes the book as well as the experiments.

**Publication:** once GitHub Pages is enabled via repository **Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save**, the public site is expected at `https://astralrandd.github.io/vector-lab/`. This README link is *not* proof that Pages is enabled or deployed.

## Open the working prototype

**The easy way:** download the project ZIP, extract it, and double-click **`offline.html`**. This completely self-contained file needs only a modern web browser. It does not need internet access, a server, an account, or any additional software.

The editable developer version is `index.html` + `styles.css` + `app.mjs` + `math-core.mjs` + `theory-content.mjs` + `assets/retro-guide.svg`. Browser security settings sometimes prevent local JavaScript module imports, so run it using a local web server:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000/`. On Windows, use `py -m http.server 8000` if `python` is unavailable. You can also host the project as a static website using GitHub Pages (Settings → Pages → Deploy from a branch → main / root). **GitHub Pages is not automatically enabled by adding these files.**

## Laboratory contents

| No. | Topic | V0.1 status |
|---:|---|---|
| 1 | Scalars and vectors | **Interactive**: vector lengths, angles, sum, dot product |
| 2 | Vector fields | **Interactive**: 6 fields, drag probe, streamlines |
| 3 | Gradient | **Interactive**: 4 scalar fields, gradients and Laplacians |
| 4 | Divergence | **Interactive**: local divergence and numerical square flux |
| 5 | Curl | **Interactive**: animated paddle wheel, curl and circulation |
| 6 | Line integrals | Full first-draft theory chapter; interactive apparatus planned |
| 7 | Surface integrals | Full first-draft theory chapter; interactive apparatus planned |
| 8 | Gauss’s theorem | Full first-draft theory chapter; interactive apparatus planned |
| 9 | Stokes’ theorem | Full first-draft theory chapter; interactive apparatus planned |
| 10 | Laplacian | Full first-draft theory chapter; interactive apparatus planned |
| 11 | Maxwell’s equations | Full first-draft theory chapter; interactive apparatus planned |

There are also five navigation tabs (Home, Experiments, Theory, Exercises, Help), a full first-draft 15-lesson textbook and eight templates for randomised numerical questions, with checked answers, hints and worked solutions. This is an **early exercise system**, not yet a comprehensive examination service.

## Important mathematical points

- The 2D scalar curl of `v=(−ky,kx)` is `2k`; its local divergence is zero. The angular velocity of a *small ideal paddle wheel* is **`curl/2 = k`**, not `curl`.
- A shear flow can have nonzero curl even when its streamlines are straight.
- Gradient, divergence and curl calculations use **analytic expressions**, not decorative animations. Outward flux and circulation are also independently computed by numerical line integration.
- The numerical flux/circulation comparison is a finite-square approximation to the local derivative; it is exact to rounding for constant derivatives, not necessarily at all points for more complicated fields.
- The speed colour scale is qualitative, normalised for display; it is not a universal physical velocity calibration.
- Although this version uses 2D plots, Maxwell’s equations and full three-dimensional vector calculus are not reduced to 2D in the theory notes.

## Testing

The mathematical engine is independent of the user interface. With Node.js 18 or later installed, run:

```sh
node --test tests/math.test.mjs
```

The tests check finite-difference derivatives, analytic gradient/curl/divergence, the half-curl angular velocity, Gauss flux, Stokes circulation, and vector operations. The source has also been checked for JavaScript syntax. **External peer review and a full multi-browser visual/accessibility audit remain to be done.**

## Controls

Use the left menu to choose an experiment. For experiments 2–5, drag the marker on the plotting area to change its position. The plotting area also accepts arrow keys when focused. Adjust field strength, select alternative functions and toggle vector arrows or streamlines. Experiment 1 uses four sliders. Select Exercises for randomised questions.

## Structure

```text
index.html           Modular developer front end
styles.css           Visual styling inspired by the reference illustration
app.mjs              Interactive canvas renderer and user interface
theory-content.mjs   Four foundations lessons and chapters 1–11
textbook.html        Printable standalone edition of the complete book
math-core.mjs        Analytic mathematics and independent numerical integrators
offline.html         All-in-one, double-click-to-open edition
assets/retro-guide.svg   Cropped retro illustration from project concept artwork
docs/TB-34.md        Technical bulletin and roadmap
docs/reference-mockup.webp  Original appearance target
tests/math.test.mjs  Mathematical unit tests
```

## Current limitations and next revisions

The reference image is a **design target**, not a claim of perfect pixel-for-pixel equivalence. The V0.1 application recreates its general typography, masthead, sidebar, experimental plot, controls, calculations and vintage graphic. More refinements, mathematical review, interactive topics 6–11, more advanced textbook exercises and graded examination facilities are future work.

Designed and maintained by Astral R&D with AI development assistance. Project owner to confirm the eventual software/content licence before external reuse or redistribution; public visibility alone does not confer a copyright licence.