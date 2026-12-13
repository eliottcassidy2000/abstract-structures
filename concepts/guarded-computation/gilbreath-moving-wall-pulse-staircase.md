# One wall pulse lowers an entire staircase

Inputs: [causal source and opposite staircase](gilbreath-causal-source-cones-and-opposite-staircase.md), [dyadic strip rigidity](https://github.com/eliottcassidy2000/math/commit/5b170ee0cf7863d5eb301cf04ea44e3dbb92b305), and [walls with holes](https://github.com/eliottcassidy2000/math/commit/620d652bf702ac59e93de2bbac27621f61587e37). In the owner's figure, black/white cells are binary, orange cells have height at least two. A right cut need not be a solid wall: a chain of isolated certified ones on it suffices.

**Pulse lemma.** On columns 0,...,d, use x_i(t+1)=|x_i(t)-x_(i+1)(t)| for i<d and a prescribed binary trace at d. If all interior values at time s are at most h≥2 and x_d(s)=1, then
```
x_i(t) ≤ h−1 for every t ≥ s+d−i, 0≤i<d.
```
Indeed the largest possible apex of a nonnegative h-capped finite triangle forces its entire initial interval to take values in {0,h}. To see this, an apex h forces its parents to be {0,h}; more generally, any child row in {0,h} with at least one h forces its whole parent row into {0,h}, propagating equality past adjacent zero differences. The cone from (i,s+d−i) spans i..d at time s, so sees the wall pulse 1 and cannot achieve h. These first low cells lie on a perpendicular diagonal. To show the new cap persists behind it, induct from right to left: the right parent has already dropped at the preceding time when needed, and the left parent in the same column stays below h by forward induction. Future wall values are binary.

**Pulse packing.** Starting from a cap M at t=0, find M−1 wall ones at times s_1<...<s_(M−1), separated by at least d. Each new pulse starts with a uniform cap one unit lower, so column 0 is binary at s_(M−1)+d and remains binary. Greedily taking the first eligible pulse minimizes this finishing time among such schedules. If there are at most R consecutive wall zeros, s_1≤R and s_(j+1)≤s_j+d+R. The settling time is at most
```
(M−1)(d+R)
```
instead of (M−1)[d(R+1)+d(d−1)/2]. This is exact for d=1 (take periodic pulses separated by R+1), and for R=0 at dyadic widths (the constant-wall impulse).

**Sharper overlap / Collatz-style budget.** Do not reserve a full width for retiring a point closer to the wall. The same argument localized to the suffix shows a bound (M−1)(d−i+R) at each i, by using a different pulse schedule there. For a certified corridor beginning in row a and ending at column j, the schedule for column i<j settles it by a+s_(M−1)+(j−i), where successive selected pulses are j−i apart and s is counted from a. In particular the cone reaches the proposed boundary t=floor(i/3) with no descendants at larger times if this finishing time is at most floor(i/3)+1. The integer toll is one height tier per eligible pulse; no sign-code surrogates are needed to count it.

**Prime proof burden.** This is a stronger marked-staircase estimate, not global confinement or a proof of Gilbreath. The actual array must supply a stable binary right trace and enough pulses early enough (or suitable local corridor replacements). The state we would need from the prime tape is now a bounded-gap schedule of pulses on a certified trace, not a column of permanent ones.

## Sharpness at every width via a Pascal preimage

Let g(d) be the largest number of intervening zeros between consecutive nonzero coefficients of (1+z)^(d−1) over F2, taking g(1)=0. Whenever R≥g(d), the bound (M−1)(d+R) is sharp for every M≥2.

Set L=d+R. Give the wall the generating series W(z)=z^R(1+z)^(d−1)/(1+z^L) over F2, and start with (M,0,...,0) in the d interior columns. The wall signal consists of disjoint Pascal packets placed L ticks apart: first and last nonzero sites of a packet are at offsets R and R+d−1. Its initial zeros and inter-packet zeros number R, while interior gaps are at most g(d). The d−1 initially zero columns to the right of the tall site are binary for all time. Their input-output rule is exact XOR; each column contributes z/(1+z) to the time generating function. Thus the immediate neighbor of the tall site has series z^(R+d−1)/(1+z^L), giving exactly one decrement at each tick L,2L,3L,... up to retirement. This also works when d=1, with the wall itself as that neighbor.

For a quick example, width 3 uses (1+z)^2=1+z^2, with g(3)=1. A wall with at most one consecutive zero can therefore force 4(M−1) ticks, even though the constant wall at width 3 settles faster. For dyadic d every coefficient is nonzero, so g(d)=0. In general if the set bits of d−1 are b_1<...<b_k, then the largest spacing between consecutive nonzero exponents is max_j(2^(b_j)−Σ_(i<j)2^(b_i)), by sorting the subset sums. Subtract one to obtain g(d) (for k>0). This identifies exactly how much room a padded wall must have for this sharpness construction, with no claim that smaller R prevents other extremizers.
