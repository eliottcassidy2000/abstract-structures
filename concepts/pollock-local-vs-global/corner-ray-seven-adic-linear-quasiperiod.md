# The seven-adic filter preserves and lengthens the corner-ray linear period

Use the [unfiltered quotient](https://github.com/eliottcassidy2000/abstract-structures/blob/f0665f6caa3112b2bf11ebb44568eb161bc51ff4/concepts/pollock-local-vs-global/corner-ray-generating-function.md) and the [reflected slope census](https://github.com/eliottcassidy2000/math/blob/c73028951d89f7409bf72486655fe5b3f7013316/research/euler-pollock-corner-alias-multiplicities.md). Fix the center residue a modulo q=7^e with e≥1, and take centers large enough for the slope bank. The linear coefficient in the cumulative number of distinct rays that satisfy q|Q has minimal period

    7^(1+ceil((e−1)/2)) = 7,49,49,343,343,...

More generally the linear coefficient has period divisible by 7 for any single norm residue or any truncated valuation atom. This is an asymptotic statement about the affine rays, not about coincidences between different slopes at finite centers.

## Count a single shell before summing

Let L=r+9s=2m. For fixed m the eligible wall labels are integers s in an interval of length L/9+O(1); r=s is excluded, affecting O(1). Write
    Q=28a²−2aL+L²−18Ls+84s².
Let H(L) be the number of s mod q passing the filter. For 7∤L no reflections are possible. When 7|L, the twin s'=3L/14−s is integral and preserves the filter. The overlapping interval has length (2/9−3/14)L=L/126, and each duplicate has two labels there. Up to O(1) (for fixed q), quotienting changes the linear factor from L/9 to (1/9−1/252)L=(27/28)L/9, without changing its multiplier H(L)/q. The missed diagonal or a fixed reflected label changes only the O(1) term. Thus the exact leading shell coefficient in m is
    c(m)= 2 H(2m)/(9q) · (27/28 if 7|m, else 1).
The shell remainder is periodic: literal counts in a fixed residue class of s use floor functions of rational affine endpoints, with eventual cutoffs for the exceptions. Summing the shells gives a quadratic quasipolynomial. If its linear coefficient is b(B), then c(B) is a constant plus b(B)−b(B−1); a finite periodic sequence and its cyclic difference have the same minimal period (a constant increment over one period must vanish by boundedness).

## Filters and their periods

For 7∤L, the norm polynomial in s is an affine bijection mod 7 with unit derivative, so it is a bijection mod q. An accepted set S of q-residues gives H(L)=|S|. For 7|L, equality of the shell coefficient with its unit-L value would force 27 H(L)=28 |S|. This is impossible if 27 does not divide |S|, including a single residue or any truncated valuation atom, with size 1 or 6·7^j. Since c is q-periodic, it has 7 in its minimal period.

For the divisibility filter, put L=7ℓ and n=e−1. The identity
    48 Q/7 = (24s−18ℓ)² + 12(ℓ−4a)²
reduces to one square congruence modulo 7^n. The coefficient 24 is a 7-adic unit and −12 is a nonzero square modulo 7. With d=v_7(ℓ−4a),
    H(7ℓ)=7·7^floor(n/2) if n≤2d;
    H(7ℓ)=7·2·7^d     if n>2d.
Here the factor 7 restores lifts from s mod 7^(e−1) to s mod q. This depends only on ℓ modulo 7^ceil(n/2) and has exactly that period: when n>0, the saturated value differs from the value at d=ceil(n/2)−1. As m runs over multiples of 7, ℓ=2m/7 has the same period. Combining it with the separated unit class gives the claimed exact period. Deletion densities averaged over all slopes and this nonconstant shell coefficient are different observables.

Finite exact replay: for e=1..4 and a=0,3, enumerate all s mod q at each m mod q and compare with the displayed H formula. This gives periods 7,49,49,343 for both centers.
