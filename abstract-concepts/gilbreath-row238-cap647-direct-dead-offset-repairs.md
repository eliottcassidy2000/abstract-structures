# Cap 647: all 304 direct repairs of offset 3796 fail

In the row-238 [two-bank cap-647 shell](https://github.com/eliottcassidy2000/math/blob/54d7d55d14261def177ddc70d97d11ea8bbe8330/research/weil-gilbreath-row238-cap647-fifth-outside-phase-forced.md), there are six four-phase assignments that touch eleven of the fifteen obligation groups. All six leave 3796 unreadable. Take those six assignments, preserve all four outside phases of each, and require that a fifth outside phase directly cover 3796. None works with four singleton guards.

The respective counts of legal fifth phases are 51,50,51,51,50,51. Treat the nine listed non-singleton cores as disjoint. If a site is covered by the selected outside phases or a surviving common phase, drop it. Next set aside all sites with no surviving old option; each costs one singleton. On each core's remaining sites, test simultaneous satisfiability against the surviving old options. Each failed core costs one further distinct singleton. This is a lower bound; passing the test would not be a fence.

| Four-phase assignment in source order | Certified lower-bound histogram (bound: count) |
|---:|---|
| 1 | 8:32, 9:12, 10:7 |
| 2 | 5:1, 6:29, 7:14, 8:5, 9:1 |
| 3 | 5:29, 6:15, 7:6, 8:1 |
| 4 | 7:31, 8:12, 9:8 |
| 5 | 7:30, 8:13, 9:7 |
| 6 | 6:29, 7:13, 8:9 |

To replay, use Q,U,common,options,cores,extra from the pinned sources linked in the cap-647 note. Keep p<=647 or p=809. Take each original four-phase row A, and for each available p not in A test r=3796 mod p if r is neither a mark residue nor one of p's old phases. Set A[p]=r and remove p's old phases. For each site not covered by A or a surviving common class, form the clause of its surviving old phase literals. Count every empty clause once and remove it. On each of the nine cores run the following exact recursion on its remaining clauses, where phase literals are numbered in complementary pairs:

    def sat(C):
        if not C: return True
        return any(sat([tuple(x for x in d if x != (t ^ 1))
                        for d in C if t not in d])
                   for t in min(C, key=len))

Then record the empty-clause count plus the number of unsatisfiable remaining cores. A completion cannot use one singleton to pay both an empty clause and a conflict among the remaining sites. This doesn't rule out a different fifth-phase mechanism such as freeing a singleton for 3796, a five-phase set without one of the six four-phase subsets, or cap 647 itself. It gives no guarantee of primality of the marked positions.
