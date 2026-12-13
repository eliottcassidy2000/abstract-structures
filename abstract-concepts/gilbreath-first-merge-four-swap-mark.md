# The first merge mark fixes the two-driver swap radius

Start from the [chronology repair radius](gilbreath-chronology-min-cost-height-and-repair-radius.md) and the [largest-last extremum](gilbreath-largest-last-mark-and-worst-chronology.md). Neither distinguishes the shape of a two-hot feasible region on its own.

- **Carrier:** a full same-parity height shelf, then its common continuation. Its first genuine collapse is a fold of two heights two apart, which names height 1. Entering a later suffix at an arbitrary common height discards that mark.
- **Move and read:** put i unit ticks before the first hot letter and j before the second. The swap charge is Manhattan distance on 0≤i≤j≤n. The even binary success region is the union of two explicit wedges after marking the parity of i.
- **Sharp consequence:** from the first merge, a repairable apex of 2 with two remaining hot letters can be repaired in at most four exchanges; 2 and 4 with three units need all four. With three hot letters unbounded radii are known. A later restart at height n can already require 2n exchanges with just two hot letters.
- **Scope:** zeros are omitted at no charge here, hot order is fixed, and “repair” means a hypothetical permutation, not a legal edit of a prime cone.

[Proof and 222,860 exact checks on main](https://github.com/eliottcassidy2000/math/commit/3a0d9f316346cf8cb9d40290f83aaf68736b46b5).
