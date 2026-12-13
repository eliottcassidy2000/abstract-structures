# Finite-state trace versus extremal prime constellation

Three different projections of the prime/composite word govern A203069 double misses:

| Projection | Retains | Forgets |
|---|---|---|
| Greedy replay | Which primality labels influence a transition | All untested labels |
| Narrow prime-string geometry | Eleven occupied positions, minimal diameter, final two gaps | Reachability conditions outside the interval |
| Marked prime collar | A fixed prime core and two named exterior compositeness labels | The rest of the feed |

The last two entries are not equivalent. [The diameter classification](https://github.com/eliottcassidy2000/math/blob/0839c736ec840f07bd3d6ad88a9936f13aa75909/research/littlewood_a203069_extremal_double_six_constellations_20261213.md) gives two actual shortest patterns for eleven consecutive primes greater than eleven with final gaps 6,6 (diameter 42). One has no chance of passing the replay criterion; the other is the right core but needs both marked exterior sites composite. [The exact criterion](https://github.com/eliottcassidy2000/math/commit/26eb331f45cae4eb1102ee963081c6698f0d29eb) obtains that marked condition from a finite-state overapproximation strengthened by a modulus-13 obstruction.

**Transfer principle.** If an observable depends on a named exterior collar, a minimum-span motif census alone may miss it even at the sharp boundary. But a fixed number of forbidden extra-prime labels can be negligible in the predicted leading counting law: fixed-tuple upper-bound sieves suppress the collar exceptions one more power of log than the Hardy–Littlewood main term. Here exactly two local factors distinguish the core types and predict a 21/37 share for the double-miss type among the minimum-width strings. This is conditional as a frequency statement.

**Related obstruction.** [Packing multiple cores](https://github.com/eliottcassidy2000/abstract-structures/blob/2188722b2ce4e6154dc7e66b0eeece5998236826/matrix-tournament/a203069-double-miss-cluster-packing.md) requires retaining residue sets, not merely pairwise compatibility. A collection can fill an entire residue alphabet even when every pair leaves a residue free.
