# How much can exceptional separations hide in the parallel twin-pair sieve?

**Unconditional sharp bound for the singular-series mass of exceptional shifts.** Extends the fixed-moment argument in [the almost-all parallel-quadruple reduction](https://github.com/eliottcassidy2000/math/blob/18b975f1572787ac7538ddfabfc41dc9b765d951/research/hardy-littlewood-triangle-deficit-from-almost-all-parallel-quadruples.md). Let S(h) be the prime-tuple singular series of {0,2,h,h+2}, with S(2)=0 bookkeeping. For every nonempty E ⊂ [1,X] of integers, with δ=|E|/X,
    
    Σ_(h∈E) S(h) ≪ |E| [log(2+log(1/δ))]^2.
    
The order in δ is sharp for the model along a sequence of primorial-density sets. The same upper bound times X/log^4 X controls the actual nondegenerate four-prime count summed over E, up to an O(|E|) term. No matching lower bound for primes is claimed.

## Exact local factors and the large-prime moment

Only h=0 mod 6 is admissible. At primes p≥5, divide by the generic local factor (1−4/p)/(1−1/p)^4. The residual factor is 1 off {0,2,−2} mod p. It is 1+2/(p−4) at h=0 and 1+1/(p−4) at h=±2. The generic factors have a convergent positive product. This is an exact distinction: the double collision aligns the marked pair with itself, while an endpoint touch only aligns one mark.

Take r=max(8,log(1/δ)) and y=10r. The product through y is ≪ (log y)^2 by the worst first-order term 2/p and Mertens' product theorem. Let T(h) denote the residual product over p>y. The three translates h,h−2,h+2 are nonzero on the admissible range. By Hölder with exponent 3, it suffices to bound the mean of each individual translated factor
     
    ∏_(p>y dividing |h+a|) (1+2/(p−4))^(3r),   a∈{0,−2,2}.
     
Expand as a squarefree divisor sum with nonnegative prime coefficients g(p)=(1+2/(p−4))^(3r)−1 ≪ r/p, uniformly for p>10r. For each divisor d≤X+2, the number of nonzero values of |h+a| divisible by d is at most 2 floor((X+2)/d) (omit h+a=0). Thus the mean is at most an absolute constant times ∏_(p>y)(1+g(p)/p). Its logarithm is O(r Σ_(n>y)n^(−2))=O(1). In particular, Σ T(h)^r ≪ X. A second application of Hölder gives Σ_(h∈E)T(h) ≪ |E|(X/|E|)^(1/r) ≪ |E|, proving the bound. [Lichtman–Teräväinen, Lemma 2.3](https://www.cambridge.org/core/journals/forum-of-mathematics-sigma/article/on-the-hardylittlewoodchowla-conjecture-on-average/C19085D31D180641DCE8C6208B5061DA) gives the real-prime upper bound in the form used in the reduction above. An inadmissible row can contribute O(1) tuples with a small prime and h=2 contributes one.

## Sharpness and implication

Let P=∏_(p≤y)p and take E to be the multiples of P up to X with X a multiple of P. Every p≤y is in its most favorable collision row h=0 mod p. The remaining factors after division by the baseline are ≥1. Hence S(h) ≫ (log y)^2 throughout E. Since log P has order y, δ=1/P gives the matching order δ [log(2+log(1/δ))]^2 in the normalized mass. Thus a linear-in-density estimate cannot hold uniformly for the model. This explains why replacing the older fixed-r bound by a plain O(δ) loses actual local structure.

In the parallel-quadruple reduction one may even discard any family with vanishing total singular-series mass, rather than demand that it have small ordinary density (e.g. one can always discard inadmissible shifts). For a set of omitted rows of relative size δ the quantitative price in the normalized aggregate is at most a constant times δ [log(2+log(1/δ))]^2, apart from small-prime terms. This also applies to bounded signed weights by taking absolute values on the omitted rows. It does not supply the needed arithmetic on the retained rows, prove the twin main term, or establish the triangle deficit.
