# Fixed sites and fixed guard labels: the two sharp 42-cycle charts first rewire at six and five edges

The [three-edge trade note](https://github.com/eliottcassidy2000/math/blob/a8d814c8c3963a76fc5a32040e2247cc851b86ac/research/ramanujan-gilbreath-fixed-vertex-rainbow-three-edge-trades.md) separates a fixed-site edge trade from a physical relocation. Its next question was whether two rectangles can cancel. They can, but cancellation has an exact geometric criterion. The two independently published span-1103 charts ([first](https://github.com/eliottcassidy2000/math/blob/82e54738fbe8b45e1cd614b09e27aebe3187eb43/research/fermat-gilbreath-full-wheel-sharp-42-cycle-span.md), [second](https://github.com/eliottcassidy2000/math/blob/701aeb1ab326201adc0d2739b3afea64a09660eb/research/heraclitus-gilbreath-full-wheel-rainbow-cycles-through-42.md)) have different sharp distances to another connected rainbow cycle on **their own** vertices and using **their own** original 42 prime lengths.

## The four-edge classification

Pair red and blue half-edges at each vertex of the balanced symmetric difference. At four removed edges the circuits are one simple alternating octagon or two alternating rectangles (which can share a vertex). A repeated vertex in an eight-step circuit splits it into shorter even circuits.

* For a simple octagon, index red edges as (x_i,y_i) and blue as (x_i,y_{i+1}) for i mod 4. The new length cannot reuse the label from its row or column. The only permutations of the four labels with that restriction are i → i+2 and i → i+3 (once one is chosen, the bijection forces the rest). The exact test is y_{i+1}−x_i=y_{i+s}−x_{i+s} for all i, with s constant and equal to 2 or 3. For s=2, summing the equations at i and i+2 gives y_i+y_{i+2}=y_{i+1}+y_{i+3}; for s=3 the analogous sum gives x_i+x_{i+2}=x_{i+1}+x_{i+3}. The equal pair sum alone need not suffice.
* For two rectangles, the two new labels of either rectangle cannot equal either of its own old labels: each new edge shares an endpoint with each old edge. Thus each rectangle must exchange its entire pair of labels with the other. If the positive shore gaps are a,b, the two possible label pairs have common midpoint (y_low+y_high−x_low−x_high)/2 and separations a+b and |a−b|. Therefore the exact criterion is equal midpoints, identical unordered shore gaps, and opposite red choices of wide versus narrow separation. These conditions suffice for palette equality, provided the edge switch is legal (its removed and inserted edges are disjoint and inserted edges are absent in the source). A single squared-length cancellation is not sufficient.

On the frozen 38-cycle, the two rectangles have shore gaps 132 and 210, common midpoint 740, and swap {701,779} with {569,911}. The degree-two result is disconnected. The 28-cycle also admits a disconnected two-rectangle trade, while it admits a connected octagon trade.

## Exact sharp-chart replay

At edit radius 3, 4, 5, 6 respectively, the first sharp 42-cycle has 0,0,1,3 rainbow degree-two alternatives, of which 0,0,0,1 are connected. The second has 2,0,3,5 alternatives, of which 0,0,1,2 are connected. Distance counts removed edges, equivalently inserted edges. The first chart’s unique connected six-edge switch exchanges whole label triples between two hexagons; neither hexagon preserves labels in isolation. The second chart already has a connected simple decagon switch.

    First (six): remove [[234,935],[18,959],[48,1031],[90,1061],[114,1001],[258,1085]]
                 insert [[258,959],[90,1031],[18,1001],[114,1085],[48,935],[234,1061]]
    Second (five): remove [[30,827],[438,1097],[168,1031],[6,893],[210,803]]
                   insert [[6,803],[168,827],[30,893],[210,1097],[438,1031]]

The fixed constraints are the vertex degree counts and the label inventory, not a list of ordered old edges. To enumerate at distance k, choose k old edge lengths, then for each removed length choose any other pair of that length. A different placement of that length cannot use an old edge of another length. The available degree deficits are exactly the endpoints of the removed edges; consuming them with the chosen k insertions gives a degree-two graph. The final graph is tested for connectivity separately. This exhausts each distance without choosing an alternating-circuit decomposition in advance.

```js
function small(w,K){
 let n=w.length, P=w.map((x,i)=>Math.abs(w[(i+1)%n]-x)), old=P.map((_,i)=>i%2===0?[i,(i+1)%n]:[(i+1)%n,i]), opts=P.map(()=>[]), D=new Map(P.map((q,i)=>[q,i]));
 for(let i=0;i<n;i+=2)for(let j=1;j<n;j+=2){let h=D.get(w[j]-w[i]);if(h!==undefined&&!(old[h][0]===i&&old[h][1]===j))opts[h].push([i,j]);}
 let R=[],B=[],rem=new Uint8Array(n),cnt=Array(K+1).fill(0),cc=cnt.slice(), shapes={},examples={};
 function visit(start,k){if(!k){
   if(R.some(h=>!opts[h].some(([i,j])=>rem[i]&&rem[j])))return;
   function match(t){if(t===R.length){
    cnt[t]++;
    let fast=Array.from({length:n},()=>[]), removed=new Set(R);
    for(const [i,j] of old.filter((_,h)=>!removed.has(h)).concat(B)){fast[i].push(j);fast[j].push(i);}
    let Q=[0],seen=new Set(Q);for(const i of Q) for(const j of fast[i]) if(!seen.has(j)){seen.add(j);Q.push(j);}
    if(Q.length===n)cc[t]++;
    let z=new Set(R.flatMap(h=>old[h])).size;
    let graph=Array.from({length:n},()=>[]);
    for(const [i,j] of R.map(h=>old[h]).concat(B)){graph[i].push(j);graph[j].push(i);}
    let sc=0,S=new Set();for(let i=0;i<n;i++)if(graph[i].length&&!S.has(i)){sc++;let Q=[i];S.add(i);for(const j of Q)for(const h of graph[j])if(!S.has(h)){S.add(h);Q.push(h);}}
    let key=[t,sc,z,Q.length===n?"C":"D"].join("/");
    shapes[key]=(shapes[key]||0)+1;examples[key]??={R:R.map(h=>old[h].map(x=>w[x])),B:B.map(e=>e.map(x=>w[x]))};
    return;
   }
   for(const [i,j] of opts[R[t]])if(rem[i]&&rem[j]){rem[i]--;rem[j]--;B.push([i,j]);match(t+1);B.pop();rem[i]++;rem[j]++;}
   }match(0);return;
 }
 for(let h=start;h<=n-k;h++)if(opts[h].length){let [i,j]=old[h];rem[i]++;rem[j]++;R.push(h);visit(h+1,k-1);R.pop();rem[i]--;rem[j]--;}
 }
 for(let k=1;k<=K;k++)visit(0,k);return {cnt,cc,shapes,examples};
}
const W=[[38,1013,[0,1013,126,887,228,911,258,851,78,905,96,737,90,953,336,845,168,1007,60,1001,30,827,6,863,306,875,312,833,246,947,36,965,12,995,18,761,162,881]],[42,1103,[0,1103,150,791,234,935,366,1049,18,959,360,1013,426,1073,96,839,30,941,60,833,270,989,396,1055,6,1025,168,1031,48,1061,90,1019,180,1001,114,875,258,1085,24,971,294,1091]],[28,677,[0,677,246,593,132,485,42,641,78,461,12,665,72,473,6,653,162,551,30,671,168,527,18,635,48,617,138,557]],[42,1103,[0,1103,132,851,288,971,30,827,240,1013,366,1043,96,1007,438,1097,36,737,120,977,48,1001,18,845,246,1085,72,725,168,1031,12,821,78,1055,6,893,252,1073,42,803,210,1091]]];
for(const [n,H,w] of W){
 const r=small(w,n===42?6:4);
 console.log(n,H,r.cnt,r.cc,r.shapes,r.examples);
}
```

## Three archive transfers

1. [Four-comb toothpick carrier](https://github.com/eliottcassidy2000/math/blob/d9cc5e96a0973920d464bf4e4267e6af8b66a418/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): put the entire changing family in one fixed carrier before attaching the direction parameter. Here the carrier is the single shore matrix keyed by length, not the current cyclic ordering; this makes completeness of the repair census immediate.
2. [Fano deletion and directed tetrahedra](https://github.com/eliottcassidy2000/math/blob/d9cc5e96a0973920d464bf4e4267e6af8b66a418/research/beal-aliquot-fano-deletion-tetrahedral-orientation.md): quotienting to unoriented edges forgets the lift of the opposite-edge involution. Here forgetting which diagonal is red loses precisely the wide/narrow choice in the two-rectangle criterion.
3. [Signed frieze cut necklaces](https://github.com/eliottcassidy2000/math/blob/d9cc5e96a0973920d464bf4e4267e6af8b66a418/05-knowledge/results/signed_frieze_cut_necklaces_20261206/README.md): cyclic cuts require an actual circular order in addition to a sign-word representation. Here the balanced signed switch and length inventory likewise do not imply the repaired graph has one cycle. The explicit disconnected switches test the distinction.

The [abstract structures atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/weil-foundations.md) separates carriers, marks and observers. The wheel and even the full singular series see the fixed coordinate set, not the marked cyclic edge set. This note prices that invisible freedom for two fixed charts; it does not prove a consecutive-prime occurrence, establish a bound on actual runs, or settle Gilbreath.
