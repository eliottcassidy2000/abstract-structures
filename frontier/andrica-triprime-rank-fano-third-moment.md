# A Fano-free third-moment improvement for the rough triprime rank fence

Consider v distinct squarefree triprimes in (P,(sqrt(P)+1)^2), with v distinct prime labels, and invertible incidence matrix B (rows prime labels, columns product marks). Assume a label occurs at most three times among these chosen products and all labels exceed y=P^(1/4) sqrt(log P). The incidence matrix is 3-regular on both sides since it is square and each column has three entries. For large P its invertibility is impossible if v≤(0.3701185−epsilon) log P for any fixed epsilon>0. This modest improvement over the previous scalar-moment threshold comes from a genuine forbidden arithmetic configuration.

## Why the scalar extremizer is unavailable

Two triples cannot share two labels, because their product difference would exceed the interval width. Also there is no Pasch configuration: writing its four triples as abc, fdc, ade, fbe, the quotient of products across shores is (c/e)^2. If the window width is H, this forces |log(c/e)|≤log(1+H/P). But c,e≤(P+H)/y², and distinct odd labels have logarithmic distance at least 2y²/(P+H), which is larger for large P.

A K7 in the intersection graph of triples would give a Fano plane: every triple meets its six neighbors at its three labels, twice per label. Thus the seven triples use precisely seven labels of degree three, and linearity covers all 21 label pairs. The four lines not through any chosen point form a Pasch. Hence the intersection graph is K7-free, including after deleting rows or columns. The scalar spectral extremizer 6/7 at 2 and 1/7 at 9 is precisely the spectrum of the Gram matrix of a Fano block.

## Gram trace and determinant

Take any nonzero cofactor M, with n=v−1 rows and columns, and G=M^T M. Its diagonal is at most 3 and equals 3 except at O(1) entries. Its off-diagonal part A is a zero-one adjacency of maximum degree six and has 6n−O(1) ordered incidences (all but O(1) rows of M have three labels). Thus tr G=3n−O(1), tr G²=15n−O(1), and all eigenvalues lie in (0,9]. At each vertex of degree six, the neighbor graph misses at least one edge since K7 is absent. At degree at most five there are at most 20 ordered neighbor pairs. Therefore tr A³≤28n, and tr G³≤27n+54n+28n=109n. The resulting reserve is
```
tr [(G−2I)^2 (9I−G)] ≥ 2n−O(1).
```

Let q be the quadratic Hermite interpolant to log at 2 (value and slope) and 9 (value). The log integral representation, or its third divided difference, gives
```
q(x)−log x ≥ C (x−2)^2(9−x)   for 0<x≤9
C = integral_0^infty dt/((t+2)^2(t+9)^2)
  = (1/2+1/9)/49 − 2 log(9/2)/343.
```
Indeed the exact integral remainder uses (t+x) in place of one (t+9). The first two trace moments give tr q(G) = n[(6/7)log 2+(1/7)log 9]+O(1), as those match the two-point law. Taking half of tr log G now bounds each cofactor by a constant times exp(n[(3/7)log 2+(1/14)log 9−C]).

Since det B is a nonzero integer, this also bounds each inverse entry. Applying B^(-T) to the vector of product log errors, each between 0 and log(1+H/P), puts all label logs within O(v exp(n[(3/7)log 2+(1/14)log 9−C])/sqrt(P)) of (log P)/3. With the stated threshold this forces all labels into a real interval of length o(1) around the cube root; distinct labels are impossible. The threshold constant is the reciprocal of six times the cofactor exponent.

This does not force a square full-rank, degree-three core from complete coverage, so it does not prove Andrica. It refines the [Hermite two-moment bound](https://github.com/eliottcassidy2000/math/commit/fdbeea115158b8a75dfcb76b4ccd7a4dd98027a1) by bringing in the actual rough-factor circuit exclusion. The archive parallels are the Fano binary overlap in the conditional Moore program, the tetrahedral span stalls (local rank can conceal a global missing direction), and the [affine-prefix finite period classification](./affine-prefix-period-histogram.md), where the formal state space overcounts what the actual transition permits.
