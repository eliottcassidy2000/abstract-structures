# The Pell octant has an exact square-root retreat front

Start from the [integer chord-cap identity and Pell realization](https://github.com/eliottcassidy2000/math/blob/d928023fbfe7e53a33c2b85615c899f39cd79278/research/littlewood-pell-octant-chord-young-cap-chan-pak-144.md). Let R+S√2=(3+2√2)^j with j≥1. Thus R²=2S²+1, S=floor(R/√2), and the snapped diagonal endpoint is (S,S). Unlike the [whole-cap count](https://github.com/eliottcassidy2000/abstract-structures/blob/b1d9b04f788c39786b7116abc80f325577d31d5d/abstract-concepts/chorded-young-gauss-octant-collatz-height.md), the following formula locates individual changes in the rounded boundary itself.

## The exact front

At row y=S−t, 1≤t≤S, define the retreat from the integral diagonal tangent x+y=2S by

    h(t)=S+t−floor(sqrt(R²−(S−t)²)).

It is ≥1 because (S+t)²+(S−t)²=2S²+2t²>R². For every integer 1≤k≤S, set

    L_k=floor((k+sqrt(4Sk−k²+2))/2).

Then h(t)≤k if and only if t≤L_k. Indeed x=S+t−k is nonnegative, so the condition is equivalent to (S+t−k)²+(S−t)²≤R², or 2t²−2kt+k²−2Sk−1≤0. Its lower root is nonpositive. In particular L_1=floor((1+sqrt(1+4S))/2), giving the exact length of single-cell retreat. Near the other endpoint, x_max(y)=R−k or better iff y²≤2Rk−k², giving a second exact square-root range.

For S=12, the one-cell retreat holds through t=4; the second layer occurs at t=5. For S=70 and 408 the corresponding (L_1,L_2) are (8,12) and (20,29). There is no new estimate here for the whole Gauss discrepancy. The leading asymptotic L_k/sqrt(S)→sqrt(k) for each fixed k follows directly from the formula.

## A binary control for the Gilbreath filtration

On 1≤t≤L_2, h(t)−1 is exactly a unit step starting at t=L_1+1. On this segment absolute differences equal XOR. For a d-fold difference with d≥1 and t+d≤L_2, the output is zero if [t,t+d] misses the jump; if t≤L_1<t+d, it equals binom(d−1,L_1−t) mod 2. The latter follows by summing the Pascal coefficients on the high side of the step, using Pascal's identity modulo two. This gives an exact Sierpinski control region, with a proved cutoff on when the binary-input argument expires. It is not a model of the actual prime-gap tail without an independent bound on its higher levels.

## The exact Collatz clock on the same Pell rungs

Write v₂ for exponent of 2. R_j is odd and S_{j+1}=2R_j+3S_j, so S_j≡2 modulo 4 for odd j. Also S_{2j}=2R_jS_j. Consequently v₂(S_j)=1+v₂(j). For n=4S_j²+1, the accelerated odd Collatz map x↦(3x+1)/2^{v₂(3x+1)} therefore begins with exactly d=1+v₂(j) steps having valuation two.

To see the exact stopping rule: while x−1 is divisible by 8, the valuation-two branch multiplies x−1 by 3/4. The initial valuation of x−1 is 2+2d. After d steps we have x−1=4·3^d·u² with u odd, giving v₂(3x+1)=2+v₂(1+3^{d+1}u²). Reduce the latter sum modulo 8: the next valuation is 3 if d is odd and 4 if d is even. On rung j=2, this gives 577→433→325→61 with valuations (2,2,4).

The cutoff is exact but proves nothing about general orbits. Independent integer replay checked both shallow contour edge inequalities and the Collatz valuation word for j=1,…,128.

## What the dictionaries preserve

[Chan–Pak on linear extensions and continued fractions](https://www.math.ucla.edu/~pak/papers/CF8.pdf#page=2) gives a marked two-count realization for the rational endpoint slope; the archived chord note uses that construction. The retreat clock here requires the rounded circle, not merely identifying some poset with a matching number of extensions. The Collatz clock reads the dyadic valuation of the Pell rung, not the number of cap cells.

- [Goldbach / polygonal / Zeckendorf hypergraphs](https://github.com/eliottcassidy2000/math/blob/fb7b1886d04a683b5015ecc77a1ba45655cc3a4e/07-reflections/goldbach-polygonal-zeckendorf-s501.md): the distinction between one marked witness and many representations suggests keeping the hit row t as well as the full cap count.
- [Pollock–Sierpiński carry pairs](https://github.com/eliottcassidy2000/math/blob/7cde0ee80732251f9100549e418f47ff980af9da/07-reflections/pollock-sierpinski-carry-and-defect-pairs.md): a scalar parity chart is not the same as a two-level joint chart. Here the first two contours can be recovered jointly and certify the binary-input segment; the next contour is a genuinely new datum.
- [Erdős 592 algebra ladder](https://github.com/eliottcassidy2000/math/blob/0f205c16ad7bff66033ac8705a9da1e45b68a720/01-canon/theorems/THM-470-uniform-rungs-coarsening-collapse.md): a rule uniform across all finite windows must retain its feature under restriction. Fixed-k Pell contours have explicit global cutoffs, but that does not identify any uniform admissible feature for actual prime gaps.
