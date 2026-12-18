# The deepest aligned half-gap bit is nonperiodic at every dyadic width

This extends the [deep suffix two-block transform](./gilbreath-deep-suffix-dyadic-two-block-transform.md) and the [fixed-column strict fold test](./gilbreath-left-column-infinite-strict-fold-two-read-reset.md). It is a moving endpoint assertion on actual consecutive primes, not an upper bound for the leading wall of the original prime triangle.

Index the odd primes p_i from zero. At endpoint N=B(M+1)−1 with fixed B=2^b, let h_M be the parity of the deepest half-gap cell (left address zero, depth N). Write x_v=(p_(B(v+1))−p_(Bv))/2 mod 2. Then Lucas and telescoping give

    h_M = XOR_(v⊆M) x_v.

In fact the low b bits of N are all ones, so each high-bit submask v selects the complete block of B half-gaps. The resulting parity is their telescoping sum x_v.

Both residues 1 and 3 mod 4 occur in arbitrarily long strings of consecutive primes by [Shiu, Strings of Congruent Primes](https://doi.org/10.1112/S0024610799007863). Each such string contains arbitrarily many consecutive entries of the downsampled prime sequence p_(Bv), regardless of its alignment. Hence x_v has arbitrarily long zero runs. It has infinitely many ones: otherwise the downsampled primes would eventually have constant mod-4 residue, contradicting the strings in the opposite residue. These facts rule out every eventual period of x.

Binomial transform preserves rationality in both directions over F₂, not just periods that are powers of two. In ordinary generating functions H(z)=(1−z)^(-1) X(z/(1−z)). The fractional substitution is involutive in characteristic two, as is the whole transform. Over F₂ a series is rational iff its coefficient sequence is eventually periodic: the denominator gives a finite-state linear recurrence, and the periodic tail gives a geometric series in the opposite direction. Thus h is not eventually periodic for any fixed dyadic width. In particular, among these endpoints there are infinitely many where this named driver is odd and infinitely many where it is even. No fixed-period predictor can make only finitely many errors.

The proof does not bound spacings between odd hits, count odd cells in the whole last B, or pay the integer suffix budget. In particular, it does not show that a fixed finite bank keeps the leading wall safe. The next stronger question is a quantitative, joint bound for multiple named cells or a density bound for h inside short moving endpoint windows.
