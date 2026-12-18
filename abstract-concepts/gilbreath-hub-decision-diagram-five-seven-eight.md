# Choosing the hub bank by depth creates a genuine re-entry at eight

This checks the **depth-specific individually permissive prime-bank model** for the cap-291 hub, with 108 physical words and advance 60,060. It continues the [mandatory-offset ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/4e2f7bc32faef0426880620d5edabe4a5f6fa657/concepts/fixed-fiber-ledger/gilbreath-hub-mandatory-offset-clock.md), the [one-to-three census](https://github.com/eliottcassidy2000/math/blob/13e0fe85a352c9b949aa7d82cd4e281a6651bc6b/research/gilbreath-hub-global-joint-prime-banks-depth123.md), and the [four-to-seven phase-box counts](https://github.com/eliottcassidy2000/math/blob/6bf2c2b5ad56f43a309b6c68ba287f2819db7cea/research/gilbreath-hub-depth-four-seven-joint-prime-banks.md). The ledger retains exact physical offsets; the new question is what survives when each prime can select its own phase but all primes must agree on one physical sequence.

| Returns | Individually permissive primes from 17 through the automatic cutoff | Joint physical words |
|---:|---:|---:|
| 4 | 95 | 83,506 |
| 5 | 115 | 164,224 |
| 6 | 137 | 0 |
| 7 | 158 | 0 |
| 8 | 173 | **2,436,627,360,422** |

At five returns the **unique inclusion-minimal sufficient bank** is
`137,139,149,179,191,193,199,223,229,233`.
These are the ten primes that ever change the diagram in the computation order. Deleting each one while keeping *all* remaining permissive primes restores, respectively,
`120320,175296,11498304,112480,136576,400640,1219520,290816,305024,19328`
word sequences. Hence no other primes can substitute for any of the ten.

At seven returns there are 21 nontrivial individually permissive constraints. Every pair intersects, and **{199,241,263} is the only inconsistent triple**. To see the obstruction, use return/block coordinates starting at one, and digits starting at zero. Primes 199 and 263 each have one viable phase, while 241 has two. In its phase order, the first one clashes with 263 at (4,5), with digit sets {2} and {0,1}; the second clashes with 199 at (1,2), with digit sets {0} and {2}. Thus the two clashes reject both phases of 241; neither coordinate alone rejects both phases. This classifies triples, not larger inclusion-minimal obstructions.

At eight returns the bank again has survivors. This does not mean a seven-return obstruction has been bypassed with its guards still in place. A prime permissible at eight is automatically permissible at seven, but some seven-return tests disappear when the bank is recomputed.

## Exact symbolic count

Use the [five-block replay](https://github.com/eliottcassidy2000/math/blob/97d9112c5e8921cc5d35df01e1e93cdf74ef31e0/research/gilbreath-cap291-hub-five-blocks-exact-next-prime-clock.md) to construct `blocks`, including the deterministic connector blocks. Take the 108 physical offset sets `O` below. For each prime and phase, avoidance is a Cartesian product of choice sets on the five blocks per return: changing one block keeps the embeddings of all others. The code also checks the product cardinality directly against the enumerated compatible physical words at each phase used. OR over phases, then AND across primes. Identical suffixes merge in an ordered decision diagram; count paths with skipped coordinates multiplied by their alphabet sizes. No inclusion–exclusion approximation, residue-mass estimate, or probabilistic primality assumption enters. There are 180m+1 endpoints (neighboring returns share the joint), so larger primes are automatic. CRT gives a simultaneous phase only for each finite bank. Nothing here certifies actual consecutive primes or the prime-2 Gilbreath boundary.

```js
const O=blocks.reduce((S,B)=>S.flatMap(s=>B.map(x=>Array.from(new Set([...s,...x])))),[[]]);
function gen(m){const all=[],P=[];for(let p=2;p<=180*m+1;p++)if(P.every(q=>p%q)){P.push(p);if(p<17)continue;const R=Array.from({length:p},()=>[]);O.forEach((w,i)=>{const bad=new Uint8Array(p);for(const o of w)bad[(p-o%p)%p]=1;for(let r=0;r<p;r++)if(!bad[r])R[r].push(i);}); const H=R.map((_,r)=>Array.from({length:m},(_,j)=>R[(r+60060*j)%p])).filter(h=>h.every(q=>q.length));if(H.length)all.push({p,H,n:H.reduce((s,h)=>s+h.reduce((z,q)=>z*q.length,1),0)});}return all.sort((a,b)=>a.n-b.n||a.p-b.p);}
function solve(m){
const D=Array.from({length:5*m},(_,i)=>[3,3,2,2,3][i%5]);
const qs=O.map((_,n)=>{let v=[];for(const d of [3,2,2,3,3]){v.unshift(n%d);n=Math.floor(n/d);}return v;});
const dict=new Map(),A=[null,null],idx=[D.length,D.length];
function node(i,C){if(C.every(x=>x===C[0]))return C[0];const k=i+":"+C.join();if(dict.has(k))return dict.get(k);const n=A.length;A.push(C);idx.push(i);dict.set(k,n);return n;}
let memo;
function apply(a,b,and){ if(a===b)return a;if(a>b)[a,b]=[b,a];if(a<2)return and?(a===0?0:b):(a===0?b:1);
const k=a+":"+b;if(memo.has(k))return memo.get(k);
const i=Math.min(idx[a],idx[b]);const out=node(i,Array.from({length:D[i]},(_,j)=>apply(idx[a]===i?A[a][j]:a,idx[b]===i?A[b][j]:b,and)));memo.set(k,out);return out;}
const countMemo=new Map;
function count(n,i=0){if(!n)return 0n;if(i===D.length)return 1n;const k=n+":"+i;if(countMemo.has(k))return countMemo.get(k);
const c=idx[n]===i?A[n].reduce((s,x)=>s+count(x,i+1),0n):BigInt(D[i])*count(n,i+1);countMemo.set(k,c);return c;}
let all=gen(m), state=1, trace=[], roots=[];
for(const {p,H} of all){
let pstate=0;memo=new Map;
for(const h of H){
 let i=D.length,v=1;
 for(let j=m-1;j>=0;j--){
  const W=Array.from({length:5},()=>0);for(const w of h[j])qs[w].forEach((x,k)=>W[k]|=1<<x);
  if(W.reduce((s,x)=>s*((x&1)+((x>>1)&1)+((x>>2)&1)),1)!==h[j].length)throw Error("non-box");
  for(let k=4;k>=0;k--){i--;let mask=W[k];v=node(i,Array.from({length:D[i]},(_,j)=>mask&(1<<j)?v:0));}
 }
 pstate=apply(pstate,v,false);
}
roots.push([p,pstate]);memo=new Map;let both=apply(state,pstate,true);
if(both!==state)trace.push([p,String(count(both))]);state=both;
}
return {state,trace,all:all.length,nodes:A.length,val:String(count(state)),roots,apply,count,clear:()=>{memo=new Map}};
}
const expected={4:"83506",5:"164224",6:"0",7:"0",8:"2436627360422"};
for(const m of [4,5,6,7,8]){
 const z=solve(m);
 if(z.val!==expected[m])throw Error("count at "+m);
 const and=(x,y)=>{z.clear();return z.apply(x,y,true);};
 if(m===5){
  const privateCounts=[];
  for(const [p,r] of z.roots)if(r!==1){
   const v=z.roots.filter(([q])=>q!==p).reduce((x,[q,y])=>and(x,y),1);
   if(v!==z.state)privateCounts.push([p,String(z.count(v)-z.count(z.state))]);
  }
  if(JSON.stringify(privateCounts)!=="[[149,\"11498304\"],[199,\"1219520\"],[137,\"120320\"],[193,\"400640\"],[223,\"290816\"],[139,\"175296\"],[179,\"112480\"],[191,\"136576\"],[229,\"305024\"],[233,\"19328\"]]")throw Error("private margins");
 }
 if(m===7){
  const B=z.roots.filter(([p,r])=>r!==1),bad=[];
  if(B.length!==21)throw Error("bank");
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
   const r=and(B[i][1],B[j][1]);if(!r)throw Error("bad pair");
   for(let k=j+1;k<B.length;k++)if(!and(r,B[k][1]))bad.push([B[i][0],B[j][0],B[k][0]].sort((a,b)=>a-b));
  }
  if(JSON.stringify(bad)!=="[[199,241,263]]")throw Error("triples");
 }
}
```

## Three independent archive connections

- [Danger-comb seam invoice](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-1253-irredundant-tooth-word-pays-every-handoff.md): minimality there makes every interval handoff chargeable in disjoint geometric space. Here the parallel exact charge is a private word (and private sets for distinct primes are disjoint); a bank that merely changes a greedy intersection need not have that stronger property.
- [Frieze Pfaffian witness](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md): a named four-set witnesses failure of rank-two tournament realization. Here the two named block coordinates witness failure only after retaining which 241 phase chose each restriction. Just recording both block indices without the phase incidence would not be a certificate.
- [Higher Krawtchouk modes on tournament tilings](https://github.com/eliottcassidy2000/math/blob/55afd043d7a3bd4d272d5a32a9a65f07681f1b58/04-computation/krawtchouk_higher_s307.py): replace terminal 1 by a product-generating count to read the exact distance distribution to a chosen physical word; each non-reference branch at a coordinate multiplies its suffix polynomial by one power of the distance variable. This is a test for whether the recovered eight-return mass is concentrated in a few Hamming neighborhoods, not evidence of equidistribution.
