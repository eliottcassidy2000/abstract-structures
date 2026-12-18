# Exact curvature cost for the binomial quadratic Gilbreath rail

For a nonconstant binary periodic word S of dyadic period, put
```
u_i = 2[Ai+B binom(i,2)+c(S_i−S_0)],       A>c>=1, B>0.
```
The entire sequence passes every prime wheel **if and only if** all three tests hold:

1. Every odd prime divisor of B divides A.
2. Either 3 divides c or 3 divides B.
3. Either 5 divides c, 5 divides B, or 2cB is a nonzero square modulo 5.

These are exact for the complete infinite site sequence; a finite prefix may pass with smaller B. The criterion sharpens the [quadratic existence construction](https://github.com/eliottcassidy2000/abstract-structures/blob/fdc9b36522b6d3db89ae0eeeb5b3d0522673b248/abstract-concepts/gilbreath-quadratic-binary-site-infinite-admissible-plateaus.md). It is about wheel feasibility, not primality. The existence of long actual consecutive-prime sequences on bounded-degree rails is a different problem; the [conditional polynomial-corridor bound](https://github.com/eliottcassidy2000/math/blob/020d6419d7d14ba582c74ab78831c1e7c4a77d4b/research/littlewood-gilbreath-switching-polynomial-site-corridors.md) does not contradict the construction.

## Why only two nondegenerate primes matter

At an odd prime, any fixed phase of S runs through every index residue, since its period is a power of two. Both binary symbols occur, so the image is exactly the union of the two shifted polynomial images, not just a subset. If p divides B, the image is constant on each shore precisely when p divides A; otherwise one shore alone fills the wheel. For p not dividing B, complete the square. After normalizing, the image is Q ∪ (Q+2c/B), with Q the squares including zero. Equal shifts pass. For unequal shifts its intersection has size (p+1+χ(t)+χ(−t))/4, where t=2c/B. This gives no obstruction for p≥7, unconditional failure for p=3, and failure at p=5 exactly for nonsquare t. The square class of t equals that of 2cB. The even offsets pass p=2.

## Sharp minimum inside the nonnegative-first-fold binomial construction

Choose S_i=binom(i,d+1) modulo 2, or its complement, for d≥5. Retain the nonnegative-first-fold requirement B+cΔ²S≥0 used by the construction. The smallest possible integer B is the first integer satisfying tests 2 and 3 at or above
```
B_0=c       if d is odd or d=2 mod 4,
B_0=2c      if d=0 mod 4.
```
Test 1 can always be met, independently, by taking A>c a multiple of the product of all distinct odd prime divisors of B. The floor follows from the exact signed second difference:

* d odd: the Pascal site word is duplicated. Its Δ² values are paired u,−u with u the first difference of a binary word, so the minimum is −1 in either orientation.
* d even: up to a phase the site word is T with a zero inserted after each bit, with T_i=binom(i,d/2) modulo two. Its signed second-difference pairs are (T_j+T_(j+1),−2T_(j+1)). The original word needs B≥2c. The complement needs B≥c if T has no adjacent ones, or B≥2c otherwise. By Lucas, T has no adjacent ones precisely when d/2 is odd. Complementing changes the sign of Δ³S but leaves its absolute value unchanged, so it preserves the target plateau.

The exact overage above B_0, by c mod 15, is:
```
c mod 15     0 1 2 3 4 5 6 7 8 9 10 11 12 13 14
B_0=c        0 2 4 1 8 1 1 2 1 1  2  1  2  2  1
B_0=2c       0 1 2 0 4 2 0 1 5 0  1  5  0  4  2
```
In particular B≤c+8 for the first depth classes and B≤2c+5 for d≡0 mod 4. For a unit-height depth-six plateau one may take B=3 and A=3; the raw half-gaps grow by a baseline 3 per site, while the depth-six plateau is exactly one. The prior convenient B=15 for c=1 is not needed.

The minimum here is for the specified binomial word up to complement and the first-fold sign restriction. Allowing arbitrary binary site phases or a genuine first-fold sign change could lower it. The exact wheel tests at the top do not need the binomial or sign restrictions.

Direct replay of the residue criterion on each coefficient triple (A,B,c) modulo every odd prime through 31 gave 82,142 exact checks.
