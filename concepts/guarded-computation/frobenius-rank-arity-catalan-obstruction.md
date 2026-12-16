# Catalan obstruction for Frobenius rank ledgers

For coordinate-split Frobenius orbits of length m≥3, the least arity of an exhaustive subset-intersection rank ledger that always determines the exact same-prime descent cost is **m for even m and m−1 for odd m**. Giving the corresponding sum ranks for free does not lower either cutoff. In even degree m=2k the missing top-order ambiguity has exactly Catalan weight C_(k−1). This extends the [quartic proper-subset obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/09fa1b5d9dd447c6c9eede0beb5fca279cbf71a0/concepts/guarded-computation/frobenius-four-charts-pair-ranks-lose-repair-cost.md) and is a different question from the [sharp pair-ledger ratio](https://github.com/eliottcassidy2000/absolute-shtuka/blob/47750175404dbfd9081c0f869a72c61f18d950ca/notes/equidistant-frobenius-pair-ranks-sharp-price-ambiguity.md).

## Price from membership atoms

For each coordinate axis mark the subset S of charts containing it, and let x_S count axes with this support. Frobenius shifts chart labels and preserves multiplicities. For every set T of chart labels the meet rank is f(T)=sum_(S⊇T) x_S (with f(empty)=N, the ambient dimension). Sum ranks follow from nonempty meet ranks by inclusion-exclusion on the same subset. The exact invariant repair cost is
```
R = (1/m) sum_S x_S min(|S|,m−|S|).
```
For an arbitrary trial subspace its pivot set bounds its overlap with each coordinate chart by support intersection. Thus replacing it by this coordinate subspace cannot increase the total distance. Coordinate majority gives the minimum and is invariant: strict-majority axes are closed under Frobenius. This proves the formula against all subspaces, not just against coordinate repairs.

If two ledgers agree on every proper subset including the empty one, Boolean Möbius inversion says their atom difference is c·(−1)^(m−|S|) for one integer c. The absolute value of c is the difference in the full intersection ranks. When m is odd, taking complements cancels this parity function against the symmetric cost, so proper-subset ranks suffice. When m=2k, the cost difference is
```
(c/(2k)) sum_(w=0)^(2k) (−1)^w binom(2k,w) min(w,2k−w)
  = c (−1)^k Catalan_(k−1).
```
Pair the terms below and above k, then apply the alternating partial-binomial identity to w·binom(2k,w)=2k·binom(2k−1,w−1); the sum is 2(−1)^k·binom(2k−2,k−1). Nonnegativity requires N≥|c|·2^(m−1). Both parity banks of masks, repeated |c| times and padded by common unused axes, attain the bound. Hence the exact maximal cost ambiguity at ambient dimension N in this even coordinate model is floor(N/2^(m−1))·Catalan_(k−1).

## Odd lower witness: delete one chart label, but retain all rotations

For m=2k+1 index axes by a missing label j and a subset S of the other 2k labels. Use all such S of even cardinality on one side and all of odd cardinality on the other. Cycle j and S together. For any measured T of size at most m−2, each missing-label block gives equal counts of parity extensions containing T (or zero on both sides if it contains j). Yet its signed raw cost is
```
sum_(w=0)^(2k) (−1)^w binom(2k,w) min(w,2k+1−w)
  = (−1)^k Catalan_(k−1).
```
Indeed pairing w and 2k−w adds half the alternating sum away from w=k to the previous even computation. There are m missing-label blocks, canceled by the 1/m in R. Thus the cost difference is nonzero, and arity m−1 is necessary. At m=5 the two ambient rank-40 examples cost 13 and 12 while every pair and triple meet/join rank matches.

## Actual finite-field realization

On each rotation cycle of coordinate labels of length d|m, take a degree-d element a of F_(q^m) over F_q. The d conjugates of (1,a,...,a^(d−1)) are a Vandermonde basis. Coefficient Frobenius rotates them, so the mask banks give true Frobenius orbits over any q; no formal permutation of charts is substituted for descent. For m≥3 both required parity constructions have chart period exactly m (a singleton or an adjacent two-label support has full period). Ordinary finite subspaces suffice. No corresponding odd-degree sufficiency result for nonsplit arrangements, or cross-prime statement, is claimed.

Archive draws: [tetrahedral pair refinements](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/tetrahedral_pair_refinement_20261004.md) retain a symmetry-invariant family rather than choosing one diagonal; [Berggren/Calkin–Wilf decoding](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/ternary_berggren_20260925.md) keeps the ordinal code separate from actual orbit vertices; [Pell cyclotomic traces](https://github.com/eliottcassidy2000/math/blob/81d680eb2f4fa5ee2cdfc08d90f962f98ee0607b/05-knowledge/results/prime_index_pell_exact_local_sieve_20261210.md) explicitly retain which signed data an observer loses. Here the lost datum is the full Boolean parity coefficient, whose rank-cost effect is a Catalan number.
