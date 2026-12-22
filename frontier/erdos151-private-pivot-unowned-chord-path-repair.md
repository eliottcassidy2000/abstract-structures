# Unowned-chord path repair for degree-nine private-pivot cores

## Statement and scope

Drop the satisfiable-ownership assumption from Theorem C of the [noncanonical cycle-core paper](https://github.com/eliottcassidy2000/math/blob/d24db5a7b418ddb89719b17e4d005007b03c3e80/research/nemenyi-erdos151-noncanonical-cycle-core-extra-chord-ownership-2sat.md). Under that paper's core hypotheses (a simple K4-free graph of maximum degree at most nine; selected interaction cycles noncentered or wheels of length at least six; globally private designated pivots; induced core has precisely the specified triangles), every legal exterior coloring extends. There is no page cap and no restriction on additional induced edges that participate in no triangle within the core. This is a reduction for those cores, not a proof of Erdős #151.

## From local bad combinations to paths

Retain the paper's fixed ownership of cycle edges. A rim or an additional chord receiving an exterior page sees a demand on its own bit only when the two exterior spoke bits agree. If it is charged to one endpoint, equalizing the spokes to all its receivers at that endpoint ensures the demands cannot conflict. Edges with at most one exterior receiver do not require any charge.

The only locally forbidden charge combinations are exactly the paper's four-site pair/triple exception: P={w,x}, T={w,y,z} are independent groups, the frozen link has the two edges xy and xz with opposite colors, and the other four potential edges among these four sites are absent. The two groups cannot both be equalized. For a center with one extra chord this gives a unit that forbids owning the extra chord (the other group is already owned by the fixed cycle rule). For a foot with two extra chords this gives the condition that it may own at most one. Every other site is unrestricted in its extra-chord ownership.

Consider only the extra chords that require a charge. Whenever exactly one endpoint is restricted, assign the chord to the unrestricted endpoint; when neither is restricted assign arbitrarily. The remaining graph on restricted endpoints has degrees at most two. A unit endpoint is allowed indegree zero; other endpoints are allowed indegree at most one (orient toward the owner). A cycle can be oriented cyclically. A path with at most one unit endpoint can be oriented away from it, or arbitrarily from one end when there is no unit. The only remaining components are paths with two unit endpoints. For each such path choose one edge, leave it unowned, and orient the two remaining pieces away from their respective original unit ends. Every endpoint of the unowned edge is now required to equalize its other group, either a fixed retained group at an original unit endpoint or the other chord group, which is charged to that endpoint after orienting away from the outside end.

## Physical repair at the unowned edge

At each endpoint use the exact pair/triple local table, naming the two differently colored edges according to their actual frozen colors. The receiver set of the unowned chord is the same at its two endpoints, even if the common site w has a different name in the two local charts.

- If its receiver set is a pair P, equalize the other group T. The two opposite frozen colors force x=1-w. Either phase on the named pair is possible. Choose opposite phases between the two endpoints. Every page of the unowned edge now has opposite spokes, so none requests a color.
- If its receiver set is a triple T, equalize the other group P. There are at least two permissible words with exactly one 1 on T: choose w=x=1 and set y=z=0, or choose w=x=0 and put the single 1 at the one of y,z attached to x by the frozen zero edge. The two singleton positions are distinct. Choose different singleton positions at the two endpoints. No page sees 11, so the demands on the unowned edge agree.

The local repairs are independent between different path components because their core vertices are distinct. A shared exterior receiver does not identify its spokes to different core vertices. All other exterior-link conditions are met using the original local coloring lemmas. Assign every retained edge and every extra chord to satisfy its agreeing demands, then complete each core triangle through its globally private pivot. This works for every legal frozen exterior coloring.

There are 160 combinations of local overlap labels and opposite frozen signs across a deleted pair/triple edge; brute force through the four spoke variables at each end verifies the two phase prescriptions. The proof above does not require a census of hosts.

## Structure dictionary

Object: the exposed extra-chord graph of a physical triangle core. Observer: equality-only owner orientation. Lost information: a nonconstant pair can carry either phase; a triple can carry either of two singleton positions. The first failure of the observer is a path with two zero-capacity ends, not a failure of NAE extension. One named unowned chord restores the information.

Historical comparisons: [endpoint-margin and ownership audit](https://github.com/eliottcassidy2000/math/commit/455ba57a2ba7badaf2f49cb9add43040c5512191), [star-group base path](https://github.com/eliottcassidy2000/math/commit/6b6c7e43cee4043169624bd9fd5257d06c31839c), and [sum-free branch dichotomy](https://github.com/eliottcassidy2000/math/commit/7772e673453688066d38f677918eb20bd98ab403).
