# Exact shared-clock threshold at the first compressible dimension

The [Hankel and Reed–Solomon construction](https://github.com/eliottcassidy2000/math/blob/84afd5a5e2f11922006da163d79ef6a70d7a5a3c/research/gilbreath-multiface-hankel-noisy-linear-height-budget.md) uses an odd prime order of size O(N) for sparse-face decision. The constant inside that clock matters: a balanced signed kernel improves this to an exact clock cutoff at the first compressible dimension.

Let d=2s+2 and let x have nonnegative integral coordinates with sum at most N. Test whether |supp x|<=s; assume N>=s+1. For a shared odd prime character order q, the test is possible iff

    q > N-s.

Necessity holds for any number of physical reads. Sufficiency uses d-1 clean linear reads. With t wrong and f erased reports it uses d-1+2t+f reads whenever q is at least that length. All reads have the same order q, and the selecting physical primes may be distinct.

## The sharp obstruction

Take a yes vector consisting of s ones, and a no vector obtained by adding q on a different axis. Their cap costs are s and s+q; all additive order-q reports agree. Therefore q+s>N is necessary. The singleton example does not need any special structure of the rows.

## The matching compression

Divide the coordinates into two named groups of size s+1. Choose any surjective linear map over F_q whose kernel is the line spanned by v=(1,...,1,-1,...,-1). This leaves d-1 digits. Suppose a yes vector x and a no vector y agree on those digits. Then y-x=a v modulo q. If a=0, every new positive coordinate of y costs at least q, and y must have at least s+1 positive coordinates; thus its cost is at least q+s. If a is nonzero, let 1<=a<=q-1 represent it. There is a zero coordinate of x on each shore, forcing charges a and q-a in y. There are at least s other zero coordinates of x, all forcing a positive charge. Again y costs at least q+s. This proves separation. The compression intentionally retains a kernel; it need not decode dense inputs.

Use the d-1 field digits as polynomial coefficients and take d-1+2t+f distinct evaluations. Any two different digit words disagree in more than 2t+f reports, by the polynomial root bound. Odd-order Kummer selection supplies each linear row and can kill the nuisance primes. For fixed s,t,f and N growing, the number of reads is also minimal by the [smaller simplex packing bound](gilbreath-multiface-threshold-sparse-moment-exponent.md), since q may be chosen of order N.

## Weighted cap and tournament interpretation

If each physical weight is at least w, the same construction separates under any weighted cap strictly below w(q+s); it is sharp for equal weights. For the four-pin threshold s=1, the erased direction is precisely (1,1,-1,-1), a balanced 2|2 switch. A yes input cannot occupy both shore registers: at least one hole remains on each. A false alias must therefore pay complementary residues a and q-a, plus one further unit. This is the same reason the paired tournament collar retains more than the total number of occupied ports: the two named shores certify the complementary cost. These are wheel-phase decision bounds, not estimates for actual consecutive-prime runs.
