# Every finite-seed Rule 150 column is a bank of constant or period-doubling lanes

Fix any finite binary seed and any site. Write a(t) for its Rule 90 trace and c(t) for its Rule 150 trace. Take P=2^k greater than twice the furthest seed distance from the site (P≥2). Let E⊂{1,…,P/2} be the [Rule 90 terminal offsets for this seed and site](https://github.com/eliottcassidy2000/abstract-structures/blob/ec2b34bf010fa7ea5036200ddc856a3bbcc52389/abstract-concepts/rule90-fixed-column-stern-terminal-shell.md#every-finite-seed-a-classification-of-eventually-periodic-columns). Define two P-bit masks, for 0≤b<P:

    A_b = XOR over s⊆b of a(s),
    B_b = XOR over d in E of 1[(P−d)⊆b],

where subset means binary submask. Then for every q≥0,

    c(Pq+b) = A_b XOR (B_b · (v₂(q+1) mod 2)).

Thus all nonconstant lanes share the same period-doubling clock, possibly complemented. The exact density of ones is

    [(2/3) wt(A) + (1/3) wt(A XOR B)]/P.

This complements the [Rule 60/150 moving-edge comparison](https://github.com/eliottcassidy2000/math/blob/d4b795239d63bba5d2d1aae6cd550449d5ae1167/research/cauchy-rule60-rule150-exact-moving-edge-conjugacy.md); it describes fixed columns, not inward edge depth.

## Why a single extra clock suffices

Writing L for the Rule 90 linear update, Rule 150 updates by I+L. Hence c(t)=Σ_(s≤t) binom(t,s)a(s) over F₂. Lucas's criterion keeps exactly s⊆t. For s<P these terms give A_b. For s≥P the Rule 90 shell formula says precisely that s=2^n−d for d∈E and n≥k+1. Such an s has low k bits P−d and high part 2^(n−k)−1, a string of n−k ones. The latter is a submask of q precisely when n−k≤v₂(q+1), so the full XOR of the high part contributes its parity times B_b. This proves the formula at all q, without taking a density limit. The clock equals 1 with density Σ_(j odd≥1)2^(−j−1)=1/3, proving the count.

The Boolean submask transform is invertible: on the inclusion-ordered Boolean cube its matrix is triangular with diagonal one. Therefore B vanishes iff E is empty, which by the Rule 90 reflection theorem is exactly reflection symmetry of the seed about the site. If B≠0, one lane is an aperiodic period-doubling trace or its complement, so c cannot be eventually periodic. Indeed, for any proposed period m>0, taking q=2^j−1 with j>v₂(m) makes v₂(q+1)=j while v₂(q+m+1)=v₂(m); arbitrarily large j of the opposite parity refute the period. If B=0, the original Rule 90 trace is just a possible initial 1, and c is constant equal to the initial bit at that site. Thus Rule 90 and Rule 150 have exactly the same exceptional lattice sites, but one generically has density zero while the other has positive rational (and nonunit) density.

For a singleton at distance 1, the formula reduces to c(t)=v₂(t+1) mod 2. The argument uses only the public finite additive seed and does not transfer to nonadditive rules or actual prime differences.

## Exact discrepancy, even for joint spatial patterns

Choose a finite panel of sites and take P large enough for all of them. For each residue b, the panel at time Pq+b is one of two fixed vectors, selected by the same bit g(q)=v₂(q+1) mod 2. For any specified event on that finite panel (an exact pattern, a threshold count, or any Boolean test), let C₀ and C₁ be its counts among the P residues under the two choices g=0 and g=1. Its density is (2C₀+C₁)/(3P), and its number of hits before Pq differs from this density times Pq by exactly

    (C₁−C₀) Δ(q)/3,
    Δ(q) = −Σ_(j≥0) (−1)^j bit_j(q).

Indeed if G(q)=Σ_(0≤r<q)g(r), then G(2q)=q−G(q) and G(2q+1)=q−G(q). For Δ=3G−q these become Δ(2q)=−Δ(q) and Δ(2q+1)=−Δ(q)−1, proving the digit formula. At an arbitrary endpoint the incomplete P-block adds only O(P) to the discrepancy.

Consequently bounded discrepancy is equivalent to C₀=C₁, even when individual lanes are aperiodic. Otherwise discrepancy is logarithmically unbounded and, for q chosen uniformly from {0,…,2^n−1}, its exact law is (C₁−C₀)/3 times a Binomial(n,1/2) shifted by −ceil(n/2), because the signed even-position bits can be complemented. Its largest and smallest digit sums are floor(n/2) and −ceil(n/2). In particular random endpoints have Gaussian fluctuations of order sqrt(log q), despite much larger extremal discrepancies.

A simple balanced but aperiodic example is seed {0,1,2,3} observed at site 5: at P=16, wt(A)=wt(A XOR B)=8 while four lanes have B_b=1. Its density is exactly 1/2 with uniformly bounded discrepancy. Thus even exact cancellation of counting discrepancy does not imply periodicity of the trace.
