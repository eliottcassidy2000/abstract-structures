# Off-core CRT observations can force any rational synchronization bias

The [equal two-matching cycle](https://github.com/eliottcassidy2000/abstract-structures/blob/9cd958ff232ff47bcd2698eb1b18465a8c379079/concepts/guarded-computation/off-core-crt-read-cycle-sharp-binomial-failure.md) realizes a fair all-or-none posterior. For any k≥2 and reduced rational 0<a/b<1, there is a literal CRT chart with independent pre-read retained flags and an all-positive off-core transcript after which all k retained sites clear with probability a/b and none clear with probability 1−a/b. It uses O(k+log b) distinct primes and positive flags, with at most four off-core choices in each prime row. The matched binomial predicts (a/b)^k for full clearance instead of the sharp a/b.

## Compile the bias into matchings

Use a finite directed graph with an allowed loop at every vertex, one distinguished hub v, and two disjoint directed acyclic networks aside from the hub. The positive network goes from v, through k marked vertices in a fixed chain, into a one-source/one-sink DAG with exactly a paths, then returns to v. The other network bypasses every mark and has exactly b−a−1 paths; omit it if that count is zero. There are no cycles off the hub except loops. A cycle cover is therefore either all loops or one of these hub cycles with loops elsewhere: exactly b covers, of which a use the whole marked chain.

For N≥1 there is a simple DAG of O(log N) vertices with exactly N paths. Initially one edge represents the first binary digit 1. Each later digit appends a root with one direct edge to the preceding root, one two-edge route to it through a new helper, and (if the digit is 1) a direct edge to the sink. This doubles the count and adds the new bit. All edges stay distinct; nonloop outdegree is at most three.

Make a bipartite graph from rows and columns indexed by the vertices, with edge i→j precisely when the directed edge is allowed. Use one odd prime per row, all distinct and larger than five, and a single protected residue 0 at each. In row i assign its at most four allowed column sites distinct nonzero residues; assign the other column sites residue 0. Assign each retained site the residue of its positive-chain outgoing edge at its particular marked row, and residue 0 at every other row. This assignment is realizable as distinct half-offsets by CRT and adding different multiples of the total product whenever needed. Translation phases are independent and uniform among legal residues. Before conditioning, different retained sites depend on different primes, so their clearance flags are independent.

Revealing that all column sites cleared forces a perfect matching, since there are exactly as many primes as columns and each prime can clear at most one column. No unused phase survives. Every perfect matching uses one tuple of legal residues, all equally likely. The directed cycle covers thus give the stated posterior. At k=3 and a/b=2/5, the construction has 12 rows and gives exactly two 111 and three 000 matchings, verified by enumeration. Full clearance is 2/5, not 8/125.

## Sharpness in the named read model

The occurrence of all k clear is contained in the clearance event for any single site, so a/b is the maximum possible at those marginals. The two extreme counts also maximize every convex count score at the given mean by the chord bound.

As in the [minimum-flag converse](https://github.com/eliottcassidy2000/math/blob/4df66662736874b32d224f803f894ea2e7f2a72d/research/gilbreath-off-core-maximal-posterior-minimum-flags-and-cycle-rigidity.md), at least k positive flags are required for this complete synchronization with distinct controlling primes. Replace one marker's phase in an all-clear tuple by that prime's phase in a none-clear tuple. To exclude the resulting mixed state, a positive flag must have depended solely on that prime at the all-clear tuple. Different marker primes require different uniquely hit flags. In the saturated matching model with outdegree at most four, n rows have at most 4^n matching outcomes, so b≤4^n for a reduced posterior fraction. Thus O(k+log b) is optimal up to absolute factors in that bounded-row-degree model; no logarithmic lower bound is asserted for unrestricted charts.

## Three archive lenses

- [Rule 30's de Bruijn reset and inverse fibres](https://github.com/eliottcassidy2000/math/blob/27fd225e25a48250a809991756669acec9cc3e76/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md): a short output guard changes how many state histories survive. Here the guard counts full permutation histories, not just reachable local states.
- [The k-nacci Thue–Mahler denominator gate](https://github.com/eliottcassidy2000/math/blob/426e639fe7b37973048299f9fa7171f81e2fb6f6/05-knowledge/results/session127_gsma_norm_collapse_20261031/gsma/INHERITANCE_AND_KERNEL.md): using the **reduced** denominator is what makes a divisibility constraint informative. Likewise the posterior's reduced denominator divides the number of surviving matchings even if the graph admits a nonminimal realization.
- [Berggren and two-cube divisor collision](https://github.com/eliottcassidy2000/math/blob/58de4a0496b1606641a5c0ce1ae554c3c4f5c89d/01-canon/theorems/THM-3370-berggren-two-cube-biquadratic-norm-collision.md): imposing two constraints on independent carriers turns separate existence into a fibre intersection. Here the perfect matching is exactly the joint compatibility certificate.

Independent exact graph replay, with the residue interpretation as above:
```js
const replay = (k,a,b)=>{
let E=[];const vertex=()=>{E.push([]);return E.length-1;},arc=(i,j)=>E[i].push(j);
const hub=vertex(), marks=Array.from({length:k},vertex);
function paths(n){const t=vertex();let r=vertex();arc(r,t);
  for(const bit of n.toString(2).slice(1)){const s=vertex(),w=vertex();arc(s,r);arc(s,w);arc(w,r);if(bit==="1")arc(s,t);r=s;}
  arc(t,hub);return r;
}
const r=paths(a);arc(hub,marks[0]);for(let i=0;i<k-1;i++)arc(marks[i],marks[i+1]);arc(marks[k-1],r);
if(b-a-1)arc(hub,paths(b-a-1));
const hit=marks.map(i=>E[i][0]),M=E.map((e,i)=>[i,...e]),n=M.length,counts={};
let U=new Set(),V=[];
function F(j){if(j===n){const key=marks.map((i,h)=>+(V[i]===hit[h])).join("");counts[key]=(counts[key]??0)+1;return;}for(const w of M[j])if(!U.has(w)){U.add(w);V[j]=w;F(j+1);U.delete(w);}}
F(0);return [n,counts];};
console.log(replay(3,2,5)); // [12, {111:2, 000:3}]
```
This is a designed CRT wheel, not the canonical cap-83 row or a result about actual prime frequencies.
