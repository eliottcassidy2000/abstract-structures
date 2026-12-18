# Every small marked Walsh cell has an exact minimum mass

In the finite balanced all-cut model let n be even, M=binom(n,n/2), and λ=1/(n−1). Optimal leakage means |E χ_A|≤λ for every proper nonempty cut. Let a cell prescribe s marked signs x up to global reversal. Put d=#{marked pairs ij : x_i x_j=−1}. For all sufficiently large n, uniformly for 2≤s≤√n, its minimum possible mass at optimal leakage is
```
max(0, n+2d−2^(s−1)) / [(n−1) 2^(s−1)].
```
When the minimum is zero the rest of the slice can all remain positive. This sharpens the [dyadic all-equal deletion](https://github.com/eliottcassidy2000/math/blob/bb285697e38ee7320f9cad286a6b9a0504907d49/research/weil-balanced-deletion-sharp-liminf-and-dyadic-walsh-cell.md): at n=2^q and s=q+1, monochromatic cells are deletable but **every mixed cell is forced**, with exact mass 2d/[n(n−1)]. A forced mixed cell has uniform size (1+o(1))M/n. Combined with the [arbitrary-deletion repair](https://github.com/eliottcassidy2000/math/blob/3c0b2ec029d58063fad4f3aeee66a8fa60686cf3/research/weil-balanced-clock-slice-hypercontractive-deletion-guarantee.md), this gives the sharp leading arbitrary-deletion constant 1 at powers of two themselves, not only just above powers of two. It does not settle the general even-n constant or the arithmetic Artin question.

## Projection and completion

By total balance, Σ_{j≠i} E y_i y_j=−1 for every i, so the optimal cut cap forces every pair mean to be −λ. Symmetrization under global reversal does not affect the cell mass. Any complement-symmetric law on the marked signs with pair means −λ and all other nonempty even moments bounded by λ extends to the whole slice by completing uniformly at the required balance. This works uniformly for s≤√n once n is sufficiently large.

To see this write m=n−s, S=Σ y_i on the marks, and f_j for the conditional product of j unmarked signs. Cross pairs have mean −E(y_i S)/m=−λ, and the unmarked pairs follow by total balance and exchangeability. The recurrence
```
f_0=1, f_1=−S/m,  (m−j)f_(j+1)=−S f_j−j f_(j−1)
```
gives f₂=(S²−m)/(m(m−1)), f₃=O(n^(−3/2)), f₄=O(n^(−2)) uniformly in |S|≤s. Through j≤(m−s)/2 the sum of absolute recurrence coefficients is ≤1. The remaining O(s+1) steps to m/2 have cumulative amplification exp(O((s+1)²/m))=O(1); hence f_j=o(1/n) for every 3≤j≤m/2. Cut complement reduces to that range. For a higher cut with one unmarked port, expand E(χ_A S): every one of its s terms is a nonempty even marked moment, and division by m gives o(1/n). With two unmarked ports and nonempty even A, |E(χ_A S²)|≤s²λ+2 (at most one pair term is constant, with coefficient two). The contribution from −m Eχ_A in f₂ is O(nλ), so the whole cut is O(n^(−2)). Odd cuts vanish, purely marked cuts were given, and all pairs are exact. Uniform completion of positive marked weights leaves every allowed full state positive.

## Saturate every permitted Walsh term

Let N=2^(s−1). By Walsh inversion the target cell probability is N^−1 Σ_{A even} Eχ_A·χ_A(x). Pairs crossing the sign split of x contribute +λ instead of a possible −λ. All other nonconstant terms contribute at least −λ. This is the displayed lower bound when positive.

For attainment start with the formal complement-symmetric cube density relative to uniform,
```
g(y)=1+λ−λN·1_{y=±x}−2λ Σ_{ij crossing the sign split of x} y_i y_j.
```
This has all pair means −λ and all remaining nonzero even moments equal to −λχ_A(x). It is strictly positive outside the target since 2λd≤λ s²/2<1+λ. If its target value is nonnegative, this is an actual projected law attaining the lower bound. Otherwise interpolate with the projection of the uniform balanced-slice law until the target value is zero. The uniform slice has all pair means −λ and no larger higher-cut magnitude (its even moment magnitudes are binom(n/2,j)/binom(n,2j), 0<j<n/2). The interpolated density remains strictly positive elsewhere, retains all the caps, and completes by the projection theorem. At dyadic n the formula shows exactly which marked sign cells are removable.

The dyadic upper obstruction also works slightly *below* a power of two: for s=q+1 use a near-even marked split to get d=⌊s²/4⌋ and take n>2^q−2d. Thus the same constant holds along even n within this lower-side window of a power of two.

## Archive contacts

- [Marked tournament substitution](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/UNIFORM_BLIND_MARKED_VISIBLE.md): the unmarked context misses a switch, whereas a named contact makes its sign relevant. Here the analogous extra data are the d named pair terms and their forced signs.
- [Finite Legendre recurrence](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/01-canon/theorems/THM-2021-gmc2-legendre-finite-recurrence-closure.md): three-term transfer estimates certify all further observations instead of checking a few initial ones. Here the recurrence certifies the high-order cuts after completion.
- [Dyadic Petersen projection centers](https://github.com/eliottcassidy2000/math/blob/0cde797014ea2bb82bda2ce4c2c78d035f30bc01/05-knowledge/results/harmonic_binary_petersen_projection_center_symmetry_orbits_20261210.md): the admissibility of a projection depends on which named data survive. Here it is the marked sign split, not the underlying number of marked ports alone, that decides whether the dyadic cell can disappear.
