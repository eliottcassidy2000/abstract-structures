# Greedy prime vetoes versus a structured seam reset

**Number theory.** A203069 takes the least unused number making an odd composite sum. An exact forward state remembers a 17-position occupancy window, the previous displacement, a mod-105 clock, and the status already assigned to repeated candidate sums. The 4,826 reachable states prove the sharp displacement and jump bounds 8 and 11 and the sharp maximum of four live holes at any cut, not merely a long prefix. A prime-free run resets the parity queues; an isolated prime gives a two-step transposition across one intervening point. A fixed-gap upper-bound sieve shows that almost all displaced positions are of this kind: the count through N is 2*pi(2N)+O(N/log²N).

**Seam.** Retain whether a 32-row half is an exact eight-fiber minimizer, not just its error count. The crossing equality class is one common translation of the fiber labels. It identifies all 64-row minimizers at 224 errors and gives a next possible count of at least 232. This gap propagates to an unrestricted 128-row bracket of 944–960 via the positive excess code.

**Precise limit of the comparison.** A finite state memory can expose compatibility that counts omit, but a prime veto is not a failed tournament comparison. There is no transfer of the numerical constants 8 or 11 into the repair lower bound; the transfer is methodological. The number-theoretic reset really follows from the order, while the seam reset is a statement about the marked quotient and crossing identity.

- [A203069 proof and certificate](https://github.com/eliottcassidy2000/math/commit/dad3912ed2fce5806c8c57acf83aa84d4f3203f2)
- [Unrestricted 64-row classification and the next-scale gap](https://github.com/eliottcassidy2000/math/commit/be9986b2becbde3f51dee9f00f707e3866c4ae27)
