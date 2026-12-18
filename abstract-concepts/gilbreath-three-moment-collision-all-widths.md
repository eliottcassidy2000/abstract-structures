# Three moments still miss the Gilbreath apex at every width ≥7

**Result.** For every width w≥7 (number of gaps), there are two increasing integer offset tapes with the same first gap, last gap, total span, first three exact power sums and full comparison signs, including ties, but different absolute-difference apices. Their Rule 90 bits differ exactly at widths w≡2,4 mod 8 in this family. Equality of measured residues can be imposed for any finite odd wheel without losing those parity disagreements.

This extends [the width-six two-moment obstruction](https://github.com/eliottcassidy2000/math/blob/e1956704f637a89c930e83fc6eb512dca7461033/research/heraclitus-gilbreath-moment-hierarchy-width-five-six.md) using the [two-boundary driven observer](https://github.com/eliottcassidy2000/abstract-structures/blob/2c8a0412a97fdb1304e4cac96c0762c1a8fd5d14/abstract-concepts/gilbreath-arbitrary-strip-exact-two-boundary-observability.md) on the reflected side. The new operation is common right padding, which transports an existing apex disagreement instead of constructing a new equal-moment solution at every width.

## Seed

Use these width-seven offsets:

    (0,1,3,60,64,121,122,126)
    (0,1,4,51,73,120,122,126)

The four free offsets are 62±2,62±59 versus 62±11,62±58. The exact quadratic identity 2²+59²=11²+58²=3485 makes the first three moments agree by reflection. The sums over the four free offsets are 248, 22346 and 2249732. With differences taken right-minus-left before absolute value, the shared sign rows are

    ++-+-+ / +-0+- / --++ / -++ / -+ / -

The respective apices are 3 and 1. Their right boundary difference, starting in the gap row, is

    r = (0,1,10,27,44,44,2).

This seed has a comparison tie. No strict-tape claim is made.

## Common-gap extension

Choose a common new rightmost gap L larger than the sum of *both* old right boundaries. If the old right boundary is (b_0,...,b_(w−1)), the new right boundary is (L, L−b_0, L−b_0−b_1, ..., L−Σ b_j). Indeed each new right-edge entry is the previous new right-edge entry minus the old boundary entry at the preceding depth, with every comparison strictly positive by the choice of L. All old signs remain unchanged. The new offset is common, so no moment agreement is lost, and the last gap is still common.

The update on the **difference** r is therefore r'=(0,−r_0,−r_0−r_1,...). If r is entrywise nonnegative (nonpositive), the new vector is entrywise nonpositive (nonnegative); if the old last entry is nonzero, the new last entry is nonzero as well. This proves the all-width assertion by induction, not a finite extrapolation.

More explicitly, with R(z)=Σ r_j z^j and t=w−7 appends, the signed apex difference is

    (-1)^t [z^6] R(z)/(1−z)^t.

Modulo 2, R(z)=z+z³=z(1+z)², so disagreement of the Rule 90 bits is the coefficient of z^5 in (1+z)^(2−t). This coefficient depends only on 2−t modulo 8, because (1+z)^8=1+z^8 in characteristic two. It equals 1 just for residues 5 and 7, giving t≡3 or 5 mod 8. Thus width 10 already gives an odd apex difference: −839.

## Arithmetic boundary

Interpret these offsets as half-offsets for odd-prime sites. For a fixed width and prescribed finite odd wheel, multiply both tapes by the same odd M divisible by the wheel and every odd prime ≤2(w+1). The site offsets 2Mx agree pointwise in all the named odd moduli, and the two lists are jointly admissible (all sites occupy a single residue at small primes; a larger prime sees fewer sites than residues). The scaling retains the opposite parity when present, though it no longer retains a unit apex. As in the width-six result, to get *consecutive* prime windows one can impose separate CRT guards at each unmarked integer and then invoke Dickson's conjecture; simultaneous primality is not shown unconditionally. This is an obstruction to reconstructing the integer or parity apex from those statistics, not a counterexample to the prime-2 wall. The [Chase–Hunter–Tao deterministic inverse theorem](https://arxiv.org/abs/2607.08712) concerns shallow height obstructions; the common padding here does not preserve a fixed gap cap and cannot be substituted for a prime-height argument.

## Strict-tape extension, using Riemann's seed

Riemann's [strict width-seven seed](https://github.com/eliottcassidy2000/math/blob/a458fae534b3b2b32998e796f7b9ef69b1b34f49/research/riemann-gilbreath-width-seven-unit-apex-three-moment-collision.md) also extends to **every width ≥7, with no ties anywhere**. This is a second family: the two apices have the same parity, and the unit apex is guaranteed only before padding. With Riemann's parameter M, the boundary differences at width seven are M times (0,−42,216,−1012,−268,−730,−484). The factor M is exact because the comparisons are the same and the common terminal +1 has the same coefficient in both boards.

Under the same common-gap update, the apex difference divided by M for t=0,…,6 is (−484,2320,−5968,12044,−21116,33746,−50532). After six appends, the nonzero boundary differences divided by M are (−42,−36,−598,−4156,−16786,−50532) in order. They are all negative, so no future cancellation is possible. Since each added comparison was strictly positive and none of the original comparisons tied, this yields the all-width strict result. The moduli absorbed by M still match by position because the new offset is common. This goes beyond the width-seven seed without assuming higher-degree ideal Prouhet–Tarry–Escott solutions.
