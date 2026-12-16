# Sharp ambient cost of the odd-degree Catalan rank trade

An optimization of the [odd Frobenius rank-arity witness](https://github.com/eliottcassidy2000/abstract-structures/blob/fbf184aba0e9ee5f484363e765c58f776cb373a0/concepts/guarded-computation/frobenius-rank-arity-catalan-obstruction.md). For odd m=2k+1≥5 and ambient rank N, among coordinate-split orbits with equal ranks of all labeled meets and sums of arity at most m−2 the largest possible repair-cost gap is
```
floor(N / D_m) · Catalan_(k−1),     D_m = (m/2) binom(2k,k).
```
For example the first five-chart gap needs only **15** dimensions, not 40.

Indeed, cyclic symmetry makes the differences in the m meet ranks of arity m−1 equal to a common integer v. Write u for the full-meet rank difference. Boolean Möbius inversion gives the exact atom difference
```
Δx_S = (−1)^(m−|S|) [u−(m−|S|)v].
```
The full parity term u is cost-neutral by odd complement symmetry. The term with coefficient v is the cyclic sum of the omitted-label trades in the first note, so the absolute cost gap is |v|·Catalan_(k−1). The same intersection data determines all sum data up to that arity. Because the signed atom difference has total zero, either side needs at least half its total variation in ambient rank. If v≠0 this gives
```
N ≥ |v|/2 · sum_w binom(m,w) |u/v−w| ≥ |v| · D_m.
```
The weighted median interval for w is [k,k+1], and the final identity follows by summing the binomial first moments below and above k: sum_w binom(2k+1,w)|k−w|=(2k+1) binom(2k,k). Thus an integral u=kv gives equality, and taking the positive and negative parts as the two banks constructs the extremizers. Both have full chart period m for m≥5: one bank retains the singleton support, and the other a consecutive pair (m≥7) or consecutive triple (m=5). The Vandermonde cycle construction realizes both on true same-prime Frobenius coordinates, with common unused axes allowed. At m=5 the two rank-15 banks have repair costs 5 and 6.
