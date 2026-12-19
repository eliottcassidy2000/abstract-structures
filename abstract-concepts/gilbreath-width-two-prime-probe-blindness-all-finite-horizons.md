# Width two suffices for any finite prime-probe-blind horizon

**Unconditional integer result, conditional arbitrary-horizon prime realization.** The [linear-width same-mask construction](https://github.com/eliottcassidy2000/math/blob/604002c0569f164cf7e014d4ab72067a54a865b7/research/gilbreath-linear-prefix-same-mask-blindness-dickson.md) requires a protective prefix that cools every later marked prime before its terminal defect. Cooling is not necessary: two late probes can both *miss* that site. This makes the initial width exactly two, independent of the horizon. There is also an unconditional two-stage prime example below.

## The complete set of separating probes

For a front x, a probe h initializes y=h, updates y to |y−x_i| from left to right, and reports the first site with old height at least 2 and new height at most 1, or no such site. Choose H and a height a with 2≤a≤H−2. The initial front is (H,a). Its positive starting half-gaps are (H+a,H). Appending H gives exactly (H,0,a), and by induction after t appends the state is (H,0^t,a). Thus a whole palette of distinct a in the same residue class modulo m stays distinct, with identical maximum H, hot mask and named mod-m row at every stage. Apex equality is not claimed.

For two heights a and b the separating probes at every stage are exactly
```
h = H ± z,   z in D_a symmetric-difference D_b,
D_c = {c−1,c,c+1} intersect [2,infinity).
```
Indeed y=|h−H| immediately after the first site. If y≤1, both have cooled there. Otherwise the t zero cells leave y unchanged and do not count as hot; at the last site there is a hit exactly when |y−a|≤1 or |y−b|≤1, respectively. The terminal separation set is *independent* of t. In particular no multiple of H can separate: the first multiple cools immediately, and every larger multiple arrives at the last site with y≥H, insufficient to cool either height. Width one cannot support two distinct fronts with the same maximum; width two is sharp under that condition.

## Consecutive primes, with exact guard scope

For any finite horizon r and any desired finite palette size, take H large enough and scale all the chosen heights by a product of small primes. The marked prime labels in each rail are the two starting gaps (H+a,H) followed by r equal gaps H, interpreted as half-gaps. All later marked labels, viewed as probes at stages 0,…,r, have half-gap kH. They are therefore never separators. Use disjoint shifted template ranges for the palette, including its proposed probes. Following [the admissible-template CRT argument](https://github.com/eliottcassidy2000/math/blob/2a082dceb21b309315b59099d58f6f5910f60d52/research/riemann-gilbreath-arbitrary-horizon-untouched-prime-probe-blindness-dickson.md), give every unmarked internal position and every proposed separating prime its own auxiliary composite divisor, larger than both the number of marks and the combined diameter. Scale first by the product of primes at most the number of marks, then choose the translation congruent to 1 at those primes. Every auxiliary guard residue avoids every marked form, because all marked offsets are different from it and the differences are smaller than the auxiliary prime. Remaining primes are larger than the number of marks, so the resulting tuple is admissible. **Dickson's conjecture** then gives arbitrarily late genuine windows, with the same modulus and hot-mask claims, and an arbitrarily large finite blind family. This does not assert arbitrary horizons unconditionally or say anything about the wall from prime 2.

## An unconditional witness

The two consecutive-prime strings are
```
3274847, 3274867, 3274879, 3274891, 3274903
 647401,  647417,  647429,  647441,  647453
```
At the third prime, the fronts are (6,4) and (6,2). The next two true half-gaps are both 6 and the six separators at each of the three states are h=(1,2,4,8,10,11). In that order, the divisor table for the proposed labels p+2h is
```
base      stage 0          stage 1           stage 2
3274879   3 29 3 5 3 7     3 5 3 37 3 47     3 37 3 313 3 5
647429   41 3 7 3 11 3   179 3 11 3 587 3    5 3 587 3 23 3
```
Trial division through the square root verified every displayed prime and every intervening composite, and all 36 divisor entries were checked. The full mod-2 rows, hot masks and maxima agree throughout; the terminal heights do not. This is not the earlier varying-feed three-stage construction.

## Three archive connections

- [Type-A staircase marks](https://github.com/eliottcassidy2000/math/blob/3a5a993ae67be7d3c9f200a37c21310a0f067d7e/03-artifacts/explainers/14-bessis-connections.md): the fixed-path versus free-tile distinction mirrors the fixed leading H versus free terminal height. We use the marked positions, not any topological claim in that explainer.
- [Rule 30 de Bruijn reset](https://github.com/eliottcassidy2000/math/blob/a76ca4677351066735c5d49932d2ce5aaafa61f7/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md): the archive's unpointed observer can stabilize while the center retains information. Here the six separating inputs stay constant while the location of the distinct terminal height translates.
- [Square-sum reflection domains](https://github.com/eliottcassidy2000/math/blob/b5fbb27d6a819b29e434a52aec9a2155e69ab811/05-knowledge/results/moore_fixed_order_spectra_20261124/SQUARE-REFLECTION-CROSSING.md): the archive has to retain a partial reflection's domain, not just its label. Here |h−H| is a reflection only on the appropriate side, and dropping the restricted band D_c would incorrectly classify the future marked probes.
