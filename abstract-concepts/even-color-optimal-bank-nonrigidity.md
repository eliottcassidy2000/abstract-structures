# Even color registers have a family of optimal banks, not a rigid block

The [odd-color rigidity theorem](https://github.com/eliottcassidy2000/math/blob/c38a258a31dcd0e19b212d7064186b6e5f932eea/research/petersen-optimal-closed-bank-rigidity-and-stable-multiplicities.md) forces a unique named multiplicity bank at full multiples. For the [even register](https://github.com/eliottcassidy2000/abstract-structures/blob/7f7fce2f41ba94b85ac4f9e8e9f960db39dd28f0/abstract-concepts/zero-sum-color-parity-and-price-frontier.md) with n even ≥6 and singleton/pair prices 8 and 6, that fails maximally in n−1 dimensions. At distance d=2nk, the number of optimal named multiplicity banks is Θ_n(k^(n−1)). Repetitions are allowed and correctness is required over every additive abelian group.

Write s_i for singleton multiplicities and p_ij for pair multiplicities, and put d_i=s_i+Σ_(j≠i)p_ij. Every optimal bank is of the form
```
s_i = 2k − (n−4)z_i,
p_ij = k + z_i + z_j,
Σ_i z_i=0,
```
where the z_i are either all integers or all half-integers, and the displayed multiplicities must be nonnegative integers. Further constraints may matter near the boundary, but every integral choice with max |z_i| ≤ k/(10n²) works.

## Why the affine family is forced

Both binary lower bounds have strictly positive multipliers at prices 8 and 6. Hence equality requires Σ s_i=d and every support-two test to have weight d (not merely their average). The latter condition is d_i+d_j−2p_ij=d. Since Σ d_i=(n+1)d/2 by the optimal counts, write d_i=(n+1)k+2z_i. Substitution gives the pair formula, and subtracting the incident pair multiplicities gives the singleton formula. Integrality of d_i makes each z_i at worst half-integral; the pair integrality condition makes all their fractional parts equal. Nonnegativity of the singletons and Σz_i=0 give |z_i|=O_n(k), so at most O_n(k^(n−1)) choices are possible.

## Why these are genuinely optimal banks

The uniform even full block uses two copies of each singleton and one of each pair. Its only lightest words are support two with opposite marks, and full support with every pair sum zero. In the latter case three or more marks force one common order-two mark. Indeed at interior support size s≥3, s≤n−1, the count 2s+s(n−s) exceeds 2n; at full support any nonzero pair adds to the 2n singleton hits. Each of these two extremal tests remains exactly at distance 2nk under the displayed perturbations. Every other word originally has at least (2n+1)k hits. The total change in report multiplicity is bounded by n(n−4)max|z|+n(n−1)max|z|<k for the claimed box. Thus every other word still clears the target, uniformly in the group. There are Ω_n(k^(n−1)) lattice points in this box with sum zero, proving the count.

The odd/even distinction is therefore not just which constraints are present. At odd n the two binary test orbits fill out all two-vertex cuts on the enlarged marked complete graph, forcing a single balanced bank. At even n the constant binary test replaces the second orbit; only its total is fixed, leaving n−1 named directions available. This concerns finite report models, not deterministic arithmetic cancellation.
