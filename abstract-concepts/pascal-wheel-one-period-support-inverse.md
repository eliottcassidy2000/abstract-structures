# Pascal wheel: one cancellation histogram recovers dual support

ID: `pascal-wheel.one-period-support-inverse`. **Proved for repeated dual codes over odd finite fields.**

This extends the [single matched-pair derivative](pascal-wheel-matched-tag-weight-derivative.md). Mark two replicas at every address and keep the joint cancellation pattern. In the character sum, the two possible coordinate factors depend only on whether the dual coordinate vanishes. They are distinct linear polynomials, so the entire histogram is an invertible two-by-two basis change at every marked address.

**What survives forgetting.** Keep only the *number* of cancellations, and you still recover the ordinary weight enumerator at a single wheel period. Keep the *positions* of cancellations and you recover exact-support counts and restricted ranks of the small primal code. Keep only the first moment and you recover just the first derivative. With no matched pair this argument does not apply; at p=2 the two factors coincide.

**Check.** The nine-label ternary wheel gives the histogram (10,12,24,16). Its inverse is 1+6z²+2z³. This is an exact finite distribution, not a statement on sampling error, prime occurrence, or reconstructing a specific codeword.

[Proof and replay](https://github.com/eliottcassidy2000/math/commit/30967d5d7a2b191015d02620acaeda815f2cac29)
