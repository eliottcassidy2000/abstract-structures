# Density and residue aliasing in sampled interval verifier gaps

Let E=<q,q+1,…,q+D> with 1≤D<q. Write a=ceil((q−1)/D) and c=qa for its conductor. The [exact Apéry census](https://github.com/eliottcassidy2000/math/blob/7feb006c926ef9dd54440cd0a1ce6c14e53f54c6/research/shared-anti-hadamard-verifier-transient-apery-census.md) gives a shrinking gap suffix in row j: a level jq+r with 0≤r<q is a gap iff r>Dj. The [cadence floor sums](https://github.com/eliottcassidy2000/math/blob/be47cf4a1e2fe32579f4381d34fc0741096ffda6/research/hardy-multicover-sampled-gaps-euclidean-floor-sums.md) count them exactly. Here is a scale limit specifying when the sampled shape is independent of phase, and where that fails.

For integer cadence m≥1 and residue b mod m, let G_(m,b)(θ) count gaps k<θc in the class b mod m, for 0≤θ≤1. Uniformly in phase and prefix,
```
(m/c) G_(m,b)(θ) = θ−θ²/2 + O(1/a + m/q).
```
Indeed a full row j contributes q−1−Dj gaps, which is q(1−j/a)+O(D+1) uniformly. Sum complete rows as a Riemann sum; any partial row costs O(q), and a(D+1)=O(q). Inside one (possibly truncated) row the gaps form a single integer interval, so restricting to b mod m changes its count from interval length divided by m by at most one. There are at most a rows. This proves the formula with absolute constants. When D=o(q) and m=o(q), the sampled fraction by the end tends to 1/2; a uniformly chosen sampled gap has limiting normalized level CDF 2θ−θ². This includes the fixed verifier's parity sampling and says more than agreement of total gap counts.

**Visible alias at macroscopic strides.** When m divides q, put R=q/m and choose 0≤b<m. There is a sharper phase-resolved law:
```
(m/c) G_(m,b)(θ)
 = (1/R) Σ_(j=0)^(R−1) min(θ,(b+jm)/q) + O(1/a).
```
For each retained residue r=b+jm in a row there are ceil(r/D) eligible rows, truncated by the prefix. The difference from a min(θ,r/q) is bounded by an absolute constant, since ceil(r/D) differs from ar/q by O(1) uniformly and prefix counting differs by at most one row. Sum the R bounds. In particular m=q means a single residue: the phase b/q→β has prefix limit min(θ,β), not the universal parabola. At b=0 it sees no gaps at all; at b=q−1 it sees essentially every sampled level. Rate and terminal sampling phase are different data.

This is the distribution of nonzero-defect levels only. It is not a law for their amplitudes, actual prime gaps, or fixed Rule 30 offsets.
