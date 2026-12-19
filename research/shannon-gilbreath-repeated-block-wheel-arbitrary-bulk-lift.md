# The alternating repeated-block wheel has a bounded lift of every bulk tape

Extend [Hardy's p=L+3 depth-two sign gate](https://github.com/eliottcassidy2000/math/blob/965695ce480d3220a94063133e3c42d3fd15e026/research/hardy-gilbreath-repeated-block-wheel-second-depth-sign-gate.md) and the [exact dyadic repeated-gap transport](https://github.com/eliottcassidy2000/abstract-structures/blob/572987bba2c90792d85dc4d04e2a5b2444d3115d/concepts/local-update-global-read/gilbreath-repeated-gap-blocks-dyadic-rigidity.md). The result is a converse for finite admissible offset tapes, not a consecutive-prime construction.

Let p=L+3≥11 be prime. For any nonnegative integer target tape z of length m, put Z=max z (or 0 if empty). There is a positive gap tape g of length m+2 such that:
* its entries alternate strictly between a low and a high band, and alternate between h and −h modulo p for any chosen 1≤h<p;
* the p-wheel through the L-fold replication of g follows the legal ratio word F,B,F,B,…, with F=−2 and B=−1/2;
* D²g=p z, where D is adjacent absolute difference, and all g_i are less than p(4Z+2), independent of m.

**Proof.** Solve u_(j+2)−u_j=±z_j on the even and odd rails independently, starting each at zero. Choose the sign toward zero each time; then |u_j|≤Z throughout. Set
```
g_j = h+p(u_j+Z)          (j even),
g_j = p−h+p(u_j+3Z+1)     (j odd).
```
The high band lies strictly above the low band regardless of the chosen signs. At a local extremum the second absolute difference equals |g_(j+2)−g_j|, so the target is exactly pz. The height bound is immediate. For the wheel start at residue h. The first block uses increment h, hence legal F and endpoint −2h. The next uses increment −h, which is half its entry residue, hence legal B and returns to h. Repeat. The known ratio rule therefore keeps every label nonzero inside every block.

**Make it admissible at every prime.** Let D₀ be the product of primes at most (m+2)L+1 other than p, and multiply every g_j by D₀. At each small prime other than p, the full offset set is constant; at p use the same alternating walk with initial label multiplied by D₀; and larger primes cannot be covered by the number of labels. Thus the full replicated offset tuple is prime-wheel admissible. Its height is <D₀p(4Z+2), the normalized coarse second row is still exactly z, and if L is dyadic the fine row after 2L rounds is the repeated version of pD₀ z. All later fine rows at multiples of L then reproduce the corresponding further coarse rows. A nonzero target imposes the matching elementary scale lower bound max g−min g≥pD₀ Z.

The two rails play the role of a marked [guarded Ferrers page](https://github.com/eliottcassidy2000/abstract-structures/blob/eab5138aa354e6123d9ed9b2f0f23684490f532d/research/shannon-powered-ferrers-threshold-and-phase-budget.md): the quotient's legal alternating pattern is fixed, while both signed tail differences are retained. The [middle-seam correction under interleaved decimation](https://github.com/eliottcassidy2000/math/blob/c5b1213ecfceb688c5e02d25323c5d6664ec5e19/research/nemenyi-gilbreath-interleaved-decimation-exact-defect.md) explains why the strict extremum mark matters. The [actual prime-2 splice obstruction](https://github.com/eliottcassidy2000/math/blob/5c8947d9d6538cd7cdbb3084c526d8e7ecc118d7/research/shannon-gilbreath-one-broken-adjacency-unbounded-apex.md) asks for a different relation across a globally anchored seam. The constructed offset tuple need not occur in actual primes.
