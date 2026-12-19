# A named common start has a different two-sign wheel exponent

Three observers differ: a gap with two individually possible signs, a gap admitting some common phase, and a sampled (gap, phase) that works for both signs. The second observer was counted in [Erdős's gap projection](https://github.com/eliottcassidy2000/math/blob/e0cfae0278a59a8df43bcc5b7c9564bb0e038f2b/research/erdos-gilbreath-common-phase-wheel-through-five-halves.md). Here quantify the third, using the [exact summed common-start count](https://github.com/eliottcassidy2000/abstract-structures/blob/41cc22918ae2942d808ee6726161ef432f36f4f0/abstract-concepts/gilbreath-both-signs-common-start-exact-fiber-sum.md). Compare to the [one-sign named-start result](https://github.com/eliottcassidy2000/abstract-structures/blob/a6e876aeb35ef2d8f260176a91d3d5414d0ba872/concepts/local-update-global-read/gilbreath-start-mark-residual-wheel-entropy.md).

Take fixed nonzero impulse e, equal arms L, and condition the gap on being divisible by all odd primes through (4L+1)/3. Exempt 3 from checking the common start; otherwise the model is empty if 3 does not divide e. Sample gap and one common start uniformly in their CRT chart up to B L. For B=2 or 5/2 the survival fraction equals

    exp(-(C_B+o(1)) L/log L),

where

    C_B = integral from 4/3 to B of log(4x^2/f(x)) dx,
    f(x) = (3x-4)^2          for 4/3 < x <= 3/2,
           x^2-2             for 3/2 < x <= 2,
           5x^2-16x+14       for 2 < x <= 5/2.

Numerically C_2 is about 2.187847, and C_(5/2) is about 3.094947. Each constant depends on the cutoff for *checking named phases*, not only the cutoff for whether a gap admits some phase. A prime beyond the gap-rejection endpoint can still remove specific phases.

**Proof.** For forced primes the gap is zero and the surviving phase fraction is at least 1-3/p (apart from the exempt 3); accumulating them costs O(log log L) in log density. For p above the forced floor, write x=p/L. Below 2L the shorter F formula in the linked result gives the first two pieces, with F(s)=s^2/4+O(1) on nonnegative s. Past 2L the j=1 contribution has polynomial x^2-2 in units L^2/4, and j=2 contributes 4(x-2)^2; j=3 is absent below 5L/2. The zero-gap fiber and diagonal subtraction together are only O(L), so the local fraction tends to f(x)/(4x^2) uniformly away from 4/3. The formula is continuous at the two internal boundaries.

The first endpoint requires care: within sqrt(L) the zero-gap term p-3 gives a positive fraction at least of order 1/L, so all those integers together cost O(sqrt(L) log L). Farther away, for p-4L/3>=sqrt(L) and x near the first endpoint, the count is bounded below by a constant times (p-4L/3)^2. Partition a remaining endpoint interval of relative length eta dyadically and use Brun–Titchmarsh to bound its log contribution by O(eta(1+|log eta|) L/log L). PNT applies to the remaining compact intervals. This is a finite-wheel sampling exponent, not an asymptotic for consecutive primes.
