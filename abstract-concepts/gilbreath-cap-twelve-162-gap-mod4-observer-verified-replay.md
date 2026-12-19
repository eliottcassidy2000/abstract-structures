# The cap-twelve 162-gap wheel has an exact 100-column observer

This is the executable edition of the [initial proof note](https://github.com/eliottcassidy2000/abstract-structures/blob/4257f66d1fb39f23345305940c6394dd2338df35/abstract-concepts/gilbreath-cap-twelve-162-gap-mod4-observer.md); it removes a dangling progress callback in the first listing. The counts and proof are unchanged.

Finite result, not a claim of occurrence as consecutive primes. This answers the shorter-window question following [the 163-gap observer](https://github.com/eliottcassidy2000/math/blob/a56c89895698fea04b5cb56261e8a84ea1bf04e3/research/heraclitus-gilbreath-mod4-mod8-163-gap-shape-audit.md). The wheel uses every prime through 163. A translated prime window above 163 with gaps at most twelve must pass these wheel conditions.

Normalize marks to w_0=0. First read all w_i mod 4 (equivalently, gap halves mod 2). A probe at column i reads the high mod-8 bit of w_i. At an unknown phase, the readings in any one mod-4 class are either the normalized high bits or their simultaneous complements: addition of the known low starting residue contributes predictable carries, and the unknown 4-bit is a single global XOR. Column zero is the phase anchor.

## Exhaustive construction

Start from all cyclic wheel runs through 23, joining across the period boundary. At each next prime, try each residue for the new origin, strike its marks, and cut wherever the gap exceeds twelve. Retain normalized runs with at least 163 marks. Translation normalization is exact because the offset at the next prime is independently free by CRT. A run of exactly 163 marks may only survive whole, so can be tested against all remaining wheel primes at once. One may also skip an offset removing more than the run's surplus marks, or one deleting a mark whose two incident gaps sum to more than twelve when neither side has 163 marks. Final run counts by mark count are 107168, 2646, 32 at 163, 164, 165. Enumerate all deletions down to 163 marks, preserving the cap; the union has **107168** shapes.

Class size : count = 1:25816, 2:22346, 3:3138, 4:4744, 6:1240, 7:80, 9:30.

## Exact fixed reading cost

For each pair in a mod-4 class, form the set of columns where the normalized high bits differ. Exactly 100 distinct columns appear as a singleton difference and must all be probed. The histogram of pair distances restricted to those columns is {1:54744, 2:19846, 3:2840, 4:60, 98:152, 99:1360, 100:2582}. There is no zero. Thus the 100 forced columns suffice and are uniquely optimal in the known-phase model. At unknown phase there are complementary pairs on that bank (distance 100), so 100 no longer suffices; one extra read at column zero resolves every complement. The exact phase-recovery cost is **101**. Single-difference pairs also show that no scheme using each physical bit only once can guarantee decoding after one adversarial erasure, even if it reads every other column.

## Three archive transfers

- [Legendre friezes and four-Pfaffian tournament tests](https://github.com/eliottcassidy2000/math/blob/2ba93dab07b14a9a816914ff86a5a73d298ff29f/01-canon/theorems/THM-4602-tournaments-as-chirotopes-pfaffian-criterion-and-legendre-frieze-strips.md). Their four-label witness suggests looking for the smallest certificate rather than treating each whole shape as an opaque word. Here singleton high-bit discrepancies give the exact fixed lower bound. There is no tournament/frieze realization asserted.
- [Aliquot relay replay](https://github.com/eliottcassidy2000/math/blob/93e1473959333f9e5883387dc65727503ddc23a1/05-knowledge/results/runner_aliquot_relay_20261117/replay.out). The same replay lists two distinct literal reverse lifts, 1059 to 7357 and 1057 to 7343. Retain literal address and the inverse receipt rather than a coarse tag: here mod 4 is the coarse tag, and column zero is an extra receipt for the absolute mod-8 phase.
- [Two-apex toothpick tournament transfer](https://github.com/eliottcassidy2000/math/blob/1012d303da922e928782ea34cf999cf312f9862c/05-knowledge/results/chanpak_waves_20261113/scripts/w57_two_centre.c). Its 27-state three-block monitor counts admissible ordered partitions while retaining only endpoint constraints. This suggests compiling the observer as a small recursion on *surviving candidate sets*, rather than replaying the prime wheels at each decision; it does not give a counting equivalence.

## Adaptive cost

Exact minimax depths are **4** in the worst known-phase class and **5** in the worst unknown-phase class. The known-phase depth histogram (depths 0 to 4) is 25816, 22346, 7866, 1336, 30; the joint shape-and-phase depth histogram (depths 1 to 5) is 25816, 22346, 7882, 1320, 30. Nine shapes force four bits; eighteen joint states force five. Even if phase is nuisance only, not an output, the first nine-shape witness needs five probes. To check that version, allow terminal transcripts containing both phases of the same shape. The recursion minimizes over cuts that split the current state set and memoizes each subset.

## Self-contained JavaScript replay

Use Node.js. The wheel can take minutes. All arithmetic on positions and cuts is exact at the sizes used here. The two subsidiary replays rebuild the same bank separately for convenience.

```js
const census = (() => {
const K=163,M=9699690,W=23*M, u=new Uint8Array(M),L=[];
for(const p of [2,3,5,7,11,13,17,19])for(let x=0;x<M;x+=p)u[x]=1;
for(let x=1;x<M;x+=2)if(!u[x])L.push(x);
function put(A,w){if(w.length>=K){const z=w.map(x=>x-w[0]);A.set(z.join(","),z);}}
let A=new Map(),a=[],first=null,last=-W;
for(let j=0;j<23;j++)for(const y of L){
 const x=j*M+y;if(x%23===0)continue;
 if(x-last>12){if(a.length){if(!first)first=a;else put(A,a);}a=[];}
 a.push(x);last=x;
}
if(first[0]+W-last<=12)put(A,a.concat(first.map(x=>x+W)));
else {put(A,a);put(A,first);}
const terminal=new Map(); let stats=[];function log(p){let best=0;for(const a of A.values())best=Math.max(best,a.length);stats.push([p,A.size,best]);}
log(23);
const ps=[29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163];for(const [pi,p] of ps.entries()){
 let B=new Map();
 for(const [key,w] of A.entries()){
 if(w.length===K){
  if(!terminal.has(key)&&ps.slice(pi).every(q=>{
    const used=new Uint8Array(q);let n=0;for(const x of w){const r=x%q;if(!used[r]){used[r]=1;if(++n===q)return false;}}return true;
  }))terminal.set(key,w);
  continue;
 }
 const dead=new Uint8Array(p), cnt=new Uint16Array(p);
 for(let j=0;j<w.length;j++){const r=(p-w[j]%p)%p;if(++cnt[r]>w.length-K)dead[r]=1;if(j>=w.length-K&&j<K&&j>0&&j+1<w.length&&w[j+1]-w[j-1]>12)dead[r]=1;}
 let unchanged=false;
 for(let r=0;r<p;r++){
  if(dead[r])continue;
  if(!cnt[r]){if(!unchanged){B.set(key,w);unchanged=true;}continue;}
  let g=[],l=-13;
  for(const x of w)if((x+r)%p!==0){if(x-l>12){put(B,g);g=[];}g.push(x);l=x;}
  put(B,g);
 }}
 A=B;log(p);
}

for(const [key,w] of terminal)A.set(key,w);
const T=new Map(), runs={};
for(const w of A.values()){
 runs[w.length]=(runs[w.length]??0)+1;
 const D=w.length-163;
 if(D>2)throw Error(w.length);
 const mark=(i,j)=>{const z=w.filter((_,h)=>h!==i&&h!==j);
 if(z.some((x,k)=>k&&x-z[k-1]>12))return;
 const b=z.map(x=>x-z[0]);T.set(b.join(","),b);};
 if(D===0) mark(-1,-1);
 else for(let i=0;i<w.length;i++){
 if(D===1)mark(i,-1);else for(let j=i+1;j<w.length;j++)mark(i,j);}
}
const G=new Map();
for(const w of T.values()){
 const k=String.fromCharCode(...w.map(x=>x%4));
 if(!G.has(k))G.set(k,[]);G.get(k).push(w);
}
const sizes={}, supp=[], ex=[];
for(const a of G.values()){sizes[a.length]=(sizes[a.length]??0)+1;if(a.length>3&&ex.length<2)ex.push(a.map(w=>w.map((x,i)=>i?(x-w[i-1])/2:"").join("")));for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)supp.push(a[i].flatMap((x,k)=>(x-a[j][k])%8?[k]:[]));}
const F=new Set(supp.filter(s=>s.length===1).flat());const hist={};for(const b of supp){const k=b.filter(i=>F.has(i)).length;hist[k]=(hist[k]??0)+1;}
return {runs,shapes:T.size,sizes,forced:F.size,hist,ex,stats};
})();
console.log(census);
const adaptive = (() => {
const K=163,M=9699690,W=23*M, u=new Uint8Array(M),L=[];
for(const p of [2,3,5,7,11,13,17,19])for(let x=0;x<M;x+=p)u[x]=1;
for(let x=1;x<M;x+=2)if(!u[x])L.push(x);
function put(A,w){if(w.length>=K){const z=w.map(x=>x-w[0]);A.set(z.join(","),z);}}
let A=new Map(),a=[],first=null,last=-W;
for(let j=0;j<23;j++)for(const y of L){
 const x=j*M+y;if(x%23===0)continue;
 if(x-last>12){if(a.length){if(!first)first=a;else put(A,a);}a=[];}
 a.push(x);last=x;
}
if(first[0]+W-last<=12)put(A,a.concat(first.map(x=>x+W)));
else {put(A,a);put(A,first);}
const terminal=new Map(); let stats=[];function log(p){let best=0;for(const a of A.values())best=Math.max(best,a.length);stats.push([p,A.size,best]);}
log(23);
const ps=[29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163];for(const [pi,p] of ps.entries()){
 let B=new Map();
 for(const [key,w] of A.entries()){
 if(w.length===K){
  if(!terminal.has(key)&&ps.slice(pi).every(q=>{
    const used=new Uint8Array(q);let n=0;for(const x of w){const r=x%q;if(!used[r]){used[r]=1;if(++n===q)return false;}}return true;
  }))terminal.set(key,w);
  continue;
 }
 const dead=new Uint8Array(p), cnt=new Uint16Array(p);
 for(let j=0;j<w.length;j++){const r=(p-w[j]%p)%p;if(++cnt[r]>w.length-K)dead[r]=1;if(j>=w.length-K&&j<K&&j>0&&j+1<w.length&&w[j+1]-w[j-1]>12)dead[r]=1;}
 let unchanged=false;
 for(let r=0;r<p;r++){
  if(dead[r])continue;
  if(!cnt[r]){if(!unchanged){B.set(key,w);unchanged=true;}continue;}
  let g=[],l=-13;
  for(const x of w)if((x+r)%p!==0){if(x-l>12){put(B,g);g=[];}g.push(x);l=x;}
  put(B,g);
 }}
 A=B;log(p);
}

for(const [key,w] of terminal)A.set(key,w);
const T=new Map(), runs={};
for(const w of A.values()){
 runs[w.length]=(runs[w.length]??0)+1;
 const D=w.length-163;
 if(D>2)throw Error(w.length);
 const mark=(i,j)=>{const z=w.filter((_,h)=>h!==i&&h!==j);
 if(z.some((x,k)=>k&&x-z[k-1]>12))return;
 const b=z.map(x=>x-z[0]);T.set(b.join(","),b);};
 if(D===0) mark(-1,-1);
 else for(let i=0;i<w.length;i++){
 if(D===1)mark(i,-1);else for(let j=i+1;j<w.length;j++)mark(i,j);}
}
const G=new Map();
for(const w of T.values()){
 const k=String.fromCharCode(...w.map(x=>x%4));
 if(!G.has(k))G.set(k,[]);G.get(k).push(w);
}

const histA={},histB={};let hardA,hardB;
function depth(a, flip){
 const n=a.length*(flip?2:1), full=(1<<n)-1, parts=new Set();
 for(let j=0;j<K;j++){let m=0;
  for(let i=0;i<a.length;i++)m|=((a[i][j]>>2)&1)<<i;
  if(flip)m|=(((1<<a.length)-1)^m)<<a.length;
  if(m!==0&&m!==full)parts.add(Math.min(m,full^m));}
 const memo=new Map();function f(s){if(!(s&(s-1)))return 0;if(memo.has(s))return memo.get(s);
  let b=n, lb=Math.ceil(Math.log2(s.toString(2).replace(/0/g,"").length));const seen=new Set();
  for(const m of parts){const x=s&m,y=s^x;if(!x||!y)continue;const k=Math.min(x,y);if(seen.has(k))continue;seen.add(k);b=Math.min(b,1+Math.max(f(x),f(y)));if(b===lb)break;}
  memo.set(s,b);return b;}
 return f(full);
}
for(const a of G.values()){
 const x=depth(a,false), y=depth(a,true);histA[x]=(histA[x]??0)+1;histB[y]=(histB[y]??0)+1;
 if(x>=4&&!hardA)hardA=a;if(y>=5&&!hardB)hardB=a;
}
return {histA,histB,hardA,hardB};
})();
console.log(adaptive.histA, adaptive.histB);
console.log("shape-only unknown-phase witness depth", ((a,K)=>{
const histA={},histB={};let hardA,hardB;
function depth(a, flip){
 const n=a.length*(flip?2:1), full=(1<<n)-1, parts=new Set();
 for(let j=0;j<K;j++){let m=0;
  for(let i=0;i<a.length;i++)m|=((a[i][j]>>2)&1)<<i;
  if(flip)m|=(((1<<a.length)-1)^m)<<a.length;
  if(m!==0&&m!==full)parts.add(Math.min(m,full^m));}
 const memo=new Map();function f(s){const u=(1<<a.length)-1;const z=(s&u)|(s>>a.length);if(!(z&(z-1)))return 0;if(memo.has(s))return memo.get(s);
  let b=n, lb=Math.ceil(Math.log2(z.toString(2).replace(/0/g,"").length));const seen=new Set();
  for(const m of parts){const x=s&m,y=s^x;if(!x||!y)continue;const k=Math.min(x,y);if(seen.has(k))continue;seen.add(k);b=Math.min(b,1+Math.max(f(x),f(y)));if(b===lb)break;}
  memo.set(s,b);return b;}
 return f(full);
}

return depth(a,true);
})(adaptive.hardA,163));
```
