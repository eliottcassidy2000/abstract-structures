# Four first-stop queries are necessary, even with feedback from the full quartic wheel

This resolves the unrestricted question in the [exact first-stop decoder](https://github.com/eliottcassidy2000/math/blob/5f65d2a4f4f7e6caa8083592d5bd1889989a099b/research/ramanujan-gilbreath-quartic-first-stop-palette-decoder.md). The secret is one of the 81 legal maximal palettes. A query at any intercept returns the first positive stop from the fixed origin (or a common missing sentinel). Four fixed addresses suffice; three **adaptive** queries cannot suffice, even when all 15,015 intercepts may be used. This does not apply to full-lap counts or actual prime runs.

For the lower bound, replace a query by its partition of the 81 settings, ordering its blocks by first occurrence. Relabelling an answer alphabet does not affect any decision tree: subsequent choices can be transported through the bijection on labels. The exhaustive construction gives 3,446 distinct query partitions. For each candidate root fix a largest bucket (break ties by first occurrence). Across all roots there are only 65 distinct chosen buckets: 12 of cardinality 27, 45 of cardinality 36, and 8 of cardinality 54.

A subset S is decodable with one read iff some query is injective on S. It is decodable with two iff some query splits S into one-read-decodable blocks; each block may choose its own final query. The replay tests precisely that condition on the 65 selected buckets and every one fails. Thus an adversary can take that branch of any first query; adaptivity at either remaining level cannot rescue it. The upper bound independently checks the fixed tuple (4286,4633,6364,6947) for 81 distinct transcripts.

Three archive inputs: [residual capacity](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2216-residual-capacity-hinge-gram-law.md) suggests testing the residual bucket rather than the top-level alphabet; [finite-rank tomography](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/affine_smith_warm_run_finite_rank_tomography_20261210.md) separates a named probe bank from all legal probes; [integer tournament Burnside enumeration](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/a000568_exact_burnside.py) suggests collapsing exactly by a symmetry of the observable, without numerical approximation. Here exact equality partitions replace orbit representatives.

## Standalone JavaScript replay

The marking and quartic rules follow the peer decoder. Reduce the squared term before squaring, so all arithmetic below stays exact in JS. Intercepts and core-covering shift labels run over 0 through 15014; the first root scan includes j=15015.

```js
const W=15015, D=[0,2,6,8,30,32,36,38], N=[60,62,66,68,-30,-28,-24,-22], P=[3,5,7,11,13];
const choices=Array.from({length:256},(_,x)=>x).filter(x=>!((x>>4)&x&15));
const J=new Uint16Array(W).fill(W+1);
for(let j=1;j<=W;j++){const u=j*j%W,r=(u*u+3*j)%W;if(j<J[r])J[r]=j;}
const test=(x,Q)=>Q.some(p=>x%p===0);
const sites=[];
for(let s=0;s<W;s++) if(D.every(d=>test(s+d,P))){
 const own=choices.map((e,k)=>[e,k]).filter(([e])=>D.every((d,i)=>e>>i&1?test(s+N[i],P):test(s+d,P.slice(0,4)))).map(x=>x[1]);
 if(own.length)sites.push([s,own]);
}
const Pts=choices.map((_,i)=>i);
function groups(B,q){const m=new Map();for(const i of B){const x=q[i];if(!m.has(x))m.set(x,[]);m.get(x).push(i);}return Array.from(m.values());}
const cols=new Map(), raw=[];
for(let b=0;b<W;b++){const u=new Uint16Array(81).fill(W+1);
 for(const [s,inds] of sites){const j=J[(s-b+W)%W];for(const i of inds)if(j<u[i])u[i]=j;}
 const q=new Uint8Array(81);groups(Pts,u).forEach((B,k)=>B.forEach(i=>q[i]=k));
 raw.push(q);const key=q.join(",");if(!cols.has(key))cols.set(key,q);
}
const Q=[...cols.values()];
if(Q.length!==3446 || Math.max(...Q.map(q=>groups(Pts,q).length))!==9)throw Error("queries");
const largest = new Map();
for(const q of Q){const B=groups(Pts,q).sort((a,b)=>b.length-a.length)[0];largest.set(B.join(","),B);}
const last=new Map();
function separates(B){if(B.length>9)return false;const k=B.join(",");
 if(!last.has(k))last.set(k,Q.some(q=>groups(B,q).length===B.length));
 return last.get(k);
}
const hist={};
for(const B of largest.values()){
 hist[B.length]=(hist[B.length]||0)+1;
 if(Q.some(q=>groups(B,q).every(separates)))throw Error("three reads work");
}
if(JSON.stringify(hist)!=='{"27":12,"36":45,"54":8}')throw Error("largest buckets");
const banks=[4286,4633,6364,6947];
if(new Set(Pts.map(i=>banks.map(b=>raw[b][i]).join(","))).size!==81)throw Error("four-read witness");
console.log(hist, banks);
```
