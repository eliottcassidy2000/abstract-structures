# The first collision hidden by unpaired port histograms is one draw after the first ambiguity

Compare the [pair-pool score overlap and round-robin recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/6b2c610ab8238bc94ec45aaaa910f12b57972f06/marked-matching-walk/pair-pool-overlap-and-round-robin-score-recovery.md) and [stateful likelihood reports](https://github.com/eliottcassidy2000/math/blob/db359598395d419ca276085b3ad16ee748211f42/research/reconnection-stateful-collision-reports-and-pilot-information.md). Here retain the two **separate, unordered bin histograms** of one word, but not which reports on the two sides belonged to the same draw. Make a bipartite multigraph whose left and right vertices are the two sets of bins, with one edge per latent label. Parallel edges are distinct labels and form cycles of length two. If the graph has girth 2d, then:

* The first draw count where the separate reports fail to determine the latent histogram is **d**.
* The first draw count where they can hide the total number of repeated pairs, or the calibrated Pólya likelihood, is **d+1**.

If the graph is a forest both quantities are always recoverable. These are exact sufficiency thresholds, not assertions that a particular likelihood decision necessarily changes sign at the first failure.

## Circulation proof

Assign to each edge its multiplicity in the word. The reported bins are the endpoint sums. For two latent histograms with identical reports, orient positive edges of their signed difference left-to-right and negative edges right-to-left, with multiplicities given by the absolute differences. This is an integral balanced directed multigraph, so it decomposes into simple directed cycles. Along any such cycle the positive and negative edges alternate, and the total positive mass is at least half its length. Thus a nonzero difference costs at least d draws. Taking the two alternating edge sets of a shortest cycle realizes ambiguity at d. Below d there is no difference, also covering the forest case.

At exactly d draws, a nonzero difference uses all available positive and negative mass on one shortest simple cycle, with no shared background and with each selected edge used exactly once. Hence the two words have no repeated pairs and agree on any calibrated Pólya likelihood. At d+1, add one copy of a selected positive edge to **both** histograms. One now repeats that edge and the other uses every edge once. On four labels in a 2×2 board, the first ambiguity is two draws (diagonal versus opposite diagonal), but three are needed to hide a repetition.

For arbitrary initial urn weights α_e>0 and mass A, the Pólya word likelihood relative to an iid null with the *same* initial proportions is
```
[A^k/(A)_k] · ∏_e (α_e)_(n_e)/α_e^(n_e)
```
where (x)_m is the rising factorial. At the first ambiguity every factor is one; the extra draw creates a likelihood ratio between the two histories of exactly 1+1/α_e. Thus the threshold d+1 does not require uniform weights. The statement covers likelihood on the exact raw word, since the likelihood itself ignores order.

## An uncalibrated null can fail earlier

For iid calibration from proportions p_e to p'_e, put w_e=p'_e/p_e. The likelihood contribution is ∏ w_e^(n_e). The separate histograms preserve this calibration at all lengths iff every simple cycle has equal products of w_e on its two alternating edge sets. Equivalently log w_e is a sum of left and right vertex potentials. Indeed the circulation argument proves sufficiency, and a failing simple cycle gives a witness with half as many draws as its length; a spanning forest constructs the potentials whenever all cycles balance. If some cycle fails, the first length is half the length of the **shortest failing cycle**, not necessarily half the graph girth. This separates calibration and reinforcement even for the same pair of coarse reports.

For two edge-disjoint perfect matchings used as pair pools, the bipartite incidence graph is a union of even cycles. A single long cycle delays the first hidden collision, whereas the three tetrahedral pairings in the four-label example already give the smallest 2×2 obstruction when any two unpaired histograms are kept. Having aligned raw bin labels on each draw is different: the two bin labels then identify the edge on a simple incidence graph.

## Replay

```js
function thresholds(edges){
 let firstHistogram=0,firstScore=0;
 for(let k=1;k<=edges.length+1;k++){
  const seen=new Map();
  function go(i,n,w){
   if(i===edges.length){
    if(n)return;
    const m={},score=w.reduce((s,x)=>s+x*(x-1)/2,0);
    for(let j=0;j<w.length;j++)for(let c=0;c<2;c++){
     const a=c+':'+edges[j][c];m[a]=(m[a]??0)+w[j];
    }
    const key=JSON.stringify(Object.keys(m).sort().map(a=>[a,m[a]]));
    if(seen.has(key)){if(!firstHistogram)firstHistogram=k;
     if(score!==seen.get(key)&&!firstScore)firstScore=k;
    }else seen.set(key,score);
    return;
   }
   for(let a=0;a<=n;a++)go(i+1,n-a,[...w,a]);
  }
  go(0,k,[]);
 }
 return [firstHistogram,firstScore].join(',');
}
if(thresholds([[0,0],[0,1],[1,1],[1,0]])!=='2,3' ||
 thresholds([[0,0],[1,0],[1,1],[2,1],[2,2],[0,2]])!=='3,4' ||
 thresholds([[0,0],[0,0]])!=='1,2' ||
 thresholds([[0,0],[0,1],[1,1]])!=='0,0')throw Error('threshold');
```
