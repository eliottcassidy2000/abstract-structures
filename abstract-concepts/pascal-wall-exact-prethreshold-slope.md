# The exact cooling slope just before the dyadic threshold

Use the [minimum-cycle formulation](https://github.com/eliottcassidy2000/math/commit/e1829b2aa870fa187ae2434d356561aad6490a32), [Ramanujan's interior-hole pairing](https://github.com/eliottcassidy2000/abstract-structures/commit/34ab4eea1704c6cc865d68d18425f9c976fb4cc9), and the [closed dyadic threshold](pascal-wall-maximal-slope-exact-threshold.md).

Let H be a power of two with H<d≤2H, and let g be one plus the maximum allowed zero run in the binary wall. In the whole strip
```
H/2 ≤ g < 2H−d+1,
```
the exact worst asymptotic slope is Λ(d,g)=H+g−1. The best rate in this range is driven by rank H−1, not the largest available rank d−1.

**Proof.** All ranks j<H have maximum possible impulse spacing j+g. Rank H−1 achieves H+g−1: its Pascal packet has no internal zero, and periodic impulses at that spacing leave exactly g−1 exterior zeros.

For H≤j≤d−1 write j=H+a. The central Pascal hole occupies positions a+1 through H−1. It contains at least g positions because j+g≤2H−1. Look at the first g such positions above an impulse. A previous impulse at distance greater than H−1 cannot reach the first one: its packet ends before a+1. A following impulse at distance greater than H−1 starts beyond the whole g-block, since its last position is a+g≤H−1. If both neighbors were so far away, the entire g-block would be zero. So the impulse spacings greater than H−1 cannot be consecutive. Every spacing is at most j+g≤2H−1, and the cycle mean is thus at most (3H−2)/2. This is at most H+g−1 in the specified range, proving the equality without any transfer enumeration.

**Jump.** If H<d≤3H/2, take g₀=2H−d+1, the first full-slope gap allowance. Then Λ(d,g₀−1)=3H−d−1, while Λ(d,g₀)=2H. Increasing the allowed zero run by one raises the worst coefficient by exactly d−H+1. At d=6 the jump is 5→8; at d=192 it is 191→256. Choosing d=3H/2 shows the one-step jumps grow without bound. This concerns an imposed binary wall, not the existence of such walls for consecutive primes.
