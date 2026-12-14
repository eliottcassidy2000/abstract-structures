# Local seam polytopes add across wheel blocks

For the (6,6) prefix motif, [the complete frontier](https://github.com/eliottcassidy2000/math/commit/1e14e123bf76d335cf5249163dec11b6a3d368b8) treats absolute untouched-seam density and selected-head density as separate axes. The 39-unit break between eight-head blocks removes all cross-block constraints and rewards. Thus the upper hull is a sum of finite local hulls. On wheels through 11 and beyond there are only three slopes: 2/3, 1/2 and 0.

Keeping a maximal *fraction* of seams (2/3) costs mean span of order log^9 y; maximizing *absolute* untouched density first costs order log^6 y; minimizing mean span costs order log^3 y and can still attain that same absolute density. On the wheel through 11 the count vertices after the origin are (21,14), (33,20), (41,20). The rare CRT events governing the two positive slopes are the 9-offset untouched triples and 6-offset untouched pairs, respectively.

This extends the [minimum-span tie classification](https://github.com/eliottcassidy2000/math/commit/5d505cbbc46f89507440d9761e58b5290ca272f0). It prices wheel tapes with no fixed raw cap and does not realize consecutive primes.
