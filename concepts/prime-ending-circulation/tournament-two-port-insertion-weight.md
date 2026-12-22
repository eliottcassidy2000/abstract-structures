# Positive split weights and cyclic ambiguity

**Exact.** [All-order proof and finite checks](https://github.com/eliottcassidy2000/math/blob/475a23e7d9a102482da5d7dd1568a2f27b0c6f84/research/kaczynski-two-port-positive-insertion-debt-and-weighted-cycle.md). This is a transfer of the closed-word conservation mechanism to named complementary Hamilton-path splits, not a statement about the asymptotic distribution of primes.

- Object: tournament with a named two-port split matrix J and vertex endpoint imbalance.
- Operation: free either orientation of a pair, insert it in a complementary path, retain the deletion seam.
- Exact weight: W=J(u,v)+J(v,u)=2H(T−{u,v})+X+Y. X counts mixed forward-gap insertions; Y counts insertions at the unique failed deletion seam. Both are nonnegative, hence W>=2.
- Surviving information: if two candidates share J and endpoint imbalance, every differing arc is part of a positive directed circulation. A forest cannot hide an orientation; the cycle rank bounds sufficient extra binary marks. Even a single cycle cannot hide it unless its edges have equal W.
- Cross-links: [square-sum endpoints](../square-sum-endpoints/README.md) distinguish restriction from deletion; [coherence versus cost](../coherence-vs-cost/README.md) keeps local feasible weights through one common cyclic frame. The broader all-orientation injectivity of J remains a separate test.
