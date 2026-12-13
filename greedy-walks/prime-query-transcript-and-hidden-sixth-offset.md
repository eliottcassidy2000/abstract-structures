# Greedy transcripts preserve the tested bits, not the feed

**Object.** The least-unused, opposite-parity composite-sum rule of A203069. The permutation records the accepted candidate and, through its order, all smaller rejected candidates.

**Equivalence.** The used-number state reconstructs the sequence of queries and answers. The query transcript in turn fixes the permutation. Feed bits never queried are a genuine freedom in the abstract feed model.

**Counterexample.** An isolated synchronized blocker at p causes the permutation to skip the query p+6 whether that bit is set or not. Exact width certifies the actual first missed prime, 53. The [proof and cluster count](https://github.com/eliottcassidy2000/math/blob/847a7d68f4891368e42f3d7f8a8a7eea814aca96/05-knowledge/results/ramanujan_a203069_prime_query_blind_spot_20261213.md) give the finite-pair/triple visibility correction with no assumed prime-tuple infinitude.
