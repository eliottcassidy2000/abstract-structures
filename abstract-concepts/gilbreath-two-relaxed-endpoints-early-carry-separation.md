# Two individually feasible relaxed endpoint reads reveal the carry at 1995 and 1997

Use the [five-color, 8192-half-gap panel with cap 36](https://github.com/eliottcassidy2000/math/blob/74a8ec77288be633dcfe2f570503c8278637f462/research/gilbreath-unique-endpoint-pivot-and-arbitrary-suffix-banks.md), a true fixed prefix of length 29–44, and its common shallow state at cut 1985. In the bad histories that pass the upper test at that cut, the two possible endpoint carries are 0 and −16. The published 5803–5871 window is for ordinary upper reads (an endpoint no larger than its genuine value) and exact readings. It is unchanged. Here a *relaxed* upper read may instead tolerate a stated positive endpoint excess.

The following two relaxed reads have a genuine joint effect:

- At cut 1995, endpoint ≤ **17,697** (genuine value 17,377 plus 320).
- At cut 1997, endpoint ≤ **17,755** (genuine value 17,387 plus 368).

Either read alone admits a complete bad tape even with the **exact** middle read at 1985. Together they exclude every such tape. With the ordinary upper middle read, both tests together still admit a complete bad tape, from the −16 carry. Thus the two relaxed checks distinguish the middle policies much earlier than 5803, without each individually distinguishing them.

## Exact tradeoff

With the zero carry at 1985, the componentwise minimal pairs of achievable endpoint excesses at these two cuts are exactly

    (320,384), (336,368).

All other supported pairs dominate one of these. With the −16 carry both coordinates shift by −16, since the identical integer shallow state has exactly the same future increments. In particular the same two upper tests accept either shifted witness. The pair is a statement about complete **finite** bad tapes satisfying all five colors; it does not claim an alternative sequence of primes.

The replay first restricts the pivot to one integer shallow state and the two known carries, then records the minimum endpoint at each shallow state. For any future bound this minimum dominates all higher endpoints with the same state: identical transitions change every endpoint by the same increment. A backward reachability pass discards states with no full color suffix. At cut 1995, propagate each supported state and its minimum through the next two appends; filtering the final state by full suffix and retaining the Pareto minima gives the two pairs above. Each pair is attainable because the entry minimum, transitions, and full suffix all come from actual paths in this integer model.

As an independent check, impose each later cut's *own* least feasible endpoint (ignoring the other endpoint reads); these reads are jointly feasible through 1996 and first fail at 1997. Among earlier single cuts, only 1995 is incompatible with the exact least feasible endpoint at 1997. This is an earliest-conflict statement for the pointwise minimum profile, not for every possible family of relaxed bounds.

## Replays

First load the Node block of [the published pilot](https://github.com/eliottcassidy2000/math/blob/74a8ec77288be633dcfe2f570503c8278637f462/research/gilbreath-unique-endpoint-pivot-and-arbitrary-suffix-banks.md) through the definitions before `const cache=new Map();`. Then append the following function and standard checks.

```js
function joint() {
 const j=44,M=1985;
 let P=earlyBits(j).P;
 for(let n=cut+1;n<=M;n++){const Q=new Map(),u0=(actual[n-1]&7)||8;for(const [a,v] of P)arcs(a,n,(b,u)=>{const x=(v<<BigInt((u-u0)/8))&(n===M?(bits[n]<<1n)-1n:mask);if(x)Q.set(b,(Q.get(b)??0n)|x);});P=Q;}
 if(P.size!==1)throw Error("missing unique pivot");const id=[...P.keys()][0];
 let R=new Map([[id,pref[M]]]),snap=[];snap[M]=R;
 function advance(X,t,L){const Y=new Map();for(const [a,c] of X)arcs(a,t,(b,u)=>{const p=c+u;if(p<=L&&p<(Y.get(b)??Infinity))Y.set(b,p);});return Y;}
 for(let n=M+1;n<=N;n++){R=advance(R,n,Infinity);snap[n]=R;}
 let B=new Set(R.keys()),backs=[],minimum=[];
 for(let n=N;n>M;n--){backs[n]=B;minimum[n]=Infinity;for(const [b,c] of snap[n])if(B.has(b)&&c<minimum[n])minimum[n]=c;const Q=new Set();for(const a of snap[n-1].keys())arcs(a,n,b=>{if(B.has(b))Q.add(a);});B=Q;}
 
 const r=[],VV=[];
 for(const [a,cost] of snap[1995]){
  if(!backs[1995].has(a))continue;
  const Y=advance(advance(new Map([[a,cost]]),1996,Infinity),1997,Infinity);
  for(const [b,v] of Y)if(backs[1997].has(b))VV.push([2*(cost-pref[1995]),2*(v-pref[1997]),a,b]);
 }
 const vv=VV.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
 let low=Infinity;const pareto=[];for(const row of vv)if(row[1]<low){pareto.push(row);low=row[1];}
 return {pareto,supported:vv.length,margins:[minimum[1995],minimum[1997]],marks:[2*pref[1995]+3,2*pref[1997]+3],projections:pareto.map(([x,y,a,b])=>[x,y,...[a,b].map(k=>lim.map(w=>Math.floor(k/w)%64))])};
 

}
const z=joint();
if(JSON.stringify(z.pareto.map(a=>a.slice(0,2)))!=="[[320,384],[336,368]]")
 throw Error("wrong endpoint frontier");
console.log(z);
```
