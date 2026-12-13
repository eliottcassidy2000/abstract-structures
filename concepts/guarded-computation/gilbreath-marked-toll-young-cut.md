# Marked parity routes: a signed Young-area theorem

Start with the [causal source cone](gilbreath-causal-source-cones-and-opposite-staircase.md) and [zero/one-toll Young boundary](https://github.com/eliottcassidy2000/math/commit/69cdaba1b3d0a97e863d8165d7a8bd90cffd25d7). In a Gilbreath cone reduced mod 2 fix both apex and source. Endpoints may be removed in either order. A move from parity p to q pays the sibling parity p XOR q. This prices the parity relaxation; actual smaller-parent values can be larger.

Consider an elementary square in the endpoint-removal coordinates. Let p,s be its first and last parities, with intermediate parities q and q′. Pascal gives q⊕q′=p. If p=0 the two middle parities agree, so the toll along either route is equal. If p=1 and s=0 both routes pay one. If p=s=1 the odd midpoint route pays zero and the even midpoint route pays two. Thus swapping neighboring opposite endpoint removals changes the toll by 0 or ±2, with nonzero cost precisely at an odd-to-odd diamond. This is the discrete curl; it is independent of the rest of the route.

## Exact consequence: no holes in a marked toll spectrum

The graph of fixed-endpoint routes is connected by adjacent swaps of unlike moves. Every route has the same toll parity (apex parity XOR source parity); swaps change toll by at most two. Therefore for each **specified source** the possible parity tolls fill a whole step-two interval between the minimum and maximum. This is stronger than the unmarked observation that some source is cheap. It does not say that any of these tolls is attained by a larger-actual-parent route.

## Both extrema from one signed Young diagram

If the endpoint displacements are a and b, keep the a×b rectangle of possible swaps. Routes correspond to order ideals of that rectangular box (reverse one coordinate if drawing the opposite diagonal). Start from the empty ideal; entering one box exchanges two adjacent moves. Give the box weight half the toll change for that exchange, with the sign taken in the direction of adding the box. Then
```
toll(route) = toll(empty-ideal route) + 2 * sum_{box in ideal} weight(box).
```
Add the boxes in any legal order to prove the formula. Boxes of weight zero carry only the order constraint. For the maximum, send a source arc of capacity w to each positive box and send each negative box to a sink with capacity −w; impose downward closure by arrows of capacity larger than total absolute weight from each box to its immediate predecessors. The source side of a minimum cut is precisely a maximum-weight order ideal. Reverse the signs for the minimum. Ordinary shortest/longest-path DP also computes the extremes; the closure form exhibits the relation with signed cuts, and extends immediately to extra implications between boxes that still describe allowed route orders.

This turns the perpendicular staircase into an exact per-source comparison budget. It records which odd diamonds can compensate one another rather than picking a fresh cheapest source in each row. The route swaps also give a sharp finite check for integer proofs: certify the source and pay this parity minimum first, then account separately for any additional integer toll.
