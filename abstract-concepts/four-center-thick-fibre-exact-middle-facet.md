# Exact equality on the middle four-center thick-fibre facet

**Result.** In a simple tripartite graph with class sizes `(4,b,c)`, require every edge to belong to one or two triangles. When `b>0`, the bound `e ≤ 9b+2c` is attained exactly for the following finite-width integer intervals. For `b<4` there is no equality. Write `b=4q+r`, `0≤r<4`. For `q≥1`, the interval is
```
L ≤ c ≤ 12q+r(r−1),
L = 12                         if q=1,
L = 6q+r(7−r)/2                if q≥2.
```
For `b=0`, equality holds only at `c=0`. For example `b=9` has continuous middle region `13.5≤c≤27` but integer equality exactly for `15≤c≤24`. The general labelled-degree method detects this, but the facet itself has an elementary closed form, with no search or asymptotics.

## Equality forces specific marked types

Use the local charge certificate for `9b+2c` in the [all-ratio card](https://github.com/eliottcassidy2000/abstract-structures/blob/b077cd3fb6794676ed1fcda62539037390ed7b23/abstract-concepts/thick-fibre-all-ratio-profile-polytope.md). An isolated vertex has strict slack. Checking the four B charge rows, only size three can achieve the full price 9 (the other size rows pay at most 4, 22/3 and 8). Equality there requires six single-page contacts, two on each center spoke; the double-page price is strictly below twice the single-page price. For a size-three B and single-page contact, the opposing type has size at most two, and equality in the contact bound forces size two (size one pays an extra half). Every C vertex must participate, so this describes every C type.

Write `b_i` for B vertices missing center `i`, and `c_ij` for C vertices with pair `{i,j}`. A B vertex of type `i` has exactly two distinct neighbors of each C type `{i,j}`, for `j≠i`. A C vertex of pair type has one or two B neighbors of each missing-center type `i,j`, since these two sets supply opposite center spokes. In particular, if any B type exists, all four exist. Counting each simple bipartite piece forces
```
max(2,b_i,b_j) ≤ c_ij ≤ 2 min(b_i,b_j).
```

## Exact simple realization and elimination

The six interval constraints, together with the two shore sums, are sufficient. Between B type `i` and C pair `{i,j}`, give the B copies the consecutive pairs of positions `(0,1),(2,3),…` on the cyclic list of the `c_ij` C copies. Each B copy hits two distinct C copies and each C copy is hit once or twice. Independently perform this for B type `j`. Every BC contact now has one page. Every B spoke has two pages and every C spoke one or two, so the graph meets the cap and reaches the bound.

The sum of lower endpoints is a symmetric convex function of the four `b_i`; the sum of upper endpoints is symmetric concave. Moving one unit from a larger coordinate to a smaller one when they differ by at least two is a convex combination of the old vector and its transposition: it cannot raise the lower sum or lower the upper sum. Thus one balanced choice optimizes **both** endpoints. For that choice `r` sizes equal `q+1` and the other sizes equal `q`. Each pair interval is nonempty. The set of sums of six integer intervals is the entire integer interval between their summed endpoints, giving the display. Independently checked those two endpoints over all positive four-part compositions through `b=50`.

**Transfer and limit.** The [exact graphical-profile method](https://github.com/eliottcassidy2000/math/blob/70a82b13068978bd26541eea1c25023fb2e24ba6/research/erdos600_exact_fibre_profiles_and_periodic_rounding_20261213.md) stores all labelled degrees. On this equality face, tight prices reduce those lists to the six edges of a marked `K_4`: the exact integer obstruction is the simple two-neighbor condition and the common four type counts, not a fractional mass defect. This classifies one local equality face, not the shared allocation across a general Erdős #600 host.
