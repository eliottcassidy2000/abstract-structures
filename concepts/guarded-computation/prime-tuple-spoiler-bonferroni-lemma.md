# Interior-prime spoiler moments for consecutive patterns

**Unconditional upper bound, conditional realization.** Let H be a set of k distinct shifts in [0,D], with min H=0 and max H=D, where 1≤D≤X. Let T(H) count translates into primes with base x in [X,2X]. Given a counted translate, let J(x) count additional primes at unmarked offsets strictly between 0 and D. Write C(H) for the count with J=0, i.e. truly consecutive. For every fixed integer r≥1,
$
 F_r:=\sum_{x\ {\rm counted\ by}\ T(H)}\binom{J(x)}r
 \ll_{k,r}\mathfrak S(H)\frac{X}{(\log X)^k}
                   \left(\frac{D}{\log X}\right)^r .
$
Here S(H) denotes the usual prime-tuple singular series. No arithmetic hypothesis is used, and the constants do not depend on the locations of the marked offsets. In particular T−C≤F₁. More generally the alternating sum from F₀=T through F_{r−1} approximates C to within F_r, with the known Bonferroni sign. Individual F_j for j>0 are not evaluated by this argument.

## Proof: retain the marks, sum their collisions

Write ν_p for the number of occupied classes of H. If H is admissible and a new offset u is added, its local singular-series ratio is p/(p−1) if u collides with H modulo p. Otherwise the ratio is (1−1/(p−ν_p))/(1−1/p), between zero and one. Hence globally, with f(m)=m/φ(m) for m>0,
$
  \frac{\mathfrak S(H\cup\{u\})}{\mathfrak S(H)}
     \le \prod_{a\in H} f(|u-a|).
$
The upper product over collision primes is finite because u is distinct from the marks. This also covers the case where the extension is inadmissible, for which the left side vanishes. The needed divisor moment is
$
 \sum_{1\le m\le D}f(m)^k
 \le D\prod_p\left(1+\frac{(p/(p-1))^k-1}{p}\right).
$
Indeed expand f(m)^k as a divisor sum over squarefree integers with nonnegative multiplicative coefficients and count multiples by D/d. The product converges since its factors are 1+O_k(p^−2). For each a there are at most two offsets u per positive difference, so Hölder bounds the single-offset average of the ratio by O_k(D), uniformly in H.

Apply the same extension bound successively, leaving every intermediate set marked, including the added offsets. If an intermediate extension is inadmissible, all its descendants have series zero. Thus the sum of S(H∪U) over r-element unmarked subsets U is at most O_{k,r}(D^r S(H)); the induction counts ordered additions and dividing by r! would only improve the constant.

Each such U contributes the prime tuple H∪U. The [uniform Selberg upper-bound sieve](https://www.ulam.ai/research/erdos852.pdf), Lemma 2, bounds its contribution by O_{k,r}(S(H∪U) X/log^{k+r}X). To see why the additive O(1) in that statement causes no issue: inadmissible sets can only be realized when at least one entry equals a prime ≤k+r, impossible on [X,2X] for X>k+r; admissible sets of size k+r have a uniformly positive singular-series lower bound depending only on k+r, so a constant is absorbed. Apply the sieve with cutoff 2X. Summing proves the bound. Finally, for each J≥0, truncating the alternating binomial sum for 1_{J=0} after order r−1 has error bounded by binom(J,r), including its usual alternating sign.

## What transfers

* In the {1,b} half-gap palette, D=2((n−1)b+1) for n gaps with exactly one 1. The recorded local membership and Pascal apex then apply to actual consecutive blocks as soon as the interior-prime veto is paid. For each fixed n the loss is O_n(b/log X) on the Hardy–Littlewood main-term scale, uniformly over placements and b≤X/(2n). An aggregate form follows by summing with any nonnegative weights, retaining the singular-series weight for each placement. For b=o(log X) this is a vanishing relative loss **on the predicted scale**, not an unconditional assertion that T is of that scale. Any matching tuple asymptotic with the necessary uniformity transfers in that range; for a fixed admissible palette the ordinary prime-tuples conjecture suffices.
* For two endpoint shifts {0,d}, F₁ is the sum of triple counts on the triangle of intermediate offsets. F₂ bounds the overcount by four-point configurations. For d=2 and X>2 there is no spoiler; neither this insertion estimate nor the corresponding Bonferroni bracketing estimates the twin-prime main term or proves the Hardy–Littlewood triangle deficit bound.
* The proof uses constants for **fixed** k and r; it is not a bound for growing Gilbreath depth, does not create a uniform cap-two entrance, and says nothing about the prime-2 leading wall.

## Prior atlas and archive bridges

[Prior atlas: prime-run covering versus realization](https://github.com/eliottcassidy2000/abstract-structures/blob/16033e2d40fde0c4112ceae6dc98f3c8f6200c8d/concepts/guarded-computation/prime-run-covering-versus-realization.md) forces the other offsets composite by CRT for existence. The missing statistic here is how many translations of the *unmodified* tuple the other offsets spoil. The [palette apex and primorial mask](https://github.com/eliottcassidy2000/abstract-structures/blob/8c63db915a93daef7ebcdd363c82d8254089f17e/abstract-concepts/gilbreath-pascal-apex-palette-density.md) concerns local admissibility; this lemma controls one distinct step of transfer.

- [Critical-value incidence tree](https://github.com/eliottcassidy2000/math/blob/b82507b10ea79994446275a9051962aa89de3c96/05-knowledge/results/polynomial_critical_injectivity_incidence_tree_20261019.md): branch supports need one sheet labeling to assemble a global tree. Analogously the spoiler subsets must be counted with their shared original offsets, not by multiplying unconditional tuple averages.
- [Reversible aliquot coordinates](https://github.com/eliottcassidy2000/math/blob/b7285c3d9a5242f0a5a7a356a0d90459ab76050e/05-knowledge/results/session112_counting_interfaces_20261030/arithmetic/ALIQUOT_MODULAR.md): the full valuation is intentionally lost only after the geometric sum stabilizes. Here higher valuations do not affect the singular-series ratio at all; only collision versus noncollision does.
- [Conic–Petersen exact replay](https://github.com/eliottcassidy2000/math/blob/c7fb286937995e5a0fa1f4a5d4aa9efd739d904e/05-knowledge/results/chanpak_moonshine_prime_blocks_20261118/conic_sign_replay.py): polar pairing on a parametrized conic distinguishes coincident inputs from distinct ones but erases the scale of distinct offsets in its quadratic character. Here the local collision observer also erases scale, yet retention of the underlying integer differences makes their joint moment controllable.
