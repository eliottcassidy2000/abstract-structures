# BSD triangle guard: exact grid budget and alias kernel

In [the BSD moving-band comparison](https://github.com/eliottcassidy2000/math/blob/79ca2a9c2df68ced7221ab8b960ecad848dfe8e3/research/riemann-bsd-moving-band-positive-guard-fejer-budget.md), positivity is the constraint that a real-even trigonometric polynomial P of degree at most n−1 is nonnegative everywhere. Its coefficients weight the symmetric triangle translates. Normalize P(0)=1; write b for the central coefficient. This is a finite Fourier-design problem, not a claim about elliptic zeros.

Let θ_j=2πj/n, and put p_j=P(θ_j). Then p_0=1, p_j=p_(n−j)≥0, and b=(1/n)Σp_j. **These are all the constraints on the grid profiles.** In fact, for any such p use
```
F_n(θ) = |1+exp(iθ)+⋯+exp(i(n−1)θ)|²/n²,
P(θ)   = Σ_j p_j F_n(θ−θ_j).
```
The kernel is nonnegative, even, and cardinal on the grid (value 1 at zero and 0 at all other grid points). Therefore the displayed interpolant is nonnegative, even by symmetry of the profile, normalized, and has the indicated central coefficient.

Consequences at b=1/n+ε:

- The total noncentral grid mass is exactly nε. A named noncentral frequency away from the Nyquist point can receive at most nε/2, since its reflection must receive the same. For even n the Nyquist point alone can take nε. Both bounds are sharp by concentrating the profile as indicated.
- For ε=0 there is just one *polynomial*, not just one grid profile. Each noncentral zero has even multiplicity by nonnegativity; multiplying the Laurent polynomial by z^(n−1) gives an ordinary polynomial of degree at most 2n−2 with the n−1 prescribed double roots. Normalization therefore fixes F_n.
- For ε>0 the grid is not generally identifying. Its kernel on real-even polynomials is spanned by cos(jθ)−cos((n−j)θ), for 1≤j<n/2. Choose all noncentral samples strictly positive; the cardinal interpolant is then strictly positive everywhere since the translated cardinal kernels sum to one. Small positive and negative perturbations in each kernel direction remain feasible. Thus the alias dimension is exactly floor((n−1)/2) for a strictly positive profile, although boundary profiles may have smaller feasible fibers.

## Archive checks

- [Pollock grazing windows](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/05-knowledge/results/cauchy_pollock_grazing_window_count_20261211.md) distinguish a rigid endpoint from newly opened directions immediately above it. Here the directions are explicitly listed cosines; this is not a Pollock counting formula.
- [Noncyclic augmentation-only clocks](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/research/ramanujan_rule90_noncyclic_augmentation_only_shell_staircase.md) separate nontrivial character information from the scalar sector. Here the scalar central coefficient prices the total grid mass while failing to locate it, and some continuous shape directions are invisible at every grid sample.
- [Zeckendorf carries](https://github.com/eliottcassidy2000/math/blob/ac2ffd6335c266d82cdcc047c9b797612531791f/05-knowledge/results/duck_zeckendorf_20260925.md) retain a sidecar after normal-form compression. In this setting exact grid reconstruction above optimum requires one off-grid coordinate per alias direction (generic choices suffice); knowing only the aggregate does not buy these coordinates.

The readout controls signs of the Fourier multiplier on all frequencies, independent of particular zeros. No part replaces the explicit formula's arithmetic hypotheses, section comparison, or global height argument.
