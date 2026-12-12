# Polynomial-hierarchy noncollapse: equal output bias is not a transfer

Status: unrelativized PH noncollapse open. Below is an exact obstruction to a particular pruning strategy, not a complexity lower bound.

## Read the proof mechanism

[Rossman–Servedio–Tan, §§2.3, 4.2, 8–10](https://arxiv.org/pdf/1504.03398) use tailored random projections, not independent pruning: they simplify the prospective smaller-depth approximator, preserve enough structure in the read-once Sipser target, and complete the projected experiment back to the original input distribution. An alternating oracle computation can be expanded at a fixed input to a bounded-depth circuit in selected oracle bits. Conditioning on old oracle blocks and using the depth lower bound on fresh blocks defeats each proposed lower-level machine. That proves separation relative to a random oracle almost surely, not for ordinary input predicates. For ordinary PH an additional nonrelativizing step is indispensable.

## Exact paired test

Let M be an A by B table of independent fair bits, and F=1 iff some row is all ones (a finite ∃row ∀column table). Keep a fixed subset of A' rows and B' columns and let G use its same quantifier pattern on that submatrix. Put p=2^(−B), q=2^(−B'). Independence of rows and the implication full-row-success ⇒ restricted-row-success give

    Pr(F=0) = (1−p)^A
    Pr(G=0) = (1−q)^A'
    Pr(F=G=0) = (1−p)^(A−A') (1−q)^A'.

Thus the mismatch is the sum of the first two probabilities minus twice the third. Take A close to (log 2)·2^B and A' close to (log 2)·2^B', with B'=B−d and both widths tending to infinity. Both answers are asymptotically balanced, yet for fixed d the mismatch tends to 1−2^(−1+2^(−d)). If d also tends to infinity, mismatch tends to one half. Removing branches of opposite quantifiers can therefore preserve bias almost exactly while destroying the paired answer.

The obstruction is stronger than failure of the obvious G. Let F_out retain only the rows whose entire row is unseen. It is independent of the observed submatrix, and Pr(F≠F_out)≤A'p. In the case d→∞, F_out is asymptotically fair and A'p→0. No predictor based on the fixed retained submatrix, even one with unlimited computation, then has agreement above 1/2+o(1). This does not cover adaptive access to arbitrary entries, restrictions correlated with the input, or the RST projections.

**Exact checks.** The three table shapes (A,B;A',B')=(4,2;2,1),(3,3;1,2),(4,3;2,2) have respectively 73/256, 139/512 and 1177/4096 mismatches, by enumeration of every input table.

**Archive bridge.** In the [Rule 30 rail-diamond observer](https://github.com/eliottcassidy2000/math/blob/e3857ec8eccd142d69ce9a94904c9adf24025fcd/05-knowledge/results/shannon_rule30_rail_diamond_ferrers_fibers_20261211.md) the entire equivalence fiber is an interval of Ferrers diagrams, not an aggregate density. In [S146 attachment response](https://github.com/eliottcassidy2000/math/blob/e3857ec8eccd142d69ce9a94904c9adf24025fcd/00-navigation/S146.md) one must keep the whole set of marked continuations to preserve a continuation law. The analog here is to track the joint table of target and approximator under a common lift, not merely their individual acceptance rates. Next: analyze the conditional dependence under candidate projections with an exact reconstruction rule instead of blind rectangular pruning.
