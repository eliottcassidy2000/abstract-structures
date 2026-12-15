# Sparse mixing: exact cactus budgets and three batches without Hamiltonicity

Read [Weil's spanning-path extension](https://github.com/eliottcassidy2000/math/blob/1c348dfdcc733bd3a9d0616dffcb0adb2ed494ed/research/weil-bott-complete-mixing-graph-adaptive-one-error-exact-odd.md) and the [three-batch complete-host card](https://github.com/eliottcassidy2000/abstract-structures/blob/ecaf11fc8d518ebc08b92775110e04b2b32bf389/abstract-concepts/odd-complete-mixing-one-lie-three-batch-decoder.md). The following results are for the named-edge query model with a known feasible binary boundary, not all physical entries of a quadratic-form lift.

## Exact all-error cactus law

Let the host be a cactus (each edge lies in at most one simple cycle) with b≥1 cycles. With e adversarial wrong answers and u flagged erasures, allowing repeats, the exact budgets are:
```
adaptive:  b(e+1)+e+u;
fixed:     b(2e+u+1).
```
If b=0, the boundary determines the whole graph for free. With one error and no erasures the adaptive optimum needs only two batches and no repeats.

**Reduction.** Find one edge assignment realizing the prescribed boundary and normalize by subtracting it. Every graph with that boundary differs from the reference by an Eulerian subgraph. The simple cycles are edge-disjoint; they form a basis of the binary cycle space, so each probe on a cycle reads that cycle's independent bit and each remaining edge is already known. Blocks may share a vertex; this does not couple their normalized bits. The exact same independent-bit model holds on the *dual query side* for vertex-sign comparisons along a tree up to global complement: the edge comparison bits are arbitrary and integrate uniquely. In particular the path-only sign read cannot achieve the smaller [dyadic comparison budget with extra chords](https://github.com/eliottcassidy2000/math/blob/478be183e23fe25c95d5163b96404dd23cb72974/research/ramanujan_gilbreath_dyadic_comparison_adaptive_one_lie_exact.md) just by reordering its tree edges.

**Adaptive upper.** Ignore flagged erasures (at most u). Read each unknown bit until some answer has been observed e−L+1 times, where L is the number of lies already certified on earlier bits. That answer is true. The minority responses now paid on this bit become known lies and increase L. Up to e minority responses in total are possible. The majority responses used on each bit are at most e+1, giving the bound. For one error, read two distinct edges of each simple cycle in parallel; only the unique disagreeing pair (if any) needs a third edge. For a tree of comparison queries this last two-batch statement still holds with repeats, not necessarily with distinct edges.

**Adaptive lower.** Erase the first u responses, providing no information. Follow the truthful all-zero normalized transcript thereafter. Every bit must be probed at least e+1 times for the transcript to determine it: otherwise the same record is consistent with that bit being one and all of its responses lies. Let i be the *last* bit to reach e+1 queries. Immediately before that read the strategy has used at least b(e+1)−1 nonerased queries, and it has seen e zeros on i. Now respond one on the next e queries to i, and zero on every other probe. Until the e ones are exhausted both truth values for i are feasible (the all-zero input has incurred at most e lies, and the input one on i incurred exactly e). One further query is necessary, giving b(e+1)+e+u. This argument also handles e=0, when the would-be last read simply remains necessary.

**Fixed lower and attainment.** Two candidate vectors differing just on cycle i agree on all other probes. Accordingly there must be at least 2e+u+1 copies of that bit; otherwise their observed strings can collide after at most u common flagged erasures and e corruptions for each candidate. Independent majorities attain the bound. This is separate from the [all-error tetrahedral matching benchmark](https://github.com/eliottcassidy2000/math/blob/5836836064e35db8a1cce781b273b8132793f194/research/tetrahedral-mixing-fixed-repeats-exact-all-errors.md) because a quartet measurement can touch more than one independent cycle coordinate.

A windmill of b≥3 triangles sharing a hub cannot have a Hamilton path (deleting the hub leaves b components). It nevertheless attains exactly 2b+1=E−floor(n/2)+1 for one lie: E=3b, n=2b+1. On cacti with long cycles the exact budget can be much below Weil's general path bound; the useful parameter is the cycle rank, not vertex count.

## Three batches on another class of non-Hamiltonian hosts

Let n=2m+1≥11. Suppose the vertex partition consists of a connected triple, two connected quartets *each with a perfect matching*, and m−5 pairs that are edges. The host need not contain any Hamilton path. The same exact-target **upper bound E−m+1** as for complete hosts follows in three batches, with no repeated query, even if the blocks are not cliques:

1. Read all actual edges between the named blocks. Any single lie makes exactly its two endpoint blocks odd.
2. If those blocks are flagged, subsequent probes are true. Reveal each unaffected block only off a spanning tree. Within each affected block reveal the complement of an actual maximum matching; odd pair/singleton residual identifies the endpoint cell. Query one surviving edge if needed in batch three to identify the endpoint, and correct the crossing edge. An affected block of size s saves at least s−3 actual edges relative to reading its entire interior (pairs lose at most one compared with the clean spanning-tree saving; triples and quartets lose at most two). There are m−2 blocks, so the clean global tree saving would be n−(m−2)=m+3. Losing at most four still saves m−1.
3. If the first batch is clean, screen both quartets at once by querying all existing edges except their two perfect-matching edges. Each queried edge crosses matching cells. If a quartet is flagged, use the final batch to identify its omitted edges; the other quartet saves two and the clean triple saves two by a spanning tree. If neither is flagged, both quartets save two. The final triple is either a tree already determined by the boundary, or a triangle whose three probes correct a single lie. Either way the quartet/triple part saves at least four, and the original m−5 pairs complete the saving to m−1.

This is a sufficient structural condition and not a universal lower bound for sparse hosts. The masking is by actual matching edges, so it does not require adding fictitious edges to a sparse graph. It complements the [forest endpoint calculation](https://github.com/eliottcassidy2000/math/blob/c41b990a5e0452173948458d77ac5eed1230149c/research/bott-mixing-forest-exact-cross-syndrome-tree-search.md): after the faulty cut is known, the actual adjacency of the candidate endpoints matters.

### Three archive lenses
- [Cycle-block transcript syndromes](https://github.com/eliottcassidy2000/math/blob/bbdea6479b7c72c701e762ff7e286138c148b49c/research/gilbreath-noisy-transcript-cycle-block-certificates.md) already separate majority imbalance from a global budget; here disjoint cycle supports make that accounting exact for the whole optimal strategy.
- [Dyck gate fibers](https://github.com/eliottcassidy2000/math/blob/f6bae3e291a093d9012d6f3f39612b6f0604369a/05-knowledge/results/riemann_near_regular_gate_fibers_catalan_and_area_20261212.md) split along zero-height returns; this is a comparison to shared vertices that do not couple independent cycle bits, not an identification of the fibers.
- [Erdős #151's odd-block test](https://github.com/eliottcassidy2000/math/blob/9f2e2a65a845b4f37398a456efb8c7ad165fa39b/research/lagrange_erdos151_odd_block_link_extension_20261212.md) has a different property on the same windmill. Multiple odd cycles can forbid universal spoke extension, while noisy boundary decoding still costs exactly two reads per cycle plus one.

Exact tiny minimax replay over all response branches, checking both sides of the threshold for b=1,…,4 and e=0,…,4:

```js
function solve(b,e){
 const seen=new Map(), canon=v=>v.map(([a,c])=>a<c?[a,c]:[c,a]).sort(([a,c],[x,y])=>a-x||c-y);
 function ok(V,t){
  const L=V.reduce((s,[a])=>s+a,0),r=e-L;
  if(r<0||V.every(([a,c])=>c-a>r))return true;
  if(!t)return false;
  const key=t+'|'+V;
  if(seen.has(key))return seen.get(key);
  for(let i=0;i<V.length;i++){
   if(i&&String(V[i])===String(V[i-1]))continue;
   const U=V.map(p=>p.slice()),W=V.map(p=>p.slice());U[i][0]++;W[i][1]++;
   if(ok(canon(U),t-1)&&ok(canon(W),t-1)){seen.set(key,true);return true;}
  }
  seen.set(key,false);return false;
 }
 const root=Array.from({length:b},()=>[0,0]), T=b*(e+1)+e;
 if(!ok(root,T)||ok(root,T-1))throw [b,e,T];
 return [b,e,T,seen.size];
}
const results=[];for(let b=1;b<=4;b++)for(let e=0;e<=4;e++)results.push(solve(b,e));
console.log(results);
```
