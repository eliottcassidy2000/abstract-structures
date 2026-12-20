# Allowing the half-lattice changes the exact Pollock correction spectrum

In the [Pythagorean score-chart exchange](https://github.com/eliottcassidy2000/math/blob/6ce1aabc761ebb7318ff1a01573ffd12798cf761/research/nemenyi-pollock-pythagorean-score-chart-capacity-and-diagonal-flips.md), the four actual summand indices are integers. The three Walsh coordinates and their common center need not separately be integers. Allowing the other coset changes the available four-slot corrections.

Write \(d(x,y,z)=(x+y+z,x-y-z,-x+y-z,-x-y+z)\). Consider the axis-target exchange
\[
 d(X,B,t)\longrightarrow d(C,0,t),\qquad X>B>0,\quad X^2+B^2=C^2,\quad t>0.
\]
Require the indices from both tuples to be positive integers at a common center and require each tuple to have four distinct indices. The positive decreases realized by this class are **all positive multiples of 6 except 18** for tetrahedral sums, and **all positive multiples of 24 except 72** for octahedral sums.

## The exact lattice and proof

The target's pairwise differences force \(2C,2t\in\mathbb Z\), and the source's differences then force \(2X,2B\in\mathbb Z\). Put \(A=2X,B'=2B,C'=2C,T=2t\). These are integers with \(A^2+B'^2=C'^2\). Conversely these integer data always permit a common center: source offsets have common fractional part \((A+B'+T)/2\bmod1\), target offsets have common fractional part \((C'+T)/2\bmod1\), and \(A+B'\equiv C'\pmod2\) by the equation. Taking a sufficiently large center in the opposite coset makes every index a positive integer. This is the exact lattice for the axis-target family, not an extra allowance of fractional indices.

The tetrahedral decrease is \(4XBt=AB'T/2\), and the octahedral decrease is four times it. At least one leg of an integer Pythagorean triple is divisible by 4 and at least one by 3, so \(12\mid AB'\). For the factor 4, divide off common powers of two until the triple is not all even. Then exactly one leg is even, and reduction modulo 8 forces that leg to be divisible by 4. For the factor 3, two leg squares equal to 1 mod 3 would sum to 2. This yields the necessary multiples of 6 and 24.

Distinctness in each tuple is exactly \(T\notin\{A,B',C'\}\), with \(T>0\) and \(A>B'>0\). The triple \((A,B',C')=(4,3,5)\) produces every multiple \(6T\) except \(T=3,4,5\). The cases \(6\cdot4\) and \(6\cdot5\) are recovered by using \(T=1\) with triples \((8,6,10)\) and \((12,5,13)\). For \(6\cdot3\), either \(AB'=12,T=3\), which forces the excluded 3–4–5 case, or \(AB'=36,T=1\). The latter has no integer Pythagorean pair: check the factor pairs \((1,36),(2,18),(3,12),(4,9),(6,6)\). This establishes both exact spectra.

At \(T=1\) and center 4, the decrease 6 is literal:
\[
  (8,4,3,1)\longrightarrow(7,6,1,2).
\]
The first and second power sums match; the tetrahedral totals are \(151\to145\), and the octahedral totals \(421\to397\). Distinctness is within each tuple, not across their union.

## The cycle sees the coset

A chart with \(n\) copies of each cycle edge has integer centered scores for every \(n\), so it cannot see the offsets when \(C'+T\) is odd. In the complete graph the centered scores are all integral for even \(n\) and all half-integral for odd \(n\). Thus the complete-chart capacity formula extends: take the least integer \(n\equiv C'+T\pmod2\) satisfying \(n\ge\max(C,t,2(X+B+t)/3)\). Integral orientation still holds because shifting the centered variables by \(n/2\) returns integer edge counts and integer outdegrees. The shortest-flow and diagonal-cut arguments from the score-chart proof carry over with integral amounts \(X+B-C\) and \(B+C-X\), with the same minimum \(2B\) flips. For example, \((X,B,C,t)=(2,3/2,5/2,1)\) has half-integral scores and is realizable in the complete graph at capacity 3, but never in the cycle chart. It gives a tetrahedral decrease of 12.

The distinction from the [positive-pair fixed integral-coordinate spectrum](pollock-equal-radius-correction-spectrum.md) is important: that spectrum forbids an axis endpoint and holds the third coordinate integral and fixed, whereas this proof allows the half-lattice and varies the third coordinate. Adding unchanged extra terms preserves each correction but does not prove that the available base totals cover Pollock's five- or seven-term targets.
