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
