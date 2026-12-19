# Conditional rigidity reaches the even-dimensional shoulders

[Cauchy's parity trade](https://github.com/eliottcassidy2000/absolute-shtuka/blob/f7688aa03a0394be48ca9b95cd5cb061aa7205fb/research/cauchy-filtration-atom-odd-dimension-rigidity-exact-cutoff.md) establishes nonuniqueness more than half a unit off center in even arity, while the [central polynomial certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/e0382616dfbb955f17a95d9403c72a22ac1ed592/research/shannon-sum-filtration-central-extremizer-all-arity.md) only used even arity at the center. This closes most of the gap by first conditioning on one coordinate.

**Theorem.** Let r=2m≥4, with each proper marginal independent uniform on [0,1). For
```
|c−m| ≤ (m−1)/(2m−1),
```
the modular coupling is the unique law maximizing the atom at c. Thus in arity four the proved interval is [5/3,7/3], and the remaining open shoulder on either side has width 1/(4m−2) between this bound and half a unit off center. The half-unit endpoint itself is not classified here.

**Proof.** By reflection take c=m+η, 0<η≤(m−1)/(2m−1). Fix any coordinate i and condition on V_i=t. For almost every t, the remaining 2m−1 coordinates have independent uniform proper marginals: add the fixed coordinate to any one of their proper marginal tests and use the original independence hypothesis. The optimum for the atom at c−t in this conditional problem is the probability that the sum of 2m−2 independent uniforms lies in (c−t−1,c−t]. Its integral over t is the unconditioned optimum, by the unit-band formula. Consequently a maximizing law must be conditionally optimal for almost every t.

For t≥η, the conditional target c−t lies in [m−1,m], the odd-dimensional rigidity interval. Thus the conditional law agrees with the modular law for almost every such t. This works for every i, so the two measures agree on the complement of the small cube [0,η)^r: decompose that complement into disjoint pieces according to the first coordinate that is ≥η.

Now restrict both laws to that cube. Their proper projected measures remain equal, since both full projected measures and the already-matched exterior pieces agree. The modular law inside the cube has S=η+j for integers j≥0 with j<(2m−1)η. There are at most m−1 such layers. The product of squared factors (S−η−j)^2 over these layers has degree at most 2m−2. Every monomial therefore misses a coordinate and is determined on the small cube by its proper projected measures. The polynomial is nonnegative and has zero integral for the modular law, hence vanishes almost surely for the other law inside the cube. Its sum is then congruent to c modulo one everywhere. With the first r−1 weights already jointly uniform, this forces the full modular coupling.

The strict inequality in the layer count uses the open upper cube face, so it proves the endpoint too. The remaining shoulders are precisely where this argument runs out of proper-marginal degree, not an assertion of nonuniqueness there.

## Archive translations

[Block-cut gluing](https://github.com/eliottcassidy2000/abstract-structures/blob/5ef261785c4d1b94020c18d15cc3cd5dce0e999a/research/moonshine-wired-polarization-block-cut-exact-seam.md) separates already matched pieces from a shared boundary. [Finite grid two-seam budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/50469c436877b0d4e2a11b356ebf19b15f4625dd/research/shannon-sum-filtration-seams-with-fixed-grid.md) isolate the remaining capacity after exterior reads. [Three-site Smith moments](https://github.com/eliottcassidy2000/abstract-structures/blob/85b6eec2df52d37fd627ad846735c7f2d649f3ee/research/moonshine-three-site-four-read-exact-smith.md) give a separate instance where the degree budget matters. None is a cross-prime descent statement.
