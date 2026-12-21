# The quadratic positive Pell phase-bank lower bound holds at every deficit ratio

This extends the [finite positive phase-bank result](https://github.com/eliottcassidy2000/math/blob/07ee727831693f7fb5b4098c32c36b5c79f6bbdd/research/heraclitus-erdos367-pell-phase-bank-optimal-flattening.md) to **all fixed 0<r<1**, without a nonvanishing assumption on the individual deficit multipliers. As before this concerns the limiting marked, varying-ratio Pell model, not the unrestricted Erdős #367 product.

Write the normalized prefactor as P_b * λ_r * μ, with the base phase kernel satisfying c_b/(1+k²) ≤ |P̂_b(k)| ≤ C_b/(1+k²) for nonzero k. Let μ be a positive probability supported on at most M phases. Let λ_r be the probability formed from weights (1−r)r^(j−1) at the deficit phases. Its atom square sum, *after* merging collisions, is at least
```
e_r = (1−r)² Σ_(j≥0)r^(2j) = (1−r)/(1+r).
```
Put η=λ_r*μ. Because all masses are positive, merging coincident phase sums can only increase the square sum. Thus Σ η({x})²≥e_r Σ μ({x})²≥e_r/M. This remains true for any countably atomic λ if e_r is replaced by the sum of squares of its masses.

Apply Fejér **after** convolution, not before:
```
Σ_(|k|≤L) (1−|k|/(L+1)) |η̂(k)|² ≥ (L+1)e_r/M.
```
The double integral against the nonnegative Fejér kernel proves this: its diagonal contributes (L+1) times the squared atom masses, and all off-diagonal terms are nonnegative. Take L=ceil(2M/e_r)−1. After removing the constant mode, at least one unit of squared Fourier mass remains. Parseval therefore gives
```
|| P_b * η − mean(P_b) ||∞ ≥ c_b / (1+L²).
```
Individual coefficients of λ_r may cancel; the positive diagonal ensures enough frequencies survive in the window anyway. In particular the lower constant is proportional to e_r² up to a universal factor. The uniform cyclic M-arm menu kills the harmonics not divisible by M. Since |η̂(k)|≤1, summing the O_b(k^−2) tail over multiples of M gives the matching O_b(M^−2) upper bound. Since the kernel represents a strictly positive prefactor, taking its logarithm preserves the order of phase variation.

Consequently the best bank has suppression Θ_(b,r)(M^−2) for every fixed deficit ratio, not only r<1/2. For r varying with M, the displayed lower bound does not assert an r-uniform matching constant and we do not interchange the bank size with the large-label Pell limit. The same Fejér lower argument applies to a transfer with |P̂(k)|≥c/(1+|k|)^α, giving a lower of order (e_r/M)^α; if α>1 and there is a matching upper envelope, the uniform bank gives the matching rate for fixed r.

## Three independent archive draws

- [Dynkin/quiver root enumeration](https://github.com/eliottcassidy2000/math/blob/8ba3cca645ffd2fd132a9e38c03bc7bc57d23757/04-computation/quiver_dynkin_deep.py): keep the Cartan mark when comparing root counts. Here the decisive datum is the square mass of the *combined* marked phases rather than a separate Fourier minimum for each transfer.
- [Odd-cycle conflict and frustration/percolation dictionary](https://github.com/eliottcassidy2000/math/blob/f5b9c05fb952335b32d78706784f83bef0835dc9/07-reflections/the-fundamental-truths-in-every-language.md): the hard-core interpretation organizes positive configuration weights. The corresponding exact step here is that merging equal positive labels can only increase the collision square sum, not hide it.
- [Tournament polyhedral shells and Camion/Busch bound comparison](https://github.com/eliottcassidy2000/math/blob/17f79bf9aeaef2be2aee27de08e87edaadb23a7c/05-knowledge/results/camion_busch_gaps_polyhedra_collatz_20261002.md): a valid lower-bound method can miss a region without the phenomenon failing there. Here the restriction r<1/2 is a limitation of bounding individual harmonics, removed by summing their squared contributions.
