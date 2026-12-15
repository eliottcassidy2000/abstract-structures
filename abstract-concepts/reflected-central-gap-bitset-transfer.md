# Reflected central-gap overlap as a bitset intersection

The carrier is a table indexed by height residues v. Row F[v] contains all ending-label residues of a rising half tent. This is a joint state table for the whole wheel, not one table per prime. The move of size j takes the union of rows v−j and v+j, rotates by 2v, and intersects the unit mask. The two halves share a central gap. Their terminal label pair is t and 2v−t at the same v. Because all frontiers are invariant under simultaneous negation of height and label, this test is exactly F[v] intersected with row F[−v] rotated by 2v.

The steps repeat with the wheel modulus P. Once full frontiers agree at the same phase, all later intersections repeat exactly. Equal cardinalities are not enough. For the [power-of-three tent replay](https://github.com/eliottcassidy2000/each-problem/commit/d226846c170f324f731564dec978ef5358690a3d), full equality at steps 5005 and 10010 closes the all-width joint test. The missing factor 3 is inactive: choose the actual first gap zero mod 3 and actual entrance nonzero mod 3 before CRT. The method does not synchronize an entrance across widths or produce primes.

Related: [minimum-span shape dictionary](wheel-scale-lower-envelope-shape-basis.md), [separate prime realization guard](dickson-consecutive-prime-packet-crt-guards.md).
