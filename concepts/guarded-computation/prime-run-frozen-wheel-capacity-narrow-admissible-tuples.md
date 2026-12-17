# Frozen cumulative offsets and narrow admissible tuples

**Carrier.** A prime boundary at a nominal floor progression may move by an offset in a finite set E. After extracting a phase with stride divisible by the wheel and freezing the residual floor, the surviving offsets are exactly E_z = {e in E : z+e is a unit at every wheel prime}.

**Exact dictionary.** For a wheel containing all primes through |E|, max_z |E_z| is the largest admissible subset of E. The forward implication checks excluded residues; the inverse uses CRT on any admissible subset. Enlarging the wheel cannot improve the worst phase. On K consecutive offsets this is exactly max{r:H(r)<K}, where H measures least admissible diameter.

**Run transfer.** With arbitrary positive real nominal stride bounded by a fixed power of X, extract an approximately wheel-multiple stride via Dirichlet, then freeze one carry. The log exponent is twice the palette capacity; fixed rational or integer stride needs only the capacity. If T checkpoint indices are allowed off-track, use all O_E(sqrt(M)) carry pieces and charge each exceptional index once, as in [the sparse-outlier argument](https://github.com/eliottcassidy2000/math/blob/923291fed6e5294f5c8b7617ad0068f7d3a3789b/research/gilbreath-real-stride-prime-run-sparse-outlier-bound.md). This gives O_E,C((log X)^(2A)+T(log X)^A) for palette capacity A.

**Boundary.** The palette capacity is sharp as a wheel statistic. The resulting run bound need not be sharp, and hot bands do not by themselves bound cumulative displacement.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/24989967aacec0f18d9a6093211ddb5f8d84f0da/research/gilbreath-offset-palette-admissible-tuple-width-exact-wheel.md) · [Earlier prime-run wheel and Jacobsthal dictionary](capped-prime-runs-inverse-jacobsthal-dickson.md).
