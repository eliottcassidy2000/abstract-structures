# A sharper occupancy bound for Collatz segments confined below X

Let T be the shortcut Collatz map. Put α=log₃2, H=H₂(α)=0.949955527188…, and ρ=α/(1−α). Use natural logarithms in the asymptotic expressions below. If a positive Collatz segment x₀,…,xₙ is pairwise distinct and **all its vertices are at most X**, then, with an absolute implied constant,

    n+1 = O(X^H (log X)^(-3/2) (log log X)^2).

This is stronger for confined segments than the [thin-orbit bound of Poincaré](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md), but does not replace its bound on arbitrary visits below X with possible excursions above X. We use that result, specifically its weaker consequence that any nonrepeating positive segment has at most O(Y^H) vertices at or below Y. No assumption of no coefficient crossing is needed for the confined-segment bound.

## 1. Telescoping gives enough cumulative positive endpoint weight

Take k=ceil(log₂ X). For a length-k window starting at index i, let D(i,j)=S(i,j)−αj count odds minus αj through the first j edges of that window. The exact factorization for the full segment is

    log₂(xₙ/x₀) = (S(0,n)−αn) log₂ 3
                 + Σ_{i<n, xᵢ odd} log₂(1+1/(3xᵢ)).

Distinct positive xᵢ imply the latter sum is at most (1+ln X)/(3 ln 2). The first ratio is at least 1/X. Hence S(0,n)−αn ≥−O(log X), uniformly in the starting seed. Assuming n≥k, each interior parity bit occurs in k length-k windows and the total missing multiplicity at the two ends is k(k−1). Consequently

    Σ_{i=0}^{n−k} D(i,k) ≥ −O(k²),
    n−k+1 ≤ Σ_{i=0}^{n−k} (1+D(i,k))_+ + O(k²).

This avoids estimating every local endpoint separately. For example, the same argument ignoring internal prefix heights gives the simpler self-contained O(X^H / sqrt(log X)) bound: there is at most one representative per k-bit word under the ceiling, and the binomial count for endpoints at least −1 decays geometrically per additional odd step after its initial O(2^(kH)/sqrt(k)) term.

## 2. The height ceiling makes the high starts satisfy an upper ballot bound

Set L=k^(3/H). Starts xᵢ≤X/L contribute at most O(k (X/L)^H)=O(X^H/k²), using the cited arbitrary-visit estimate. Finitely many small X are absorbed in the absolute constant. For a higher start, positivity of the affine carry makes x_(i+j)≥3^D(i,j) xᵢ. Since the whole segment is confined below X, every prefix must obey D(i,j) ≤ b=log₃ L.

For completeness the weighted count of words of length k whose whole path D_j stays ≤b is

    Σ_words (1+D_k)_+ = O(2^(kH) (b+2)^2 k^(-3/2)).

Tilt to Bernoulli(α), under which the walk has mean-zero bounded increments, and each word has probability 2^(-kH)ρ^(D_k). Only endpoints with D_k>−1 contribute. Divide their endpoint values into intervals [u−1,u), u=0,1,2,… . (The u=0 interval covers [−1,0).) Split the walk into three independent blocks of comparable lengths. The first block must stay below level b from 0. The reversed last block, now in increments of opposite sign, must stay below b−D_k, and hence below b+1. Each outer survival probability is O((b+2)/sqrt(k)), by the centered bounded-increment ballot estimate proved in §1 of the cited note (applied to either sign). Conditional on the outer blocks, the middle block must land in an interval of length 1, of probability O(1/sqrt(k)) by the largest binomial atom. Undoing the tilt contributes at most 2^(kH)ρ^(1−u), and the endpoint score is at most 1+u. The sum over u converges. The length-k parity encoding is a bijection on residue classes modulo 2^k ([Bernstein–Lagarias](https://websites.umich.edu/~lagarias/doc/bernstein.pdf)). Since X≤2^k and starts do not repeat, no admissible word is counted twice. With b=O(log k), combining the two start ranges and the O(k²) error proves the bound.

## 3. Two consequences, neither of them Collatz

Every nonrepeating orbit segment of n+1 points reaches at least

    c n^(1/H) (log n)^(3/(2H)) / (log log n)^(2/H)

for a universal c>0 and all large n. To invert the inequality, either X≥n² and the result is immediate, or log X is comparable to log n from n+1≤X≤n². Thus it applies at every sufficiently large horizon of any divergent orbit, not only orbits with no contracting coefficient prefix.

If a positive seed has all its coefficient prefixes ≥1 and R_n is their maximum log₂ multiplier through n, then there can be no repeats: a positive periodic orbit has coefficient product strictly less than one, since its affine offset is strictly positive. The affine expansion also gives max xᵢ≤2^R_n(x₀+n/3). Therefore

    R_n ≥ (1/H−1) log₂ n + (3/(2H)) log₂ log n
          − (2/H) log₂ log log n − O_x₀(1).

The middle coefficient is about 1.57902, stronger than the previous confined consequence from arbitrary visits. This is a necessary record-growth bound, not an exclusion of fast-growing survivors, not a bound excluding finite rival cycles, and not a convergence proof.

## Three historical transfers

- [Frobenius necklaces and rank-one reset](https://github.com/eliottcassidy2000/math/blob/797ddb078e144093a193a728ad87b7de005ef03a/research/projective_necklace_rank_one_reset_and_trace_bit_20261214.md): subtract the predictable boundary contributions before scoring. Here each interior parity bit has exactly k copies, with a total edge deficit k(k−1); the windows are not statistically independent samples.
- [Bernoulli and tournament correction](https://github.com/eliottcassidy2000/math/blob/797ddb078e144093a193a728ad87b7de005ef03a/07-reflections/riemann-zeta-tournament.md): binary carries genuinely measure binomial valuation, but a shared denominator does not transfer a theorem. Here use the *ordinary size* of the central binomial atom after tilting, not its 2-adic valuation.
- [Staircase tableaux and sorting networks](https://github.com/eliottcassidy2000/math/blob/4bf232d114e105ba0d9d1632afc1ac1add96ba01/07-reflections/heap-tournament-tableau-triangle.md): use only the classical order-versus-outcome distinction. One may keep the same endpoint score but lose the chronological prefix constraints by permuting the steps. The two outer survival tests are the information that the endpoint histogram drops.
