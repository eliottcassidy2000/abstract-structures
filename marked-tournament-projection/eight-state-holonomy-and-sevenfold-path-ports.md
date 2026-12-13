# Eight-state holonomy versus a sevenfold Hamiltonian-path port

The [eight-state optimal orbit](https://github.com/eliottcassidy2000/math/blob/b7d86340f97f7462c21e2c2be9e7bdf8f086bb72/research/horned_exterior_minimal_tournament_state_orbit_20261213.md) concerns **the relabeling action of a finite perfect image of the horned exterior group**, not arbitrary relabelings. Seven Fano labels carry a Paley tournament with 189 Hamiltonian paths. The translations act freely on paths, with 27 paths starting at each label, but this is not a sevenfold substitution for arbitrary path sets. Moving all labels transports paths bijectively and preserves the count. To change the count we need a marked port, not substitution of the orbit size or vertex count.

## A physical sevenfold compiler, on one full exponential rail

Given a rooted tournament (B,a), adjoin a transitive ordered set of t clones. Give every clone a single outgoing contact to a, losing to every other vertex of B. Write H for the path count of B, E for the number of B paths ending at a, and D for the path count of B−a. Let M count pairs of directed paths (U,V) in B covering B without overlap, where V starts at a and has at least two vertices. Then for t≥1:
    
    H(B with t clones) = (H−E) + D + M(2^t−1).
    
A path visiting clones only at the end contributes H−E. A single initial run followed by a contributes the B paths starting at a, which are included in M when |B|≥2. A run before a and a trailing run require that the trailing predecessor is not a: write V for the part after the first run, U for the part before it. The first run can be any nonempty subset of clones in order; the remaining clones must go at the end in order. There is one exception, when V consists only of a: it cannot have a trailing clone, so it contributes D, with all clones in its single run. In the definition of M, U is allowed to be empty (V nonempty), to include initial runs on full B paths. These cases are disjoint because the only exit from clones is the unique a.

For reproducibility take lower-to-upper arc bits in lexicographic pair order, least significant bit first; a zero reverses that pair. The following are the full port signatures.

| Core (order, mask, root) | H | E | D | M | Extended H |
| --- | ---: | ---: | ---: | ---: | ---: |
| (4, 4, 2) | 5 | 1 | 3 | 6 | 1+6·2^t |
| (6, 344, 3) | 43 | 9 | 15 | 42 | 7+42·2^t |

The signatures give a path-set bijection: for each specific nonempty clone subset rank the 42 port pairs as seven copies of the six; separately rank the 49 exceptional paths as seven copies of seven. Thus the p and 7p boards share an actual address on the clone subset, not just an equality of totals. Already t=1 gives (13,91), using orders 5 and 7. Next are (25,175), (49,343), (97,679). This gives infinitely many pairs of odd totals (no assertion of infinitely many primes), not coverage of arbitrary odd integers. For an arbitrary p, the target is a compiler on marked path languages that scales *each* port, not merely H.

A simple replay is to sum over subsets containing a: for each set V with size at least two, multiply the count of paths on V starting at a by the count of paths on its complement (empty path counted once). This computes M. The usual endpoint subset recurrence computes all four entries.

## The quintic test: ordered returns, not degree five alone

Alexander’s compact-stage exhaustion sends each parent meridian to an ordered child commutator; see [Hatcher’s calculation](https://pi.math.cornell.edu/~hatcher/AT/AT-doublepage.pdf#page=90). Any perfect image in S4 is trivial; at degree five the first possible image is A5. This is the same obstruction to a solvable series that underlies the generic quintic, and the same A5 that [Klein uses as the icosahedral rotation group](https://books.google.com/books?id=pnEGAQAAIAAJ). It says nothing about a quintic without checking its monodromy.

Our golden transfer quintic D5(x)=x^5−5x^3+5x belongs on the *control* side. Put x=z+z⁻¹; then D5(x)=z⁵+z⁻⁵. The generic equation D5(x)=u reduces to solving a quadratic in z⁵, followed by a fifth root. The generic complex monodromy is dihedral of order ten: the five roots are ζⁱz+ζ⁻ⁱz⁻¹, and rotation and inversion generate the action (equivalently the extension C(z)/C(z⁵+z⁻⁵) is dihedral). Its commutator subgroup is C5 and the next commutator subgroup is trivial, so a two-level horn return cannot survive with transports restricted to this group. Keeping only the golden trace does not import icosahedral monodromy. Conversely the eight-state optimal Paley action uses GL(3,2), simple of order 168, not A5. This isolates two useful representations of noncommutative attachment, and two independent costs: number of observable board states and the count carried by each port.
