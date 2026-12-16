# Two shift-30 near misses cannot both be patched at cap 41

Using the [large-start near misses](https://github.com/eliottcassidy2000/math/blob/f4d8313f7d79e43e42b911e01c56396b4ad1dbf2/research/gilbreath-shift-thirty-four-completed-screen-union-and-near-miss-certificates.md), A is the first ten-site target and B the second thirteen-site target, keeping the reported masks as named targets regardless of how primality was established. These constraints are imposed on a fresh start, never on the original starts. All eleven prescribed endpoints stay protected.

**At cap 41,** the independent minimum numbers of unresolved sites in the whole window are **76** for A (three physical classes) and **73** for B (two classes). The unconstrained minimum is 72. So the second mask costs one additional unresolved site, and optimizing the first mask rather than pinning the published five residues drops its premium from six to four. The [flexible comparison at higher caps](https://github.com/eliottcassidy2000/math/blob/151dee8863e2b054945e6f408c69b0b27ce2db02/research/gilbreath-shift-thirty-flexible-target-cover-exact-premium.md) prices A separately. Requiring **both** masks is impossible at cap 41, even with no whole-window objective. The joint feasibility threshold is **43**, witnessed by this prime/residue bank:

```
(5,1) (11,9) (13,12) (17,8) (19,3) (23,18) (29,10) (31,2) (37,29) (41,32) (43,24)
```

In the feasibility recursion, any cover of an uncovered site uses one listed legal residue at a prime not yet chosen. Therefore branching on that site exhausts all solutions; marking a prime used prohibits picking incompatible residues from it. The window recursion is the [physical wheel optimizer](https://github.com/eliottcassidy2000/math/blob/c4b8e8c9540df820fd4131af70cb9c0b310d7212/research/weil-gilbreath-shift-thirty-physical-wheel-frontier-through-73.md), keeping the same exact coverage upper bound and adding a suffix-union necessity. A completed row is accepted only if no required address remains.

I screened indices 1 through 2,000,000 of each of the five cap-41 optima, ten million starts in total. Per mask, the endpoint small-prime survivor counts were 433 and 275. Neither bank retained any starts through the first six strong base-two endpoint tests. None gives an eleven-prime packet in these checks, and the finite obstruction says nothing about all larger starts.

```js
const E=[0,30,62,99,137,167,215,245,275,305,335], A=[32,95,161,191,236,242,285,294,312,324], B=[8,20,42,60,75,140,144,152,168,233,272,282,300], P=[3,5,7,11,13,17,19,23,29,31,37,41,43];
function possible(Q,T){const O=Q.flatMap((p,i)=>Array.from({length:p},(_,r)=>r).filter(r=>E.every(e=>e%p!==r)).map(r=>({p,r,i,m:T.reduce((z,x,j)=>z|((x%p===r?1:0)<<j),0)})).filter(x=>x.m));const table=T.map((_,i)=>O.filter(x=>x.m>>i&1));let n=0;const memo=new Set;
function go(U,Z){n++;if(!U)return [];let K=U*2**Q.length+Z;if(memo.has(K))return null;memo.add(K);let cand=null;for(let i=0;i<T.length;i++)if(U>>i&1){const L=table[i].filter(x=>!(Z>>x.i&1));if(!L.length)return null;if(!cand||L.length<cand.length)cand=L;}for(const a of cand){const z=go(U&~a.m,Z|1<<a.i);if(z)return [a,...z];}return null}
const r=go((1<<T.length)-1,0);return {r:r?.map(({p,r})=>[p,r])??null,n};}
if(possible(P.slice(0,12),[...A,...B]).r!==null||!possible(P,[...A,...B]).r)throw Error("joint cap");
function compute(L,Q,seed,T,lim){const E=Array.from({length:L},(_,j)=>[0,0,2,9,17,17,35][Math.min(j,6)]+30*j), I=Array.from({length:E.at(-1)-1},(_,i)=>i+1).filter(i=>!E.includes(i)),N=Math.ceil(I.length/32),O=Q.map(p=>Array.from({length:p},(_,r)=>r).filter(r=>E.every(e=>e%p!==r)).map(r=>{const m=new Uint32Array(N);I.forEach((h,j)=>{if(h%p===r)m[j>>>5]|=1<<(j&31)});return{r,m};})),A=O.map(()=>new Uint32Array(N)),B=O.map(a=>new Uint8Array(a.length)),root=new Uint32Array(N);
I.forEach((h,j)=>root[j>>>5]|=1<<(j&31));function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return Math.imul((x+(x>>>4))&0xf0f0f0f,0x1010101)>>>24;}function ol(x,y){let t=0;for(let j=0;j<N;j++)t+=pop(x[j]&y[j]);return t;}
const req=new Uint32Array(N);I.forEach((h,j)=>{if(T.includes(h))req[j>>>5]|=1<<(j&31)});const suf=Array.from({length:O.length+1},()=>new Uint32Array(N));for(let i=O.length-1;i>=0;i--){suf[i].set(suf[i+1]);for(const o of O[i])for(let j=0;j<N;j++)suf[i][j]|=o.m[j];}let x=root.slice();for(let i=0;i<O.length;i++){const y=O[i].find(y=>y.r===seed[i])??O[i].slice().sort((a,b)=>ol(b.m,x)-ol(a.m,x))[0];for(let j=0;j<N;j++)x[j]&=~y.m[j];}let opts=[];let best=lim,count=0,nodes=0,example=[]; const r=[];
function go(i,M,rem){nodes++;for(let j=0;j<N;j++)if(M[j]&req[j]&~suf[i][j])return;if(i===O.length){if(rem<best){best=rem;count=0;opts=[];}if(rem===best){count++;example=r.slice();opts.push(example);}return;}
let z=0;for(let k=i;k<O.length;k++){let max=0;for(let j=0;j<O[k].length;j++){const h=ol(M,O[k][j].m);if(h>max)max=h;if(k===i)B[i][j]=h;}z+=max;}if(rem-z>best)return;
const V=A[i];for(let k=0;k<O[i].length;k++){if(rem-z+(Math.max(...B[i])-B[i][k])>best)continue;const {r:a,m}=O[i][k];for(let j=0;j<N;j++)V[j]=M[j]&~m[j];r[i]=a;go(i+1,V,rem-B[i][k]);}}
go(0,root,I.length);return{L,p:Q.at(-1),best,count,nodes,example,opts};}

const Q=P.slice(0,12), x=compute(11,Q,[],A,76), y=compute(11,Q,[],B,73);
if([x.best,x.count,y.best,y.count].join()!=="76,3,73,2")throw Error("window costs");
```
