# Widths 27 and 127: exactly nine adaptive additions correct one wrong report

At the 151-site two-width cutoff, retain all width-27 and width-127 reports. For full reconstruction with at most one wrong answer, the exact number of additional adaptive interval queries in the worst case is **nine**, rather than the [78 fixed queries or previous adaptive upper bound of ten](https://github.com/eliottcassidy2000/math/blob/580064942937650d616fb029f7fa29d0457d71c2/research/gilbreath-two-width-cutoff-one-wrong-report-fixed-budget.md). This is a readout statement, not a prime-wall bound.

## Nine suffice

The initial prefix graph consists of two paths. Tracing step lengths 27 and 127 on sites 0 through 151 gives a 95-edge path A from 25 to 126 and a 55-edge path B from 26 to 125. Number B's vertices from 0 at 26. Join the first endpoints of A and B, then join the other endpoint of A to vertex 31 of B. The first cycle has exactly 95+31+2=128 edges. If its discrepancy is nonzero, the error is spent and seven binary-search queries suffice by the [series-class decoder](https://github.com/eliottcassidy2000/abstract-structures/blob/e9f10c6816ea41b08cd0a7dd7f36b69e27d53eda/abstract-concepts/gilbreath-adaptive-third-width-series-class.md).

If the first cycle is consistent, every edge of that cycle is reliable. Join the end of B to a vertex on the trusted cycle. The only candidates are now the 24 uncovered old edges on the B tail and the new edge, so at most five more binary queries suffice in that branch. The worst branch takes nine.

## Eight cannot suffice

The following barrier applies to any initial forest consisting of two paths, with m original edges, for full integer reconstruction. If K adaptive additions always suffice, then m≤2^(K−1)−1.

Run the strategy on a baseline honest row with sufficiently large, strictly increasing entries. Along that transcript, every original edge must eventually cease being a bridge. If one is still a bridge at the end, shifting the prefix values on one side by one changes only its report, so the transcript cannot reveal whether that edge was wrong. There must also be a query joining the two components. Write h for its index and j(e) for the first new query making an old edge e a nonbridge. Necessarily j(e)≠h.

For any fixed j, each edge with j(e)=j was a bridge on the path between the endpoints of query j just before it was made. Produce one alternative row per such edge by shifting the bridge shore toward the second endpoint of that query by one. Give the original edge its baseline report as the single corrupted answer. All earlier reports are identical and query j truthfully returns the same displaced value for every alternative. These shores are nested in path order. Therefore every future interval has at most two possible exact answers across these alternatives: its difference of two shore indicators is either zero or one fixed sign. The one corruption is already spent.

If j<h, the graph is still disconnected at detection. The other component has an unconstrained prefix offset, so reserve one additional query to connect it: before connecting, no within-component query depends on that offset; the first cross-component query can be answered identically for all still-live alternatives by choosing its offset against the queried endpoints. Afterwards all differences still take at most two values, since the new anchor converts any cross-component difference into a within-component difference from its anchor. Only shifts of size at most one are needed, so the increasing integer rows and their realization as adjacent minima remain valid. Thus group j contains at most 2^(K−j−1) edges if j<h, and at most 2^(K−j) otherwise.

Summing these capacities over j<h and j>h gives exactly 2^(K−1)−1. Here m=150. Eight gives capacity just 127; hence K≥9.
