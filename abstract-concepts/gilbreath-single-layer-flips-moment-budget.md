# First lost polynomial moment of a Gilbreath gate layer

The [flat-chamber criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/f48b4c86f3a2169f5a966d5e33bf12421bf1f9fc/abstract-concepts/pascal-separator-moment-transport-and-gilbreath-flat-chambers.md) is all-or-nothing at full depth. A single nonuniform layer admits an exact refinement. Work with one fixed signed absolute-difference triangle of depth d; sign a gate + if it computes right minus left, − otherwise. At ties either choice gives the same actual triangle. Normalize by stripping a common sign from every layer and the resulting global scalar at the apex.

Suppose the only reversed gates after normalization are at one height h above the top input, with 1≤h<d. Write m=d−h, and let F be their horizontal indices among 0,…,m. The coefficient polynomial of the apex, so z encodes translation by one site, is
```
(z−1)^h [(z−1)^m − 2 sum_(j in F) (-1)^(m−j) binom(m,j) z^j].
```
Indeed the normalized lower h layers produce (z−1)^h at each surviving gate location, times its shift; reversal negates that contribution. The upper m layers reach the locations with coefficients of (z−1)^m. In particular a single reversed gate destroys the degree-h cancellation and leaves all lower ones intact. Its first nonzero moment is −2 h! times the corresponding signed binomial coefficient. Two distinct reversals can restore one degree, but only if they occupy symmetric positions j and m−j in an odd-length-order row (m odd); the bracket then has a simple root at 1, since the derivative of z^j−z^(m−j) at 1 is nonzero. For m=1 reversing both gates just gives the global flat sign, so exclude that case from the two-flip statement; likewise reversing a whole layer is always another flat normalization. For two flips with m≥2 and no cancellation in the signed sum, the first lost degree is h.

## Actual prime control

The complete consecutive block
```
402581 402583 402587 402593 402601 402613 402631 402691
```
gives half-gaps 1,2,3,4,6,9,30. With ties chosen positive, the sole negative gate is at height 4, index 1. Then the polynomial is (z−1)^6 + 4z(z−1)^4. It evaluates to 20−4=16 on the stated half-gaps, and its value on the degree-four monomial i^4 is 96. The initial primes and every intervening odd composite were independently checked by trial division. Thus a genuine prime triangle can preserve the cancellations for degree 0,1,2,3 and fail at degree 4. This is an interior half-gap window, not the left wall of Gilbreath.

The observer is a signed integer coefficient polynomial, not just magnitude or the Rule 90 shadow; the new term is even and is invisible modulo 2. Compare the [staircase multi-separator moment transfer](https://github.com/eliottcassidy2000/math/blob/80e9cdfd133e07cfa7cc82f8c488394b9325bf5f/research/lagrange-staircase-pascal-hypergeometric-hermite-ensemble.md), where the integer cancellation is protected by the polynomial quotient itself.

Archive tests: [tournament comparator and tie path](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/07-reflections/tournament-analysis-pattern-hunt-H-unimodal-in-cyclic-content-s542o.md) suggests recording tie choices separately from genuine sign reversals; [Zeckendorf path states](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/04-computation/zeckendorf_tournament.py) suggest tracking reversal spacing, though symmetry rather than nonadjacency pays for the extra cancellation here; [guarded Berggren edge addresses](https://github.com/eliottcassidy2000/math/blob/a57a690fa52d5982a92dde203467e91cca01c335/05-knowledge/results/kuratowski_reframe_20260925.md) distinguish an encoded position from an actual edge, as the binomial location alone cannot certify a prime fold.
