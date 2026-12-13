# A cooling plateau beyond each dyadic width

Use the [exact arbitrary-wall cycle reduction](https://github.com/eliottcassidy2000/math/blob/e1829b2aa870fa187ae2434d356561aad6490a32/research/gilbreath-arbitrary-bounded-zero-wall-cycle-mean.md), the [adjacent-gap pairing lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/34ab4eea1704c6cc865d68d18425f9c976fb4cc9/concepts/guarded-computation/gilbreath-moving-wall-pulse-staircase.md), and the [dyadic test for the full slope](https://github.com/eliottcassidy2000/abstract-structures/commit/1c126f6b096750dcca54af65df7340e654b52d61).

For an integer corridor width d with a certified binary wall that never has g consecutive zeros, let Λ(d,g) denote the sharp coefficient of starting maximum height in the worst retirement time. Let Q be the largest power of two at most d, and put L=d+g−1. For the **non-full-slope regime** Q<d and L<2Q,
```
Q+g−1 ≤ Λ(d,g) ≤ max(Q+g−1, (L+floor((L−1)/2))/2).
```
In particular if 3d≤4Q+g, both bounds coincide: widening from Q to d has no effect on the worst sharp asymptotic coefficient. For example width 80 with at most one wall zero in a row has Λ=65, not 81. If L≥2Q the known full-slope result gives Λ=L instead. At d=Q the packet gives Λ=Q+g−1 directly.

**Proof.** For each possible driver depth j<d, the mean gap between driver ones is at most j+g. Depth j=Q−1 attains Q+g−1: its Pascal packet is the all-one word of length Q, repeated with g−1 zero padding. Every shallower driver is already bounded by that value.

Write a deeper depth j=Q+r. The row of (1+z)^j is two copies of row r, at offsets 0 and Q, by the dyadic identity. Thus it has a central hole from r+1 through Q−1. The hypothesis j+g≤L<2Q gives r+g+1≤Q, so across that hole place a string of g zeros starting at h=floor((j−g+1)/2). The bounds h≥r+1 and h+g−1≤Q−1 follow from the same inequality, accounting for rounding.

In the pairing lemma take A=j−h and B=h+g−1. These are the two nearest integers to (j+g−1)/2. Its upper bound on the mean driver gap is max(max(A,B),(j+g+min(A,B))/2); the second term is at least the first and equals (j+g+floor((j+g−1)/2))/2. This bound is nondecreasing in j, yielding the display. It is at most (3L−1)/4, which is at most Q+g−1 if 3d≤4Q+g. The cycle reduction transfers this slope to arbitrary (not only periodic) legal binary walls and arbitrary bounded integer starts, with an additive O_(d,g)(1) time allowance.

Checked the deeper-driver bound on 21,538 qualifying periodic words of length at most ten, with depth at most twelve. The proof uses only absence of g consecutive wall zeros and a **certified binary wall**. It does not show that actual prime columns supply such a wall, nor does it claim a sharp finite intercept.
