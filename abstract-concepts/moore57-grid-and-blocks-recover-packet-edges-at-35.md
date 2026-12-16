# Named pair grid and five-blocks recover packet contacts at e≥30

**Conditional on a 90-site mod-five equality word.** Fix only the induced graph H on its named 45×45 two-packet grid and the named five-anchor blocks on each sign. If the common number e of same-sign five-packet edges on each sign is at least 30, these data fix all incidence between the grid and the five-packets, and all five-packet edges. In particular the whole five-packet graph and its two coordinate margins can both be omitted from the input. This is a uniqueness claim among admissible Moore-57 extensions, not an existence claim. The first argument proves 35; the last section proves 30.

The question came from [the fixed-packet-graph reconstruction](https://github.com/eliottcassidy2000/math/blob/eddf8df5747bcb625686c207c91ceb399bc2f2a7/research/moore57-support90-pair-grid-freezes-packet-incidence.md), which works at e≥27 with stronger input. The previous [grid-and-blocks-only threshold was 47](https://github.com/eliottcassidy2000/math/blob/504dc7acfcc0264ff57da9dbb2ae72c96ff8e92f/research/moore57-support90-negative-budget-exact-pair-grid-decoder.md).

## The grid fixes the degree budget and bounds the exceptional cells

A grid cell d has a(d)=(42−deg_H(d))/5 neighbors on each five-packet sign. The two support cycles are read from H's same-sign row/column counts; alternatively, the five-blocks fix them as well, since two anchors have no common block precisely at cycle distance one or two, and H distinguishes distance one. The eligible missing anchor sets of each cell are read by subtracting its H neighbors and its own and adjacent anchor coordinates, as in the fixed-packet-graph proof. Each such set is the disjoint union of the blocks of the cell's packet neighbors. Every cell with a(d)≤4 is therefore unambiguous.

The grid fixes B, the total cross-packet edge count, because sum_d a(d)=4050−5B, and then e=(B−270)/2. Use the [signed defect budget](https://github.com/eliottcassidy2000/abstract-structures/blob/fc7f36aeb5b34aaed383805ba6c02d6abcced111/abstract-concepts/moore57-mod-five-packet-edge-boundary-negative-source-pair-veto.md) D=1320−26e. A target cell of a≥5 costs at least 12 defect units and needs at least 23 incoming negative weight. For k such targets, a negative source of weight w and target multiplicity r supplies at most half its defect cost plus binom(r,2). Two targets share at most one negative source. Thus there is necessary cost
```
12k+2(23k−binom(k,2))=59k−k².
```
At k=9 this is 450, greater than the 410 allowed at e=35. At k=8 it is 408, which excludes eight targets when e≥36. At e=35, if there are eight targets, the budget has only two spare units. A nonnegative shared source makes its pairs unavailable to negative sources. For a negative five-packet source its weight is exactly 1 (five-packets use b=internal degree−1). With r contacts its source inequality has slack (r−1)(r−2)/2, and costs twice that slack in the defect budget. Hence in the eight-target case **each packet meets at most three of the eight targets**: r≥4 costs at least 6 extra if the packet is negative, or at least 12 extra if nonnegative, in either case more than the two available.

## Individual packet degrees are fixed

Compare two admissible extensions and let Δb be the difference of their cross-degree vectors on one sign. The [cross grid compression](https://github.com/eliottcassidy2000/math/blob/d30883fce6a95cd924e81210dd31d4e77a91cbee/research/moore57-support90-cross-packet-and-grid-compression.md) fixes N+ K N−ᵀ, where K is cross adjacency and N± are the named block incidences. Summing columns (or rows) fixes N± b±, so NΔb=0. Each packet's grid degree is 45−5b. If b changes at all, it changes by one (there are at most eight ambiguous cells), with a five-contact gain or loss. A nonzero signed relation among the named blocks must use at least five positive and five negative blocks: each point of any one positive block must be met by a negative block, and two different blocks meet at most once. Consequently five packets on the same sign must each lose at least five grid contacts in the old graph. Those contacts are among the eight ambiguous cells and require 5·binom(5,2)=50 distinct cell pairs, since two packets cannot share two cells. Only 28 pairs exist. Thus Δb=0 everywhere.

## The two coverage margins can move by at most three addresses

The equal grid degrees mean each packet loses and gains the same number of grid contacts. For at most seven exceptional cells it loses at most three, and in the eight-cell case it already meets at most three. The two named support coverage margins of a packet therefore change by at most three deletions and three insertions each, since the two-packet cells project to individual row and column addresses. (A packet cannot repeat a row or column contact, by no quadrangles.) By the support-to-packet equations this is also the maximum number of addresses lost from or gained by either of its two five-packet-neighborhood unions. Equality of b fixes the number of neighboring blocks on either sign. If deleting the old/new common packet neighbors leaves r removed and r inserted blocks, the two remaining unions overlap at least 5r−3 but at most r², by their pairwise block intersections. For r=1,2,3,4 this is impossible. Hence any packet graph change still requires at least five lost edges at each affected vertex of that sign or across the signs.

This is all that is needed in [the earlier packet switch proof](https://github.com/eliottcassidy2000/abstract-structures/blob/d2beab7bc1486fd7d6214b1ad223f1c66337cec5/abstract-concepts/moore57-named-grid-packet-switch-36-per-shore.md): for the same sign a lost graph of minimum degree five and girth five costs at least 65 edges; for a cross change the [two-step veto](https://github.com/eliottcassidy2000/math/blob/8523bdbf97f1bd6517e1c60c36e009e4d196213c/research/moore57-support90-cross-packet-hidden-trade-44.md) needs 44 affected vertices per shore and the joint moment forbids that. The original full equality of margins in those proofs was used only to establish the five-loss minimum. With the packet graph now the same, both coordinate margins are identical. The fixed-graph rectangle argument then requires at least twelve changing cells; there are at most eight. This recovers the grid contacts as well.

## Improved threshold: 30 internal edges, with a finite integer check

For e=30,...,34 the named grid gives at most 11 ambiguous cells (12 would cost 564, against at most 540), and at e≥32 it gives at most nine. The same degree-invariance argument applies, with one improvement: if five packets each lose at least five contacts, select five old contacts from each. Their union has at least 25−10=15 cells, since two packets share at most one. This contradicts 11. Even if the grid degree changes by ten rather than five, the same proof holds: every negative component in the relation of degree vectors entails a directional change of magnitude at least five.

Call a packet exceptional if it loses at least four contacts into the ambiguous set. All nonexceptional vertices of a hidden packet switch must lose at least five packet neighbors by the overlap argument above. An exceptional vertex of a nonempty switch need only lose one. The following counts are across *both* signs:

- With at most nine ambiguous cells, at most three packets are exceptional: four four-subsets have union at least 16−6=10.
- With ten cells, at most five packets are exceptional: six four-subsets would give 24 incidences and hence at least 18 co-incidences on just ten cells, but there are only 15 packet pairs. For a same-sign switch, any active exceptional has old same-sign degree at least one, hence is a nonnegative source in the defect ledger. Its pairs of target neighbors cannot also be served by a negative source. Each such packet therefore costs at least 12 extra over the ten-target bound 490; at most four fit in the maximal budget 540.
- With eleven cells, at most two are exceptional. The baseline cost is 528, and any exceptional contributes at least six extra: for a nonnegative source charge its six unavailable pairs; for a negative five-packet of weight one charge the slack (r−1)(r−2)/2 in the negative-source bound, with r≥4. These extra costs sum because a pair of grid targets has at most one common neighbor.

Consequently any same-sign lost graph has at most four exceptional vertices (minimum lost degree one), and all others have lost degree ≥5. The **same-sign compressed grid identity** N ΔU Nᵀ=0, with U denoting same-sign packet adjacency, excludes any trade with at most nine affected vertices: any ≤9 block columns of N are independent (a dependence needs at least five positive and five negative blocks). In particular a nonzero trade has a normal vertex. Otherwise take a normal vertex: its radius-two lost-graph ball has at least 1+5+4=10 vertices even with four degree-one exceptions. For h active vertices, the edge count e bounds h by 5h−16≤2e≤68, so h≤16. But its pairs must account for at least 10(h−4) unique paths of two lost edges, at least (5h−16)/2 lost edges, and all shared-support pairs. These three sets are disjoint (no triangles or 4-cycles). For h=10,...,16 this exceeds binom(h,2), even without the shared-support term. Thus both same-sign packet graphs are fixed.

For a cross trade let k≤l be the active shore sizes, with a and b exceptional vertices. The opposite-shore count gives
```
10(l−b) ≤ F(k,a),      10(k−a) ≤ F(l,b),
F(k,a) = binom(k,2) − 45 binom(q,2) − rq − max(0,2(k−a)−e),
where 5k=45q+r.
```
The terms are respectively the pair supply, the shared support exclusions, and a lower bound on the same-sign adjacencies among active packets. For the last term the normal vertices have cross degree at least five, hence same-sign degree at least two, and there are only e same-sign edges. The degree total also gives k≤e+a and l≤e+b. If k<5 then all vertices on the other shore are exceptional, hence l≤5; the compression N+ ΔK N−ᵀ=0 and block independence rule that out. The remaining integer ranges are ruled out by this exhaustive check:
```js
const C=x=>x*(x-1)/2;
for (let h=10;h<=16;h++)
  if (10*(h-4)+(5*h-16)/2<=C(h)) throw Error("same-sign");
for (let e=30;e<=34;e++) {
  const J=e<=31?5:3;
  const F=(k,a)=>{
    const q=Math.floor(5*k/45),r=5*k%45;
    return C(k)-45*C(q)-r*q-Math.max(0,2*(k-a)-e);
  };
  for(let a=0;a<=J;a++) for(let b=0;a+b<=J;b++)
    for(let k=Math.max(5,a);k<=e+a;k++)
      for(let l=Math.max(k,b);l<=e+b;l++)
        if(10*(l-b)<=F(k,a)&&10*(k-a)<=F(l,b))
          throw Error([e,k,l,a,b]);
}
```
The same-sign compressed identity here is [the exact named same-sign grid read](https://github.com/eliottcassidy2000/math/blob/39fc47c7419c8ee8a46d8fc6fc0958cbe7cdcce8/research/moore57-support90-two-packet-grid-all-three-compressions.md); it depends only on the given grid, cycles and blocks. The packet graph is now fixed, so the [twelve-cell lower bound](https://github.com/eliottcassidy2000/math/blob/eddf8df5747bcb625686c207c91ceb399bc2f2a7/research/moore57-support90-pair-grid-freezes-packet-incidence.md) rejects the remaining grid incidence change at every e≥30. The earlier threshold of 35 remains a shorter proof without this small integer check.
