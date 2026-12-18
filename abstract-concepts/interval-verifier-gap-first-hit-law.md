# Exact first-hit law on the interval verifier’s gap staircase

For S=⟨q,q+1,…,q+d⟩, let h=ceil((q−1)/d), and write q−1=(h−1)d+t with 1≤t≤d. In row a, 0≤a<h, start uniformly at one of its W=q−1−ad gap levels. Add generators successively, in **any** prescribed order q+j_i, 0≤j_i≤d. Let τ be the first step at which the level belongs to S and H=h−1−a. Then

    Pr(τ=i) = d/W     (1≤i≤H),
    Pr(τ=H+1) = t/W.

In particular, for any random increment sequence independent of the uniform start, τ is independent of the *entire* sequence, not merely of each individual generator. This is an exact first-hit law for repeatable verifiers whose exact levels are S. It does not say the same for Collatz or the prime Gilbreath wall.

## Two budgets and the path bijection

The [interval reflection calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/6c97e49ad150c6c7919324c9dff6613a48ba24d0/abstract-concepts/interval-verifier-reflection-double-gap-rectangle.md) gives all gaps in row a: k=aq+r with ad<r<q. Write U=r−ad−1 and V=q−1−r. Both are nonnegative, and U+V=W−1. While the walk stays in the gaps, adding q+j consumes d−j of U and j of V. If V goes negative there is a carry, but the new level is exact: the carried residue is at most d−1, which is below the new row's gap cutoff. If U goes negative without a carry the residue is at or below the gap cutoff. Once exact, every later level is exact by closure of S under addition.

Write s_ℓ=Σ_{i≤ℓ} j_i. Surviving ℓ steps means

    ℓd−s_ℓ ≤ U ≤ W−1−s_ℓ.

The endpoint inequalities suffice because both budgets decrease. For ℓ≤H, the interval contains precisely W−ℓd possible starts; for ℓ>H it is empty. Differences give the law for τ. For a nonterminal step i and a fixed word, exactly d−j_i start sites first hit at the lower boundary and j_i at the upper boundary: the interval loses these many from its left and right ends.

There is an exact product description as well. Condition a uniformly chosen row-a start and any independent random word of length ℓ≤H on surviving. Then the word keeps its original law and is independent of the final position, which is uniform among the W−ℓd gaps in row a+ℓ. The reason is a bijection: for every word and every final gap, reverse that word to get exactly one admissible start. This also identifies the initial address after conditioning:

    U_start = U_end + ℓd−s_ℓ.

At full length H the final positions are exactly the t pseudo-Frobenius gaps. If the j_i are independent uniform on {0,…,d} for fixed d and H→∞, the centered initial address on the survived tape is asymptotically normal on scale sqrt(H) by the ordinary sum CLT, with per-step variance d(d+2)/12; the final uniform jitter has width at most d. In contrast, the first-hit time alone was completely independent of the choice of increments.

For q=7,d=3 and a=0, all six initial gaps split 3:3 between τ=1 and τ=2, independently of whether the first move adds 7, 8, 9, or 10. Which gaps are in each group does depend on the move. This illustrates why the named address matters even when the lifetime law does not.
