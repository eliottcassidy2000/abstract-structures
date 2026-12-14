# Guarded forests that preserve every three-contact gate

Three atlas cards give the starting point:
- [Four-tiling selector](https://github.com/eliottcassidy2000/abstract-structures/commit/2601fe27d862d236b40813fb52052ec03c67fc84): choose one of the five paths with an induced square-sum path and graceful ranks. The recursive product explicitly leaves global connector sums and long differences unpaid.
- [Two-contact conic](https://github.com/eliottcassidy2000/abstract-structures/commit/6bbdf8febb3ee427b36742aed6d9fb932a7cf5f3): rational insertion with exact nonedges and arbitrary ranks, before a single square scaling.
- [Common three-contact guard](https://github.com/eliottcassidy2000/abstract-structures/commit/151728859e5440d97d8ac256ba3ce3d6d054128e): every triple on a specifically designed independent shore has a shared non-torsion witness at 1/4. The earlier [Euler K4 card](https://github.com/eliottcassidy2000/abstract-structures/commit/06d3ec46e2e4d9af6178b4be25870dfc374b5c57) gets the gates on a complete shore, so its square-sum test does not select a unique spine.

**New theorem.** Every finite forest, in any prescribed strict rank order, can be realized by distinct positive rational hub labels a with odd denominators such that:
1. Distinct labels sum to a square exactly on forest edges.
2. Every hub has a+1/4 a rational square, and 1/4 certifies positive rank for the curve of **every** hub triple.

Consequently add arbitrarily many vertices each requesting any triple of hubs as exact neighbors, in arbitrary inserted rank positions. More generally, process extra vertices in an order where each has at most two previous neighbors anywhere, or precisely three previous neighbors all among the original hubs. Each nonedge is kept. A single square scaling at the end yields positive integers and preserves the ranks. A forested shore, rather than independent or complete, is the new part. The triples containing newly inserted nonhubs are not automatically certified.

**How the two atlas moves combine.** Root the forest and insert parent-first. For each new value X, add the ghost as one of the two prescribed square contacts: X+1/4 and X+h square, where h is the preceding parent; for a component root use the harmless dummy h=0. The invariant is stronger than odd denominator: every hub lies in 2Z₂. The conic is soluble in the needed 2-adic window without a new rank assumption: at X=−h, the parent root is zero and the ghost root is sqrt(1−4h)/2, nonzero since 1−4h is 1 mod 8. In the standard parameter t=(parent root)−(ghost root), this is a nonzero point. A small 2-adic neighborhood still gives X in 2Z₂. On the real conic take the usual positive branch above any desired positive rank interval. For each older nonneighbor use the two-contact card's distinct odd-prime simple-root lift to force an odd valuation. Those locks and the new 2-adic window are independent; weak approximation on the t-line gives one rational t satisfying all. The other labels and their contact marks remain unchanged. This is a substantive use of the 2-adic address: it gives exactly the denominator that later proves rank.

**Every triple retains the guard.** After all hubs are chosen, clear their denominators by an odd square M². The integral cubic of a triple has the rational point with first coordinate M²/4 and second coordinate the product of the three scaled roots. In the integral short Weierstrass form with first coordinate 9x+3(a+b+c), that point is still nonintegral. [Nagell–Lutz](https://alozano.clas.uconn.edu/wp-content/uploads/sites/490/2022/12/amstext35.pdf#page=462) excludes torsion. Every triple therefore passes the [atlas rank gate](https://github.com/eliottcassidy2000/abstract-structures/commit/54bd4dbb82ba25aef0194c618e391760eb821508): doubles are dense along its positive real branch and Faltings excludes all but finitely many points for any unwanted fourth contact. Previously inserted nonhubs only add finite exclusion lists. The guard does not need to be a vertex or be visible in the final labels. No height estimate is claimed.

### The same label bank pays all connectors in the recursive five-tiling word

Order-join k strong four-blocks, so all arcs between different blocks point forward. Start with the abstract full path on 4k positions, including connectors, and use it as the forest of hubs above. Prescribe the alternating extremes rank word 0,4k−1,1,4k−2,… along that full path. Its consecutive absolute differences run through 4k−1 down to 1. On each four-block its relative ranks are also graceful (0,3,1,2). Thus a **single set of actual values** on the positions can be assigned to the vertices along whichever of the 5^k spines is desired, including all connector contacts. The entire square-sum graph is exactly that position path. The reverse cannot be a directed Hamilton path of the same tournament, so the joint test keeps exactly the desired tiling. Every triple of the vertices also remains available for rank-universal three-contact insertion. This is not a single fixed vertex assignment accepting all words, a constant-height construction, or a solution on consecutive integer labels.

Concrete four-position fixture, already integer: (187922,277202,56882,1436402), ranks (1,2,0,3), with adjacent sums 682²,578²,1222². All three nonadjacent sums (244804,1624324,1713604) are nonsquares. The four positive roots of 4a+1 in that order are (867,1053,477,2397). Therefore one can assign the same numbers along any of the five strong spines and keep all four triple gates in the very assignment that selects that spine. This adds to the height-22 selector; it does not improve or optimize height.

Small fixture replay:
```js
const P=[187922,277202,56882,1436402],R=[867,1053,477,2397];
if(!P.every((a,i)=>4*a+1===R[i]**2))throw Error("guard");
const square=n=>Number.isInteger(Math.sqrt(n));
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
 if(square(P[i]+P[j])!==(j===i+1))throw Error("induced path");
const r=P.map(a=>P.filter(b=>b<a).length);
if(r.join()!=="1,2,0,3")throw Error("rank");
```

## Growing guard banks without completing the CRT period

The center-two subdivided-star bank has a sharp port packing. Prime gaps can be certified to cover almost all of it, at rate O(1/log log M), by estimating one- and two-gap avoidance directly on the physical interval. Below the CRT-period scale, truncated Bonferroni and a uniform prime bank recover the needed first and second moments; arbitrary high joint moments are not required. Both the global noncontact certificates and the separate mod-16 leaf classes are needed for induced gluing. [Quantitative sharp construction](https://github.com/eliottcassidy2000/math/blob/15533ad139e1c8efeb0f210af6d5aeac7586221c/research/square_sum_center_two_quantitative_sharp_star_20261214.md) · [Finite constant-gap contrast](https://github.com/eliottcassidy2000/math/blob/3c8273d8d962a48ed0448f7273088c88572b94c0/research/square_sum_subdivided_star_prime_only_seven_bands_4815_20261214.md).
