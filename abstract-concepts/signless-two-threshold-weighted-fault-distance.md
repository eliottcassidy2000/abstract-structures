# Weighted fault distance for the signless graph read bank

[Euclid's two-threshold recovery test](https://github.com/eliottcassidy2000/absolute-shtuka/blob/285111dc14e0b8a481391dd2948476485356a249/sources/project11-signless-surplus-reads-two-threshold-precision.md) detects a missing vertex digit after a set of erasures is specified. Here allow heterogeneous erasure prices and find the exact cheapest set that can hide that digit. As in the [correlated Ferrers site calculation](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c7318093dcc8edd85c58b57213f80fec38936f21/notes/project11-correlated-faults-multi-axis-common-hyperplane.md), the choices have to be made on one shared marked carrier; independent local optima are not sufficient.

Work over a characteristic-zero DVR with uniformizer π, e=v(2). A pin at u returns y_u modulo π^h. An edge uv returns y_u+y_v modulo π^m. Costs attach to each named report, so duplicate depths or reports may be priced separately. A guaranteed vertex floor ℓ_u is not an erasable report. Fix a target vertex a and normalized precision t. Assign labels in {0,+,−}, require a to be nonzero and every vertex with ℓ_u≥t to be zero. Minimize the sum of:

1. Every pin at a nonzero label with h≥t.
2. Every edge of depth m≥t crossing from a zero to a nonzero label.
3. Every edge of depth m≥t+e joining identical nonzero labels.

The result is the exact minimum weighted support of a report difference that changes y_a modulo π^t. If a is already pinned by its integral floor, this minimum is infinite. For unit report costs, erasure budget s and wrong-answer budget f can be corrected in all cases iff 2f+s is strictly below this distance. Indeed two noisy words could only coincide outside losses if every distinguishing slot is either erased or assigned to one of the two error budgets. For vector recovery take the minimum over queried vertices at their own normalized thresholds.

**Proof.** For a label assignment, put actual homogeneous difference 0 or ±π^(t−1) at each vertex. Its violated reads have exactly the stated cost, including the dyadic paywall for same-sign nonzero neighbors. Conversely take any actual difference changing the target digit, and delete its nonzero reports. In the remaining threshold-t graph find the component S of a. No fixed floor or surviving depth-t pin in S can already force the requested digit. The stronger threshold-(t+e) graph in S must be bipartite by the two-threshold theorem. Give it bipartition signs, and give label zero outside S. Every charged report is one of those deleted. This proves equality and also shows why marking the bipartition only on the stronger graph is necessary.

## Two complexity regimes

When the entire stronger graph is bipartite, the sign cost can always be made zero. One ordinary s–t minimum cut solves the problem: use depth-t edges at their prices, force fixed-floor vertices to the sink, and attach depth-t pins to the sink at their prices. This includes the regime with only weak low-digit edges and explains when all physical-read optimization can be performed by connectivity.

For general dyadic input the cost contains MaxCut. At t=1 and π=2, take any graph G with one depth-two report of unit cost per edge. Add a target vertex joined to each old vertex by depth-one reports of price |E(G)|+1. A feasible all-nonzero assignment costs at most |E(G)|, so every optimum keeps the entire star and assigns a sign to every vertex of G. The only remaining costs are uncut edges in G, hence the exact distance is |E(G)|−MaxCut(G). The reduction also works with repeated unit-cost reports representing the expensive depth-one reads; it makes no claim of hardness for a simple bank with unit cost and no repeats. Even though checking a named surviving bank is easy, optimizing which of its reports can hide the digit need not be.

## Replay

Exhaustive search over actual residue vectors, with nonuniform prices, pins, floors and depths, agrees with the label minimum in 1,816 marked target tests on 240 instances over Z/2^H and Z/3^H. This prices the supplied graph chart, not the missing Lean arithmetic frame.

```js
function replay(total=240){
 let seed=81345231;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed>>>0},cost=()=>1+rnd()%7;
 let targets=0;
 for(let nCase=0;nCase<total;nCase++){
  let p=nCase%2?2:3,H=2+rnd()%2,Q=p**H,ee=p===2?1:0,n=2+rnd()%3;
  let floor=Array.from({length:n},()=>rnd()%2),edges=[],pins=[];
  for(let i=0;i<n;i++){if(rnd()%2)pins.push([i,1+rnd()%H,cost()]);for(let j=i+1;j<n;j++)if(rnd()%4)edges.push([i,j,1+rnd()%H,cost()]);}
  function byVector(x){let c=0;for(const [i,h,w] of pins)if(x[i]%(p**h))c+=w;for(const [i,j,h,w] of edges)if((x[i]+x[j])%(p**h))c+=w;return c;}
  for(let t=1;t<=H;t++){
   let full=Array(n).fill(Infinity),label=full.slice(),x=Array(n).fill(0);
   const f=(i)=>{if(i===n){let c=byVector(x);for(let j=0;j<n;j++)if(x[j]%(p**t))full[j]=Math.min(full[j],c);return;}
    for(let v=0;v<Q;v+=p**floor[i]){x[i]=v;f(i+1);}
   };
   f(0);
   const g=(i)=>{if(i===n){let c=0;for(const [i,h,w] of pins)if(h>=t&&x[i])c+=w;
    for(const [i,j,h,w] of edges)if((h>=t&&Boolean(x[i])!==Boolean(x[j]))||(h>=t+ee&&x[i]!==0&&x[i]===x[j]))c+=w;
    for(let j=0;j<n;j++)if(x[j])label[j]=Math.min(label[j],c);return;}
    for(let s of (floor[i]>=t?[0]:[-1,0,1])){x[i]=s;g(i+1);}
   };
   g(0);
   for(let j=0;j<n;j++){if(full[j]!==label[j])throw Error(JSON.stringify({edges,pins,p,t,n,j,floor,full,label}));targets++;}
  }
 }
 return {total,targets};
}
console.log(replay());
```
