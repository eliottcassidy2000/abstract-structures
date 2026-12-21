# Fixed even pools have the ordinary second-order packing cost at every fault distance

This continues the [all-even-pool physical queries](https://github.com/eliottcassidy2000/math/blob/e2a43c6cd3aab6973162664623bdae67fdb2be05/research/riemann-odd-slab-even-pool-physical-read-budgets.md), the [exact one-lie Hamming windows](https://github.com/eliottcassidy2000/math/blob/6ae8c8b12bdccadf19bdc947957174ffd2b54f44/research/euler-slab-even-pools-one-lie-hamming-windows.md), and the [signed one-erasure roof](signed-odd-read-erasure-exact-roof.md). Unlike fixed-weight pair queries, arbitrary physical even pools have a logarithmic rather than linear read cost.

**Theorem.** For every fixed e,s≥0, put D=2e+s+1 and t=floor((D−1)/2). Along physical odd slabs with n≡2 mod 4 and n→∞, the optimal number of distinct fixed physical reads, either calibrated or with unknown global calibration, is
$$
\log_2 n+t\log_2\log_2 n+O_{e,s}(1).
$$
In particular even-pool restrictions and unknown calibration do not impose an extra logarithmic term. This assertion leaves intact the exact finite windows and the adaptive transcript obstructions.

## Lower bound

The n words of one fixed calibration have minimum distance D, by the two-error-plus-erasure distance test. Hamming balls of radius t around them are therefore disjoint, whether or not the experiment actually allows t errors instead of the given mix. At length L, this gives n Σ_{j≤t} C(L,j)≤2^L. Since L≥log₂n, it gives the claimed second term.

## Upper bound: unrestricted distance, then physical columns

1. **Construct a linear word space.** Let k=ceil(log₂(2n)), R=ceil(log₂ k)+1 and J=k+tR. For all sufficiently large n, J≤2^R−1. Choose J different nonzero elements u_i in F_(2^R), and impose the t field-valued parity equations Σ_i c_i u_i^a=0 for a=1,3,...,2t−1. The binary kernel has dimension at least J−tR=k. A nonzero word of weight b≤2t would also have its even power sums through 2t vanish, by squaring. The equations with powers 1,...,b then give an invertible Vandermonde system on the b occupied nonzero sites, contradiction. Thus the distance is at least 2t+1. If D=2t+2 append a parity check bit to gain one in distance. For t=0 the same argument just takes a binary vector space (and adds parity if D=2).

2. **Impose column parity without losing distance.** Work inside a k-dimensional subspace, of size ≥2n. Choose four independent vectors u,v,w,z and the six-point seed {u,v,u+v,w,z,w+z}. It has XOR zero. Reserve their 16-point span; outside it take (n−6)/4 disjoint cosets of a two-dimensional subspace of that span. There is room for all required cosets when n≥10. Each coset has XOR zero. The resulting n selected words therefore have even column weights. In the calibrated case discard any constant columns, which contribute no distance.

3. **Allow unknown calibration without any constant read.** Before removing constants, append D formal zero coordinates. The full signed code is the chosen words and their complements: opposite-sign comparisons now differ in at least D positions on the appended coordinates, and same-sign comparisons retain the existing distance. To make the experiments physical, reorient exactly two chosen representative words, complementing them in *all* coordinates. This does not change the full signed code and keeps each column even. Choose the two labels so their pair is neither a current column support nor its complement. Since there are O_D(log n) columns and C(n,2) choices, this is possible. Every column is now both nonempty and proper, including every appended coordinate.

4. **Ensure distinct physical edges.** Let n=2m with m odd. For any even proper pool of size 2b, split it into two b-sets and choose the same m−b names outside it. These give two m-sets whose symmetric difference is the prescribed pool. They define distinct opposed classes, since the pool is neither empty nor the whole set. A fixed physical edge is obtained in at most four ways: swap the representatives and/or complement both. Complementing just one changes the pool to its different complement. So at least C(2b,b)C(2m−2b,m−b)/4≥2^(m−2) realizations are available. If several columns represent the same question, or complementary questions, choose fresh physical edges and use the appropriate known sign convention. The length O_D(log n) is negligible compared with that copy count.

The constructed length is k+tR+O(D), agreeing with the packing lower bound at second order. The spare factor of two in the word space avoids every near-full XOR obstruction at the cost of just one information bit; the reorientation step handles global calibration without requesting a nonphysical empty pool.
