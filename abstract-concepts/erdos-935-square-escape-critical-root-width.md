# The large-square escape law at square-root block width

The [factorial skeleton and rare-square law](https://github.com/eliottcassidy2000/math/blob/54ff30efd6b7f1b541a217eb5084636ef10eea6e/research/erdos935-growing-width-factorial-skeleton-rare-square-escape.md) treats the joint law below the quarter-power CRT threshold. There is a different, explicit law at the far end: take k/√N→c>0 and n uniform in [N,2N). An escape is a prime p>k with p² dividing one of n,…,n+k−1. Set
```
F_c(t)=Σ_(u≥1) [√(2/u)−max(tc,1/√u)]_+,  t≥1.
```
This sum is finite. Then log k times the escape probability tends to c F_c(1). For 0<c<√2 this is positive. Conditional on escape there is asymptotically a unique prime and unique site, and the joint tail for p/k>t and site j/k∈[a,b) tends to (b−a) F_c(t)/F_c(1). No escaping cube is possible at this scale for sufficiently large N. This is a typical-start statement, not the pointwise #935 or #367 bound, and leaves the intermediate-width transition open.

## First moments

Put X=√N. Every escaping multiple is u p² with u bounded in terms of c and p asymptotic in size to X up to fixed positive multiples. Its interval of available starts has length k, unless within distance k of one of the endpoints N or 2N. For each u there are only O_c(1) candidate integers p in those boundary strips, since consecutive squares there differ by order X. Prescribing j/k∈[a,b) gives (b−a)k+O(1) starts per interior multiple. The prime number theorem gives (X/log X)[√(2/u)−max(tc,1/√u)]_+ + o(X/log X) primes in the scaled band. Summing and dividing by N yields the stated first moments. A common p cannot divide two sites, and no p³ occurs.

## Pair intersections with the multiplier retained

Overlapping start intervals imply |u p²−v q²|<k and hence p=⌊αq⌋+j for α=√(v/u) and a bounded integer j (all constants may depend on c). For u=v, distinct p and q give distance >k directly. For u≠v and rational α=a/b in lowest terms, bp−aq is a bounded integer. The zero line gives at most O(1) prime pairs since p and q are distinct, and every nonzero line is a pair of nonproportional linear forms in one integer parameter. The ordinary two-dimensional Selberg upper sieve bounds each by O_c(X/log² X), discarding the finitely many exceptional sieve primes where the determinant or leading coefficients vanish.

For irrational α it is a fixed quadratic irrational. To count q in a fixed residue mod d and ⌊αq⌋+j in another fixed residue mod d, write q=r+dm. The second condition asks that a translate of the sequence αm modulo 1 land in an interval of length 1/d. Since ||hα||≫_c 1/h, the geometric-series bound and Erdős–Turán with cutoff of order √(X/d) give, for squarefree d in the small sieve range,
```
count = X/d² + O_c(√(X/d)+1)
```
when q ranges up to X, and the same with length in the main term for a fixed interval of length O_c(X). For an upper bound we can simply use q up to a fixed constant times X. There are exactly ν(d)=∏_(p|d)(2p−1) pairs of residues where d divides q(⌊αq⌋+j). Thus the sieve density is ν(d)/d², with ν(p)/p²=2/p−1/p² and error O_c(2^ω(d)√(Xd)) for d≤X^(1/20). The [Selberg upper-bound sieve](https://terrytao.wordpress.com/2015/01/21/254a-notes-4-some-sieve-theory/#the-selberg-sieve) with square-root level chosen so all least common multiples are ≤X^(1/20) gives O_c(X/log² X); its sum of 3^ω(d)-weighted errors is power-saving in X. Both prime values are ≫_c X, so no small-prime exceptional values enter. This also handles exact ties of the two multiples if any.

There are only finitely many multiplier pairs and offsets. Each overlapping prime pair costs at most k starting sites, so the total normalized intersection count is O_c(1/log² N). Bonferroni and the same bound with prescribed marked intervals prove the law and the conditional uniqueness.

For c=1 only the u=1 band has positive length, so log k times the escape probability tends to √2−1, and the conditional prime has the uniform law on [1,√2] after scaling by k (not the Pareto law from subcritical widths). The finite band mixture is the effect of the lost multiplier degrees of freedom.
