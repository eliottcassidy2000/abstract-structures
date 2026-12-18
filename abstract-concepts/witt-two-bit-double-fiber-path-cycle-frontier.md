# Every odd distance-two cycle needs exactly two singleton fibers

Consider the [two-bit domino lift](https://github.com/eliottcassidy2000/absolute-shtuka/blob/91b2a3353352324353153406afc29ee11ddc5c03/sources/split-witt-two-coordinate-double-fiber-domino-descent.md) of a fixed binary base support with no distance-one pair. Require a nonempty one- or two-center fiber at each base word. Suppose the graph whose edges are base distance-two pairs is a disjoint union of paths and cycles. Then the exact condition is:
- Paths and even cycles allow arbitrary sets of doubled fibers.
- On an odd cycle, **at least two fibers must be singletons**, and any two prescribed positions work, adjacent or not.

Thus if the support has v words and c_odd odd cycles, it admits exactly 2v−2c_odd children at the maximum. Contacts are internal to each doubled fiber; the singleton fibers are the isolated marks. At the maximum there are exactly 2c_odd marks. This gives an exact lift budget for degree-two constraint graphs, not for arbitrary supports.

## Proof

Use the four suffix labels as a square. A double fiber occupies a domino, and an edge of the constraint graph demands disjoint suffix sets. Thus neighboring doubles have complementary parallel dominoes. A path or even cycle can alternate complementary dominoes everywhere. Converting any desired subset to singletons only relaxes all constraints.

An odd cycle cannot alternate with all doubles. Removing just one double leaves a path with an even number of doubled vertices; its end dominoes are complementary and exhaust every possible suffix for the singleton.

If the two designated singletons are adjacent, the remaining doubles form a path with an odd number of vertices, so its end dominoes are equal. The two singletons can use the two different labels in the other domino. This includes the triangle. If the two designated singletons are not adjacent, the remaining doubles form two nonempty paths. Use horizontal alternating dominoes on one path and vertical alternating dominoes on the other. At each singleton the forbidden dominoes from its neighbors cross and cover exactly three labels, leaving one. The two singletons are not adjacent, so they need not take different labels. This proves feasibility for every placement of the two. Additional singleton conversions again preserve feasibility.

This exhibits the role of the second domino orientation: a nonadjacent pair of singletons need not repair an odd cycle if all double fibers are artificially restricted to parallel dominoes. Allowing both orientations removes that obstruction without changing the exact number of singleton sites. This is a local finite lift, not arithmetic gluing.
