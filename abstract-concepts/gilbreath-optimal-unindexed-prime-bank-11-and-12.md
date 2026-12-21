# Eleven witnesses are necessary to exclude the expensive peak assignment

In the cutoff-2,909 window [967754,968226], the true prime at rank 968185 is 14,957,633. [Gauss's bank](https://github.com/eliottcassidy2000/math/blob/d79ee6652f6f4d2bc2f1a3a30c9718a83372b9e2/research/gauss-gilbreath-peak-unindexed-prime-bank-width61.md) uses eleven unindexed prime values to exclude the genuine but misplaced prime 14,957,573 from this rank and gives fold width 61. Gauss established inclusion-minimality within that bank. In fact **eleven is the global optimum** over every unindexed prime-value bank in the window for excluding that assignment. There are exactly **24** optimal banks.

The rank can also be totally pinned with a bank of **twelve**, and no smaller bank suffices. Add true prime 14,957,573 as an *unindexed* witness to Gauss's bank: requiring inclusion of a prime somewhere can help rule out putting it in the wrong place when combined with other witnesses. There are also exactly 24 globally optimal full-pinning banks. Bank-size optima for excluding individual rivals 14,957,581 and 14,957,653 are five and two respectively, each with one optimal bank. None of these lower bounds concerns achieving a given fold width by excluding no particular assignment.

## Compiler

Consider the layered directed graph of candidate primes at the indexed ranks, with strictly increasing edges, and restrict the disputed rank to whichever rivals we wish to exclude. Each requested value is selected from the true prime list of the window, equivalently all genuine primes between its fixed outer endpoints. A bank is feasible on a rival tape iff these requested values can all be visited in numeric order. This is exact even though an individual value may occur at several ranks.

For each true prime x, group its candidate vertices by that value. For a selected bank prefix ending at x, retain a mask M of vertices of value x that can be reached after visiting all earlier selected values. No other history is needed. Appending y>x sends M to the y-vertices reachable from any member of M; unrestricted intermediate vertices serve as filler ranks. Record the least number of observations for each pair (x,M), and add counts on ties. The mandatory endpoint primes cost nothing. A zero mask at the right endpoint is precisely a bank excluded by every rival path. The recursion considers each increasing bank once, by its unique penultimate selected value. Longer histories with the same mask cannot improve final cost. Values outside the fixed endpoints cannot constrain this window.

## Replay

In the [narrower-window replay](https://github.com/eliottcassidy2000/math/blob/88e8713d75e6bdc35cc52cc457f699cb9d5130c3/research/gilbreath-two-anchor-wheel-2909-narrower-windows.md), replace the final loop starting at `let worst=null` with the following. The count computation uses at most eight masks at any single selected value in the expensive and all-rival cases.

```js

function absent(menus, actual, r, v){
 const B=menus.map((a,i)=>i===r?a.filter(x=>Array.isArray(v)?v.includes(x):x===v):a),N=B.length-1,loc=new Map(actual.map(x=>[x,[]]));
 let prev=[],nodes=[],edges=0;
 for(let i=0;i<=N;i++){
  const next=[];for(const x of B[i]){
   let anc=0n;
   if(i)for(const y of prev)if(y.x<x){anc|=y.anc|y.bit;edges++;}
   const slots=loc.get(x);let bit=0n;
   if(slots){bit=1n<<BigInt(nodes.length);const q={x,i,anc,bit};nodes.push(q);slots.push(q);}
   next.push({x,anc,bit});
  }
  prev=next;
 }
 const dp=actual.map(()=>new Map());
const ways=actual.map(()=>new Map()); ways[0].set(1n,1n); dp[0].set(1n,[]);
 for(let j=1;j<=N;j++){
  const dest=loc.get(actual[j]);
  for(let i=0;i<j;i++)for(const [m,w] of dp[i]){
   let q=0n;for(const d of dest)if(d.anc&m)q|=d.bit;
   const cand=j===N?w:[...w,actual[j]], best=dp[j].get(q);
   if(!best||cand.length<best.length){dp[j].set(q,cand);ways[j].set(q,ways[i].get(m));}else if(cand.length===best.length){ways[j].set(q,ways[j].get(q)+ways[i].get(m));}
  }
 }
 const cnt=new Map();let shortest=dp[N].get(0n);
 for(let i=0;i<dp.length;i++)cnt.set(dp[i].size,(cnt.get(dp[i].size)||0)+1);
 return {shortest,num:String(ways[N].get(0n)),edges,nodes:nodes.length,sizes:[...cnt],reachableEnd:dp[N].size};
}

const l=967754,h=968226,r=968185-l,actual=P.slice(l,h+1);
const menus=[];
for(let i=l;i<=h;i++){
 const a=[];
 for(let j=Z.E[i];j<=Z.L[i];j++)if(!((Z.C[j]^Z.pr[i])&2))a.push(Z.C[j]);
 menus.push(a);
}
if(menus[0].length!==1||menus.at(-1).length!==1||
   actual[r]!==14957633||String(menus[r])!=="14957573,14957581,14957633,14957653")
 throw Error("wrong fixture");
const rivals=[14957573,14957581,14957653];
const out=[...rivals,rivals].map(v=>absent(menus,actual,r,v));
if(String(out.map(q=>q.shortest.length))!=="11,5,2,12"||
   String(out.map(q=>q.num))!=="24,1,1,24")throw Error("optimum");
return out;
};
console.log(replay(2909));
```

## Connections

- [Forced-collar entropy blindness](https://github.com/eliottcassidy2000/math/blob/b01dd459da8de18ef17e82ffed53149f03e0224f/research/euclid-gilbreath-peak-entropy-blindness-and-forced-collar.md): a reading can change the full path count and still leave the rival-mask state unchanged. Here such a read cannot help an optimal bank.
- [Named live ports](https://github.com/eliottcassidy2000/math/blob/753294bb30f9403920e07bcf200b3750b28df3c2/research/fermat-gilbreath-minimum-live-port-basis-at-language-cuts.md): each mask is a set of rank ports for one physical value. Collapsing to the list of values would forget their viable placements.
- [Integral face tensors](https://github.com/eliottcassidy2000/abstract-structures/blob/d6f1a83058f09e3bd75e20e1eaf2928e94186c4e/abstract-concepts/gilbreath-integral-face-tensor-spectrum-and-prime-alias.md): contracting along the *named* old boundary first is what makes composition exact. Here the scalar raw witness is preserved while the irregular rank boundary remains hidden.

This is a finite rank-identification certificate, not a new wheel cutoff or a proof about the prime-gap wall at unbounded depth.
