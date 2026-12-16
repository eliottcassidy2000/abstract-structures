# Explicit five-chart rank-15 banks

Numerical correction to the final sentence of the [sharp ambient-cost note](https://github.com/eliottcassidy2000/abstract-structures/blob/111efacbfa325e7d5bfefe644efccabe616f55c0/concepts/guarded-computation/frobenius-odd-rank-arity-sharp-ambient-cost.md): the optimum pair has costs **3 and 4**, not 5 and 6. The gap and sharp ambient bound are unchanged.

- Bank A: two axes with full support, one axis per 2-subset (10), and three unused axes. A chart has rank 2+4=6, a pair meet has rank 2+1=3, a triple meet has rank 2. Majority takes the two full axes and pays 4.
- Bank B: one axis per 4-subset (5) and two axes per singleton (10). A chart has rank 4+2=6, a pair meet has rank 3, and a triple meet has rank 2. Majority takes all five axes of weight 4 and pays 3.

Both are honest five-cycles by coefficient Frobenius, rotating the labeled supports and holding multiplicity labels fixed. Every subset join rank through arity three agrees by inclusion-exclusion. The four-way meets are ranks 2 and 1 respectively. The Vandermonde realization and pivot argument in the parent notes verify these prices for all competing subspaces, not only coordinate choices.
