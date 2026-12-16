# Named pair grid and five-blocks recover packet contacts at e≥27

**Conditional on a 90-site mod-five equality word.** Fix only the induced graph H on its named 45×45 two-packet grid and the named five-anchor blocks on each sign. If the common number e of same-sign five-packet edges on each sign is at least 27, these data fix all incidence between the grid and the five-packets, and all five-packet edges. In particular the whole five-packet graph and its two coordinate margins can both be omitted from the input. This is a uniqueness claim among admissible Moore-57 extensions, not an existence claim. The first argument proves 35, the refinement proves 30, and the last section proves 27.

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

## Stronger threshold: 27 internal edges, still from the grid and blocks alone

At e=27,28,29 the defect budgets are 618,592,566. There are at most 13 ambiguous cells since 14 cost at least 630. Packet degrees still cannot change: five five-subsets of old lost contacts would need at least 15 different cells. The same definition of exceptional (at least four lost grid contacts) still applies. Here are the additional bounds:

- With eleven ambiguous cells, at most six packets are exceptional. Seven packs of four lost contacts need 28 incidences on the 11 cells, giving at least 23 common-cell pairs of packets, versus at most 21.
- With twelve cells, the baseline is 564, and each exceptional costs at least six extra, or twelve extra if it is a nonnegative source. Thus the counts across both shores are at most nine, four, or zero at e=27,28,29 respectively.
- Thirteen occurs only at e=27. The baseline at that size is 598, hence the extra cost ≥6 per exceptional allows at most three.

Overall take J=9,6,6 for e=27,28,29. Same-sign losses can involve at most six exceptional packets because every active same-sign vertex is a nonnegative source and costs twelve extra if exceptional at size twelve or thirteen. The same-sign compression first forces at least ten affected vertices. For h such vertices, 5h−24≤2e≤58, hence h≤16. Already the lost adjacency and lost length-two paths need at least (5h−24)/2+10(h−6) pairs, more than the h choose two available for all 10≤h≤16.

For the cross loss census, replace F by
```
F*(k,a) = F(k,a) − max(0,2y−k),  with y=max(0,2(k−a)−e).
```
Indeed y is a lower bound on the number of same-sign edges inside the active set. Their length-two paths forbid at least max(0,2y−k) pairs there, disjoint from common anchors and from adjacency, exactly as in the independent [44-per-shore two-step proof](https://github.com/eliottcassidy2000/math/blob/8523bdbf97f1bd6517e1c60c36e009e4d196213c/research/moore57-support90-cross-packet-hidden-trade-44.md). If the smaller size k<5 then every opposite vertex is exceptional, so both sizes are ≤9 and the mixed compression excludes the change. For all candidates the larger size l≥10 for the same reason. The following check closes the remaining integer cases:
```js
const C=x=>x*(x-1)/2;
for(let h=10;h<=16;h++)
  if(10*(h-6)+(5*h-24)/2<=C(h)) throw Error("same-sign");
for(const [e,J] of [[27,9],[28,6],[29,6]]) {
  const F=(k,a)=>{
    const q=Math.floor(5*k/45),r=5*k%45,y=Math.max(0,2*(k-a)-e);
    return C(k)-45*C(q)-r*q-y-Math.max(0,2*y-k);
  };
  for(let a=0;a<=J;a++) for(let b=0;a+b<=J;b++)
    for(let k=Math.max(5,a);k<=e+a;k++)
      for(let l=Math.max(k,b,10);l<=e+b;l++)
        if(10*(l-b)<=F(k,a)&&10*(k-a)<=F(l,b))
          throw Error([e,k,l,a,b]);
}
```
With both packet graphs and their cross adjacency fixed, their coordinate margins now follow. The [fixed-graph ≥624-unit trade bound](https://github.com/eliottcassidy2000/math/blob/eddf8df5747bcb625686c207c91ceb399bc2f2a7/research/moore57-support90-pair-grid-freezes-packet-incidence.md) kills every remaining contact switch, since the defect budget is ≤618. Thus the fixed-graph threshold of 27 actually needs no packet graph as input. It remains a conditional reconstruction result.
