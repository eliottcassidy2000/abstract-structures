# Exact two-gap and two-ending fault prices by a superset-max transform

[Littlewood's sharp one-error cutoffs](https://github.com/eliottcassidy2000/math/blob/d00869b198e95da13a25677e4ed9ca66fe38d2c5/research/littlewood-gilbreath-million-gap-sharp-single-raw-error-cutoffs.md) use the signed upper-zeta sum; [the two-error finite bound](https://github.com/eliottcassidy2000/math/blob/85b7d7cc2eee73a6a7d45ae9bd6e61889c498c44/research/gilbreath-million-diagonal-raw-parity-affine-and-two-error-robustness.md) prunes candidate fault pairs. Here is an exact subquadratic scan per endpoint, with no probabilistic or input sparsity assumption. It is an algorithmic bound, not a million-gap replay or a new reset theorem.

Choose k so all driver addresses fit a k-bit cube. Pad unobserved positions by signed weight zero. For each tested row r put W=2e_r−1, where e_r is its clean parity. In the half-gap source put that weight at address r; for the prime-ending source put it at r+1. Indeed for an ending flip at i the two adjacent half-gap effects combine by Pascal's identity, binom(r,i−1)+binom(r,i)≡binom(r+1,i) mod 2, including endpoints under out-of-range-zero convention. Use k large enough to retain r+1 when needed. Select any set A of allowed fault addresses.

Write Z(u)=Σ_(v⊇u)W(v). An error at u loses Z(u) driver ones; distinct errors u,v lose
```
Z(u)+Z(v)−2 Z(u∪v).
```
Fix t=u∪v. On the subcube within t, take a **max** superset transform of Z(v) over v∈A and v⊆t, calling it M_t(s). Its cost is O(|t|2^|t|) using the ordinary upper-zeta loop with max in place of addition. For every allowed proper u⊊t, maximize with the single candidate Z(u)+M_t(t∖u)−2Z(t). The completion necessarily contains a missing bit of u, so cannot equal u. Every distinct unordered pair has at least one proper member, so nothing is missed. Save a maximizing v along the max-transform if a witness is wanted. Include the zero- and one-error cases separately.

Summing over t costs O(k3^k)=O((log N)N^log₂3) arithmetic/compare operations for N=2^k, with O(N) working space; the maxima are reusable within each fixed t. Direct pair enumeration is Θ(N²) in a complete bank. The common upper-zeta preprocessing is O(k2^k). Signed weights allow earlier zeros to refund the ones spent; a mask-cardinality bound need not be sharp. This is for two faults in the same source; mixing gap reports and prime-ending reports would require overlaps between two differently shifted masks. A complete real-prime run would still need a fast endpoint implementation and would condition on the assumed cap/reset just as before.

Checked against direct pair enumeration on 144 signed or punctured banks of up to 256 addresses. Pseudocode:
```
Z = superset_sum(W)
best = max(0, maximum of Z on A)
for t in subsets(full):
    F[v] = Z[v] if v in A else −infinity, for v subset t
    M = superset_max(F on subsets(t))
    for u proper subset t and in A:
        best = max(best, Z[u] + M[t XOR u] − 2*Z[t])
return clean_ones − best
```

Three archive lenses: the [integral CRT square](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/prime_hexagon_integral_square_20261208/README.md) is a different problem where the true overlap likewise cannot be replaced by a product; the [graded MRB audit](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/session31_mirror_mrb_20261022/bridge-audit/CATEGORICAL_AUDIT.md) motivates retaining the sign grading rather than the mass of each mask; the [marked pentagon grammar](https://github.com/eliottcassidy2000/math/blob/2c809abddb4c9b67be3d4dfb35e523f560596c74/05-knowledge/results/session285_five_web_20261112/holonomy/PROOF.md) motivates organizing repeated pair operations by their common named support rather than identifying independently chosen endpoint completions. Here each cross-reference supplies an analogy, not a prerequisite theorem.
