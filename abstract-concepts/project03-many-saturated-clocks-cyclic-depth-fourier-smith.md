# Arbitrarily many saturated skipped clocks: exact cyclic-depth Smith law

**Proved, in the indicated tame local model.** This extends the [two-clock graphic Smith theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/4a55fcd36fdbf1d3a7391cf5df2af4a6f1d1bd40/research/riemann-project03-two-skipped-clocks-graphic-matroid-full-smith.md) in a direction where a hypergraph incidence minor need not be unimodular. The extra hypothesis is on the placement of the deepest occupied cyclic classes; no global shtuka is constructed.

Work over Z_p for a prime p, with n=p-1 and prime-field Teichmüller units. As in the two-clock theorem, pivot on a regular q-gon of deepest roots, q|n, using shifts 0,...,q-1. For each clock j add saturated shifts qw_j l, l=1,...,m_j, with enough columns to interpolate all its occupied nonblind cosets. Let g_j=gcd(n,qw_j), h=gcd_j(g_j), M=n/h. Write z=a ζ^u with ζ primitive of order n and measure the address u from the polygon's anchor a. All the residual rows are constant on cosets of the common subgroup μ_h. The blind common address is u=0 modulo M.

## Fourier basis for the combined column lattice

For each clock the integral column span is the functions on the occupied μ_(g_j)-cosets that vanish at the blind coset, by the unit Vandermonde interpolation of the two-clock proof. This is also the restriction of the full such function module, since omitted cosets can be assigned zero. On the full cyclic bank these functions have a Z_p basis χ_k-1, where χ_k(u)=ω^(ku), ω=ζ^h of order M, and k runs through nonzero multiples of g_j/h in Z/M. Indeed the cyclic Fourier matrix on that quotient is invertible over Z_p: its determinant is a product of differences of distinct Teichmüller units; setting f(0)=0 determines the constant coefficient.

Take the union K of these nonzero frequency sets. The union columns χ_k−1 generate the combined lattice even after restricting to an arbitrary subset of roots. On the full quotient they are linearly independent, an immediate consequence of Fourier invertibility. Its rank is
r=|K|=|union_j {k in Z/M : (g_j/h)|k}|−1.
Equivalently, inclusion-exclusion on the original periods gives r+1 = sum over nonempty J of (−1)^(|J|+1) n/lcm_(j in J)(g_j). The formula counts the *full-bank* rank; scattered occupied classes can reduce it.

For equal residual depth A on the full bank, unit Fourier elimination kills r factors and leaves every other depth A. More generally we have this weighted theorem.

## Exact weighted decoder for consecutive deep cosets

Let a_i be the residual depth at physical root i. In each nonzero common class retain its deepest present root as representative; its other roots have identical rows. Subtracting the representative row from each shallower duplicate preserves the diagonal relation lattice diag(p^a_i): p^(a_rep) is a multiple of p^(a_i). Blind rows are zero. Thus duplicates and blind rows retain their original cyclic factors.

Suppose there is a step s coprime to M such that the r deepest nonblind class representatives have addresses s,2s,...,rs (in any depth order). Then the exact full weighted Smith list deletes those r representative depths and retains all remaining residual depths unchanged. No positive intermediate correction occurs.

Proof: put α_k=ω^(sk) for k∈K. These are pairwise distinct nontrivial Teichmüller units. On the specified r rows, the square matrix is α_k^i−1 for i=1,...,r. Factor α_k−1 from each column; remaining entries 1+α_k+...+α_k^(i−1) are monic polynomials of degrees 0,...,r−1. Their determinant is a Vandermonde, so the original determinant equals, up to sign,
∏_(k∈K)(α_k−1) ∏_(k<l)(α_l−α_k).
Every factor is a unit. These r rows are consequently an integral basis for the row module. Every other row is an integral linear combination of them and has depth no larger than any chosen representative. Subtract the combination, preserving diag(p^a_i) exactly as for duplicates. The column module is then the entire free module on the r selected coordinates and zero elsewhere. Quotienting deletes exactly the indicated r cyclic factors. The earlier q pivot factors were already deleted.

Example: p=211, n=210, q=5, clocks w=(2,3,7) have g=(10,15,35) and h=5, M=42. Their 20,13,5 independent single-clock nonconstant frequencies overlap in 6,2,1 pairwise frequencies, no triple nonconstant frequency. The combined rank is 29 (not 38). Use a full bank, with the deepest residual representatives of classes 1,...,29. Exactly those 29 factors disappear, including for arbitrarily unequal assigned depths respecting that ordering. Other physical representatives and all duplicates retain their depths. The five q-gon pivots are separate.

Scope: full-bank equal depth or the explicit ordered deep class condition. For a scattered deep set, the nonconsecutive character minor can be nonunit; the formula for full rank does not by itself calculate a weighted Smith list. The cyclic origin, named class representatives, and unit minor are essential.

## Three distinct historical transfers

- [June alternating-group Cayley spectrum](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/alternating-group-graph-the-nonabelian-member-s699.md): the full 3-cycle class is separated by character ratios rather than individual arcs. Here the abelian Fourier characters separate saturated clock modules, and the union of their frequency labels (not their marginal ranks) determines the full rank.
- [July torus–mirror curvature clipped-tent kernel](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/knot-curvature-mixed-cohabitation-kernel-opus-20260725.md): chamberwise increments detect the interior curvature but lose diagonal ridge mass; retain the adjacent diagonal cell to recover it. Here subtracting the anchor character is necessary to impose the blind row; deleting the constant without that subtraction would not encode the same boundary.
- [Law-defect entropy and function compression](https://github.com/eliottcassidy2000/math/blob/14b2ae1f253c02246ffd9f05b5d2bdfa846cd41f/07-reflections/law-defect-entropy-function-compression-codex-s279.md): a quotient only preserves the requested target; the K4 class-action quotient retains a missing action sidecar. Our common-class quotient preserves each clock's row but not physical depth; retain every shallower duplicate depth in the final Smith list rather than silently counting only class representatives.

The proof is a finite local algebraic certification, not a claim about the absolute-shtuka existence conjecture, BSD, or general Collatz.
