# A multirow union obstruction beyond pairwise Hall at 52 Moore moves

Use the [marked-partition charge screen](https://github.com/eliottcassidy2000/math/blob/18c05f6cf1d6b93a937127f8ea117845d3d2ad2e/research/moore57-marked-orthogonal-partition-pair-charge.md), [Hardy's two-row Hall obstruction](https://github.com/eliottcassidy2000/math/blob/67f135751311913b6077f5d56689b6a2dac81955/research/moore52-marked-partition-pairwise-gale-ryser-hole.md), and the [mod-three packing example](https://github.com/eliottcassidy2000/abstract-structures/blob/a5811f3ccbac275a896d559a5b6e1a64426d113a/abstract-concepts/moore52-marked-partition-mod3-capacity-hole.md). The next question is whether compatible marginals for every pair of marked rows suffice. They do not.

## The profile passes the published numerical screens

Take 52 moved centers and a marked largest common-neighbor block of size 13, leaving 39 outsiders. Assign these 13 individual partition shapes, with powers denoting repetitions of part sizes:

    A, five rows:   (12, 3^5, 2^6), totals 39 and consumes 87 outsider pairs per row.
    B, six rows:    (3^13), totals 39 and consumes 39 outsider pairs per row.
    C, two rows:    (3^11, 2^3), totals 39 and consumes 36 outsider pairs per row.

The total outsider-pair demand is 5*87+6*39+2*36=741=binom(39,2), so no outside-only blocks are requested. The overlap charge is 12+13*39=519, giving 753 survivors. The numerical tuple (52 moves, 753 survivors, largest block 13) appears in the [latest integer projection arithmetic screen](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/research/moore57-first-budget-52-mixed-pin-screen_20261215.md). These shapes also pass the marked partition charge test: all other rows have at least 12 parts, the largest part is 12, and the exact outsider-pair total is attained at the indicated charge.

## Even compatible pair marginals do not glue

Each pair of rows can be implemented by a zero–one matrix of intersections with the two prescribed margin lists. Indeed for every pair from A,B,C and every prefix of k entries of the first sorted list, the prefix sum is at most the sum of min(k,b_j) in the other list. These are sufficient by the integral max-flow/min-cut criterion: connect each first part to each second part with capacity one and use the prescribed part sizes as the row supply and column demand. After fixing such a realization for each pair of marked rows, uniformly permute the outsider labels. Each row marginal is uniform on partitions of its specified shape, *the same marginal regardless of its partner*. Thus this is a consistent family of two-row couplings. Fractionally, it covers every labeled pair: cross pairs are covered once in their row, and the uniform outsider pairs have total probability 741/binom(39,2)=1.

But a simultaneous realization would have four distinct A rows, with a part of size 12 from each. These four parts have pairwise intersection at most one. Their union has size at least 4*12−binom(4,2)=42, more than 39. This is not a two-row Hall failure or a modular shortage within one row. It rejects these marked shapes, not the entire numerical tuple or every shape with their global stock.

More generally, choose the largest l_i parts in each of any collection of rows. With U_i(l_i) their combined size, the necessary many-row cut is

    sum_i U_i(l_i) − sum_(i<j) l_i·l_j <= outside size.

Parts within a row are disjoint; each cross-row pair of parts shares at most one point. This is a finite useful screen before labeling all outsiders. The best such cut can be separated by a max-plus convolution over L=sum l_i: maximize Σ(U_i(l_i)+l_i²/2) at fixed L and subtract L²/2.

## Three archive lenses

- [The additive-mediant / multiplicative-obstruction comparison](https://github.com/eliottcassidy2000/math/blob/f0a387b1f3b69e649af97888634ef82e762a7765/07-reflections/the-obstruction-combining-duality-additive-mediant-vs-multiplicative-I.md) combines disjoint pieces cleanly. Our selected blocks are not disjoint, and the cross-intersection penalty is exactly what must be paid.
- [The runner danger-comb wall](https://github.com/eliottcassidy2000/math/blob/9d892df22c92745fd696fd185218686a96843811/03-artifacts/drafts/seven-residual-consolidation-macmini-S5.md) separates enough total measure from an actual simultaneous cover. Our balanced pair totals similarly precede the joint packing problem.
- [The archived Collatz/Farey address comparison](https://github.com/eliottcassidy2000/math/blob/836cb689df8f365bf6e0b9aca036501331c50cba/01-canon/theorems/THM-4714-collatz-parity-numbers-are-mandelbrot-external-angles-and-minkowski-farey-addresses.md) retains the original parity itinerary rather than just an orbit count. Here each row marginal can be correct while no consistent shared itinerary of outsider placements exists.

This is an incidence and packing filter on a conditional degree-57 guard. It does not construct a graph, decide the 52–56 imposed-pin interval, or give a positive Hodge residue.

```js
const A=[12,...Array(5).fill(3),...Array(6).fill(2)];
const B=Array(13).fill(3);
const C=[...Array(11).fill(3),...Array(3).fill(2)];
const shapes=[A,B,C], charge=p=>p.reduce((s,x)=>s+x*(x-1)/2,0);
for(const a of shapes)for(const b of shapes) {
 let p=0;
 for(let k=1;k<=a.length;k++){
  p+=a[k-1]; if(p>b.reduce((s,x)=>s+Math.min(k,x),0))throw [a,b,k];
 }
}
if(5*charge(A)+6*charge(B)+2*charge(C)!==39*38/2)throw Error('pair count');
if(4*12-6<=39)throw Error('union cut');
```
