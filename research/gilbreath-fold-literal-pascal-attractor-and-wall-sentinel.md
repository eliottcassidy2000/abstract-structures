# A literal Pascal attractor with a sharp period and a permanent wall sentinel

The [dyadic-period theorem](https://github.com/eliottcassidy2000/math/blob/e9a3d1983a12929c8782bf46614345267a4abff3/research/gilbreath-fold-tails-eventually-dyadic-over-the-reals.md) applies to all finite zero-start tails. An extra arithmetic condition forces a much smaller attractor and, with a marked final coordinate, an exact wall.

Let D use y₁=x₁ and yᵢ=|xᵢ−yᵢ₋₁|. Fix a>0. Suppose x₁=a, x₂,…,x_(k−1) are nonnegative integer multiples of a, and x_k≥0 is arbitrary (k≥2). Then the first k−1 coordinates eventually belong to {0,a} permanently. After that register settles, put r=x_k mod a, meaning the residue of the original final entry in [0,a). The final coordinate eventually stays in {r,a−r} permanently. Its period is:
* exactly 2^ceil(log₂ k) for the **whole tail** if r≠a/2;
* exactly 2^ceil(log₂(k−1)) if r=a/2, and then the wall is permanently a/2.

Indeed, once the preceding coordinate is binary, its driving sequence has a positive kick a infinitely often: it could not be identically zero on its eventual cycle, since then the update forces the coordinate preceding it to be identically zero as well, all the way to x₁=a. Each kick subtracts a from a value above a. Thus after finitely many kicks the coordinate enters [0,a], which is invariant. Integer multiples enter {0,a}; residue classes modulo sign are preserved during the previous nonbinary transient because all preceding coordinates were multiples of a. Apply this successively. In the final two-state set with r≠a/2, a kick toggles the state. In the half-residue case, the two states coincide.

On a length-j binary register with first entry a, dividing by a gives the exact map (I+S)^−1 over F₂, where S is the down-shift. Hence its period divides the first power of two P≥j. It is exactly P: if 2^h<j, then D^(2^h)−I=S^(2^h)(I+S^(2^h))^−1, whose coordinate 2^h+1 reads the leading one. The two-state final coordinate also obeys the cumulative XOR rule when encoded by its two named values: its new bit is its old bit XOR the **new** preceding bit. The permanent single-state sentinel contributes no further period.

## Quantitative kick budget by Pascal rank

Once a length-j register is binary, its last coordinate driven in time is a Boolean linear combination of binomial functions t↦binom(t,i) mod2, 0≤i≤j−1, with top coefficient one (use time for the inverse transition I+S, reversing the periodic drive harmlessly). On a dyadic period of length P≥j that last coordinate has at least P / 2^popcount(j−1) kicks. To see the minimum, write m=j−1. On the two halves of the period, if m<P/2 the outputs agree by the binary digit formula for binomial parity. If m≥P/2 their XOR has top index m−P/2 on the smaller period, so the total weight is at least the weight of that XOR. Induction gives the bound, attained by binom(t,m) itself. This is a literal binary drive after entry, not an assumption that every initial integer tape was determined by parity.

With all initial entries ≤M, folds never exceed M. From the moment each preceding register has entered, at most ceil(M/a)+1 kicks suffice to put the next coordinate in its final interval. Including a full-period allowance, an upper bound for the total entry time is the sum over j=1,…,k−1 of

    (ceil(M/a)+1) 2^popcount(j−1) + 2^ceil(log₂ j).

In particular this is O((1+M/a) k^log₂ 3 + k²), using the binomial sum 3^h over all binary words of length h. This is polynomial in the tail length, as opposed to the general real-tail dyadic upper bound. For a=2 and an odd final coordinate the wall eventually equals one. It need not equal one during the transient.

## What this does and does not say about the wheel fixtures

This proves a sufficient basin condition for a literal wall-one attractor. The [mod-2310 histogram swap](https://github.com/eliottcassidy2000/abstract-structures/blob/400fd65dbde10d9014c024d571fe48e36ae2234f/research/gilbreath-mod-2310-unbounded-histogram-swap.md) instead used two large marked tails with different constant drives; they are not automatically covered by the first-entry-a hypothesis. Nor does the result show that actual prime-gap rows enter this basin. Its role is to separate a self-contained invariant-region argument from the arithmetic entry problem.
