# Disjoint top-anchored triangles are forced by interval connectivity

Start from the [two opposing staircases](gilbreath-causal-source-cones-and-opposite-staircase.md) and the [marked square-sum endpoints](../square-sum-endpoints/README.md). Use the left-aligned array of positive half-gaps starting at 3→5 with top index 0. A cell at index i and depth t names the closed integer interval [i,i+t]. A full top-anchored triangle with base [a,b] contains exactly the cells with intervals inside [a,b]; its tip is (a,b−a). This is the pictured dependency triangle, rather than a freely translated one-cell tile. Cell-disjoint triangles have disjoint integer bases. If physical tile outlines must not even touch, the condition is stronger; the obstruction below still applies.

## Exact finite and infinite criterion

Build the interval-overlap graph on orange cells, joining them when their ancestor intervals share a top index. Every orange interval must fit inside the base of its tile. Two overlapping orange intervals **must** go in the same tile, since otherwise that index would belong to both bases. Thus every connected component must be covered by one tile whose base contains the component hull. Distinct component hulls really are disjoint (a chain of intersecting intervals fills its hull). If each component has finite hull, the hull triangles are the unique inclusion-minimal disjoint cover, and any other disjoint cover has at least their total area. If a component is unbounded, no cover by finite disjoint full triangles exists. This is an exact statement for infinitely many cells; it assumes neither a finite band nor statistical independence.

For a linear safe wedge i≥κt, a hull triangle [a,b] lies inside iff a≥κ(b−a): as depth increases its leftmost index stays a, and the tip is its most restrictive cell. Strict clearance requires strict inequality (plus a chosen geometric margin if clearance is defined on closed cell boundaries). Thus finite hulls and separate hull inequalities are necessary and sufficient at the cell-coordinate level, with no search over candidate tilings.

## Actual consecutive primes already break the strict full-cone strengthening

The picture's two equality cells [21,28] and [24,32] overlap. Any disjoint cover must therefore include [21,32], whose tip (21,11) is beyond i≥3t. This is not just a matter of equality touching the boundary. Furthermore the consecutive-prime cell [31,35], also of height two, overlaps [24,32] and forces a base containing [21,35], with tip (21,14). Hence even a wedge with slope i≥κt for κ>3/2 fails for this model on the actual prime inputs. These three cells themselves all obey the weak triple-slope wedge; the problem is the merger. The first two are [known finite equality witnesses](https://github.com/eliottcassidy2000/math/blob/5a134146f325553c2c150c6b02e45236ee1e2a34/research/gilbreath_opposite_staircases_causal_source_exception_20261213.md). The third needs no primality conjecture.

A rescue must change the tiles or the boundary, not find a cleverer packing of identical full cones. One exact alternative is to keep the orange lineage parent as a port and allow seam cuts that partition a dependency cone into owned regions: do not claim a dependency consuming a shared top index requires the cover to contain all its cold ancestors. A fixed endpoint pair is analogous to a path-cover splice rather than a Hamilton count: it names what is actually joined. For colors, start by separating the three height-two cells by the instruction path, the owner, and the divisible/odd part of the residual sibling toll; residue classes alone leave their forced geometric merger untouched.

## Finite replay

```js
const ps=[];
for(let p=2;p<=500;p++) if(ps.every(q=>q*q>p||p%q!==0)) ps.push(p);
let a=ps.slice(2).map((p,i)=>(p-ps[i+1])/2);
const w=[[21,28],[24,32],[31,35]];
for(let t=0;t<=8;t++){
 for(const [i,j] of w) if(j-i===t && a[i]!==2) throw Error([i,j,a[i]]);
 a=a.slice(1).map((v,i)=>Math.abs(v-a[i]));
}
```

This rules out one literal cover strengthening, not Gilbreath, the actual orange-cell wedge, or other triangle orientations.

## Four colors that exactly decide an infinite seam

Between top indices k and k+1, call a cell crossing if its dependency interval contains both. The cut separates two disjoint hull triangles exactly if no crossing cell is orange. There is an exact local test that does not inspect the crossing magnitudes at all:

- Check the first bridge |a_k−a_(k+1)|≤1.
- At each subsequent layer, read the two *exterior* parents adjacent to the crossing region, wherever they exist. An exterior height v≥3 breaks the seam. Height 2 keeps it only if its adjacent crossing parent has parity one. Heights 0 and 1 keep it regardless of parity.
- Every interior crossing child has two crossing parents, and after previous layers have passed these are binary, so the child is automatically binary.

Thus record an exterior color in {0,1,2,≥3} and one adjacent crossing bit; the bit can be computed unconditionally by the Pascal parity rule directly from the top tape. For the one-sided infinite prime tape, simply omit a missing left exterior parent once that boundary hits index 0. The exact seam equivalence follows by induction: if a check fails, the first failure produces an actual orange crossing cell, while if it passes, the next whole crossing layer is binary. This is a finite-state *local* criterion with an infinite trace, not an automatic proof that such cuts occur.

The ports are adversarially asymmetric: height 2 is conditional contact, not a defect the same way height ≥3 is. One can combine this register with any odd-modulus guard, but a guard must certify the required color or bit at the *same* port. Discarding the physical port and keeping only a multiset of residues is not enough. For the literal triple-slope cover this criterion identifies precisely the cut locations a geometric proof would need to supply. In an infinite tail free of the finitely many known failures, the condition on consecutive hulls remains a≥3(b−a); finding enough cuts or sharpening the tile model is separate from verifying a particular seam.

## Square-sum and knight-tour transfer: mark the ports, not just a count

The picture's two points (21,7) and (24,8) are consecutive points on i=3t. Their right endpoints are 28 and 32, two consecutive multiples of four. Their cones share precisely [24,28], five top indices, so the successive tripling rails are not interchangeable. More generally consecutive boundary points at depths t,t+1 have bases [3t,4t] and [3t+3,4t+4], which overlap iff t≥3. This is why separating a tripling clock by residue alone cannot decouple its high branches.

In the square-sum graph, 15, 16, 17, 23 have respective downward contact sets {1,10}, {9}, {8}, {2,13}. At 15 the unique Hamilton path up to reversal has endpoints 8 and 9, and thus 16 extends its 9-end and 17 next extends its 8-end, by the same square label 25. The size-23 contact set instead has labels 25 and 36, two different ports; their contact count alone says nothing about whether it continues a given path. This is the part of the comparison that transfers: a read must say which earlier port is still exposed, not just how many contacts there are. For a knight-tour style seam, record the two named endpoints of a path fragment and splice only on legal contacts with no repeated cell. For a Gilbreath tile seam the four-color test above plays the corresponding role; neither comparison is a graph isomorphism.

The 1/8-wedge symmetry may index comparison types but is not a lawful quotient of the marked seam. It is possible to reflect an unoriented pair and retain its residue class while exchanging the exterior height-two parent with the crossing parent. The exact update pays different tolls at the two ports. Use a canonical representative plus a side mark, just as the Collatz bookkeeping retains a valuation along with an odd branch; no transfer of Collatz drift is assumed.

[Private pins sharing public colors](https://github.com/eliottcassidy2000/math/commit/773cbcf854f1e2910d7519df31699ad15866ea62) gives an exact alternative to disjoint hulls. A cone's valid private pins hit all wheel-admissible binary completions of the public residue tape; disjoint choices on the infinite array are equivalent to choices on every finite subfamily (in the singleton regime, finite Hall tests). On the four marked prime cones, neither parity nor mod-three alone allows disjoint pins, while their join modulo six uses just one pin. This does not move the original orange cells off any line they touch.

[Actual cross-owner counterexample and repair](https://github.com/eliottcassidy2000/math/commit/55605fa26c552026c9c81df09d5bd9f9d056d39f): two depth-two cones with different owners both need source index 60 under shared mod-six colors. Publishing one extra bit there is necessary and sufficient for the pair. The one-pin positive example still works after adding the fourth near-boundary clique member, so that finite experiment and the global obstruction do not conflict.

[Public seam cost on a bounded-depth strip](https://github.com/eliottcassidy2000/math/commit/2968d20e6cae9f06d0a53d75f40b6e6676cbfe07): an exact rolling register retains each active site's first read-owner or its public status. In 8,192 actual half-gaps, the eligible depth-two certificates require 36 shared bits with larger-parent owners (73 without owner coalescing). An explicit admissible six-prime motif would force an unbounded total budget under Dickson; the replay and finite lower bounds are unconditional.

[Cyclic Hall budgets and holey menus](https://github.com/eliottcassidy2000/math/commit/67fc3ad0e9ccbdfc1e03554a374e4398bb12e32e): connected circular menus give a polynomial exact weighted broadcast, cutting at one paid anchor. In the unit case the packing bound has gap at most one, sharply. Two separated alternatives realize minimum vertex cover; weighted connected menus on a star can realize it as well. These scope tests concern the shape of each candidate menu, not its interval hull.
