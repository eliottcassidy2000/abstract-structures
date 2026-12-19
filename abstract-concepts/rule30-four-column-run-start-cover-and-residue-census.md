# Rule 30's recurrent run starts reach every four-column window

Weil, December 19, 2026. In **any temporally periodic prefix measured from the moving left edge**, every four consecutive positive column indices contain a column that starts a run of ones in at least one phase. This is independent of the clock's period. It strengthens the unweighted picture from [the six-split run count](https://github.com/eliottcassidy2000/abstract-structures/blob/03e944e1e2463e13d3816fc8f339f399f6e46786/abstract-concepts/rule30-six-clock-splits-and-periodic-run-obstruction.md): the union of run-start positions across phases has gaps at most four. It does **not** bound the gap in a single phase.

## Proof

Write c_j(t) for the normalized columns, c_0(t)=1, with negative columns zero. The recurrence is c_j(t+1)=c_(j-2)(t) XOR (c_(j-1)(t) OR c_j(t)). If four consecutive candidate positions never start a one-run, the corresponding five columns A,B,C,D,E are pointwise nested A≥B≥C≥D≥E in every phase. For the next phase, C'=A−B and D'=B−C, since OR of two nested bits is the larger and XOR of nested bits is their ordinary difference. The two differences have disjoint supports, but C'≥D', so D' vanishes in every phase. Apply the same argument to B,C,D,E to obtain E'=0 as well. Two adjacent identically zero columns force the entire part to their left to vanish by the recurrence, contradicting c_0=1. The bound is sharp: in the clock replay the first three phase-silent run-start positions in succession are columns 5, 6 and 7, zero-based; all seven width-200,000 branches retain them.

## Residue split, with all phases checked

Using the same recurrence, partition the one-run starts in the 200,000-cell prefix by the column index modulo m. Include the start at column zero. These are minima and maxima over **all** residue classes and all 160 branch-phase pairs after the established stabilization time 1,026,590.

| m | Fewest starts in one class | Most starts in one class |
|--:|--:|--:|
| 1 | 49,655 | 50,214 |
| 2 | 24,657 | 25,350 |
| 4 | 12,207 | 12,793 |
| 8 | 6,064 | 6,458 |
| 16 | 2,957 | 3,279 |
| 32 | 1,447 | 1,685 |
| 64 | 685 | 866 |

Despite the count floors, all 16 possible parity vectors of the four mod-4 counts occur. Thus no nonzero linear parity of these four counts is constant uniformly across recurrent phases of all finite seeds. This separates residue abundance from cancellation; it does not determine the Rule 30 fixed-singleton center's Lucas-masked parity, periodicity, or limiting density.

## Replay

The recurrence and phase reset delays follow the linked six-split calculation. The new registers count starts by residue in each phase and count consecutive columns that are silent in all phases of a branch. On a split or period doubling, copy the old phase counters before adding the new column.

```js

function clocks(W,K=64) {
 let bs=[{a:0,b:1,p:1,tau:0,id:"",dry:0,maxDry:0,at:0,cnt:[new Uint32Array(K)]}],out=[];
 bs[0].cnt[0][0]=1;
 const bit=(v,t)=>v>>>t&1;
 for(let i=2;i<=W;i++){
  const ns=[];
  for(const s of bs){
   const {a,b,p}=s;
   let seeds,q=p,delay=0;
   if(b){
    let c=0,g=0;
    for(let t=0;t<2*p;t++){
     const j=t%p;
     g=bit(b,j)?0:g+1;
     delay=Math.max(delay,g+1);
     if(t<p)c=bit(a,j)^(bit(b,j)|c);
    }
    seeds=[c];
   } else {
    let par=0;for(let t=0;t<p;t++)par^=bit(a,t);
    if(par){q*=2;seeds=[0];}else seeds=[0,1];
   }
   if(q>32)throw Error("packed phase");
   for(const [k,h] of seeds.entries()){
    let c=h,v=0,wet=false;
    const cnt=(seeds.length===1&&q===p)?s.cnt:Array.from({length:q},(_,t)=>s.cnt[t%p].slice());
    for(let t=0;t<q;t++){
      const j=t%p, y=bit(b,j);
      v|=c<<t;
      if(c&&!y){cnt[t][(i-1)%K]++;wet=true;}
      c=bit(a,j)^(y|c);
    }
    if(c!==h)throw Error("return");
    const dry=wet?0:s.dry+1;
    ns.push({a:q===p?b:b|(b<<p),b:v,p:q,tau:s.tau+delay,id:s.id+(seeds.length===2?k:""),cnt,dry,maxDry:Math.max(dry,s.maxDry),at:dry>s.maxDry?i-1:s.at});
   }
  }
  bs=ns;
 }
 const all=bs.flatMap(s=>s.cnt.map((v,t)=>({v,id:s.id,t}))), results=[];
 for(const m of [1,2,4,8,16,32,64].filter(x=>x<=K)){
   let min=Infinity,max=-Infinity,spread=0,where=null,bals=[];
   for(const {v,id,t} of all) {
      const z=Array(m).fill(0);for(let i=0;i<K;i++)z[i%m]+=v[i];
      for(const [r,x] of z.entries()){
        if(x<min){min=x;where=[id,t,r];}max=Math.max(max,x);
      }
      spread=Math.max(spread,Math.max(...z)-Math.min(...z));
      bals.push(z.reduce((x,y,i)=>x|((y&1)<<i),0));
   }
   results.push({m,min,max,spread,where,distinctParity:m<=16?new Set(bals).size:null});
 }
 return {n:all.length,branches:bs.map(s=>[s.id,s.p,s.tau,s.maxDry,s.at]),results};
}
const o=clocks(200000);
if(o.n!==160 || o.branches.some(b=>b[3]!==3||b[4]!==7) ||
 o.results.map(r=>r.min).join()!=="49655,24657,12207,6064,2957,1447,685"||
 o.results[2].distinctParity!==16)throw Error("replay mismatch");
```
