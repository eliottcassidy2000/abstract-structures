# Thirteen-site Gilbreath wheel: phase spacing and prime-tuple weights

The four span-96 shapes have the same [least guard modulus 43#](https://github.com/eliottcassidy2000/math/blob/b3c10c3439286112f1ad627224f547d2869ead92/research/gilbreath-thirteen-site-minimum-crt-guard-modulus.md) but different [numbers of complete phases](https://github.com/eliottcassidy2000/math/blob/08e7d959fb458deeaa6b12ab339cda214a7a5381/research/gilbreath-43-primorial-exact-guard-phase-census.md). Putting their 15,182 *distinct* phase residues back in cyclic integer order gives an exact minimum gap of **173,479,330**, appearing four times and always between the two middle shapes. The largest cyclic gap is **9,836,912,518,844**. The minimum gap changes 12 odd-prime residues, not the six of the [minimum Hamming separation](https://github.com/eliottcassidy2000/math/blob/d8a8fbd7718e2f17439dc1b857325e34f8a4e86a/research/gilbreath-thirteen-site-guard-wheel-distance-six-two-one.md): CRT closeness and diagnostic closeness give different pairs. Only **62** complete phases start at or below 50 trillion, split 7/23/28/4, with earliest start 2,369,624,103,787. The spacing statement is about complete 43-wheel phases, not actual prime starts.

The independent partial-primality spectrum over the first sixteen periods counts 242,912 template/start pairs. Exactly one had as many as eleven marks pass trial division through 547 and the strong base-two test; none had twelve or thirteen pass. Passing alone is not a primality certificate. [Hardy's later search](https://github.com/eliottcassidy2000/math/blob/aad1f4905eb038b2cbcb74768e75a9c592f73fa7/research/gilbreath-thirteen-site-minimum-guard-progressions-no-uint64-start.md) gives a larger range for the different question of excluding thirteen passing marks. Neither test extends the unrestricted 50-trillion result.

## Conditional weighting makes a quantitative prediction

Let M = 43#, and G be the complete phase count for one shape. If the Hardy–Littlewood prime-tuple asymptotic holds for the finitely many progressions n=r+Mk in question, each admissible r has the **same main term** for its shape and indeed across all four shapes. For p dividing M the thirteen affine forms are nonzero constants mod p, yielding local factor (1-1/p)^(-13). For p outside M the forms forbid exactly 13 distinct classes: p is at least 47, all marked differences are multiples of six of absolute value at most 96, and none is divisible by p. Hence the local factor does not depend on r or the shape. Summing over the G phases therefore predicts an **outer-to-middle ratio of 2205/5386 among the minimally guarded prime packets**. Their marked primes would already be consecutive because the guard forces compositeness at every hole.

By contrast the predicted ratio for unrestricted marked prime packets is **3/4**, the ratio of total marked-admissible phases mod M; every local factor outside M still matches. The same prediction for unrestricted *consecutive* packets follows if the prime-tuple asymptotic also holds with each hole added in turn: each admissible augmentation is lower by a factor of order 1/log X, while an inadmissible augmentation has at most finitely many exceptional starts. Equivalently, for a single shape the conjectural fraction captured by the minimum guard is exactly G divided by its marked-admissible phase count. This separates a prediction about actual primes under an explicit hypothesis from raw and conditional CRT counts, not a proof of Gilbreath.

## Replay

The list branches over genuine admissible residues, paying for fresh covered holes. A phase at the minimum modulus cannot contain a redundant prime: dropping such a prime would contradict the minimum-modulus theorem (or simply the 13-odd-prime lower bound). Thus skipping branches that pay for no hole is exact. Only failed suffix states are memoized, so successful multiplicity is not lost. Reflection gives the other two **phase lists**, but their marked numbers are tested independently. Sorting and checking cyclic neighbors gives the global gap; for two different labels, sort their merged lists and check adjacent different labels.

```js
function replay() {
const P=[2,3,5,7,11,13,17,19,23,29,31,37,41,43];
const T=[[0,6,18,24,36,48,54,60,66,78,84,90,96],[0,6,12,24,30,42,54,60,66,72,84,90,96]];
const M=P.reduce((a,p)=>a*BigInt(p),1n);
const pop=x=>{let k=0;for(;x;x&=x-1n)k++;return k};
function phases(L){
const H=Array.from({length:47},(_,i)=>2+2*i).filter(x=>!L.includes(x));
const D=P.map(p=>({p,R:Array.from({length:p},(_,r)=>r).filter(r=>L.every(x=>(r+x)%p)).map(r=>[r,H.reduce((m,x,i)=>(x+r)%p?m:m|(1n<<BigInt(i)),0n)])}));
D.sort((a,b)=>Math.max(...b.R.map(x=>pop(x[1])))-Math.max(...a.R.map(x=>pop(x[1])))||a.p-b.p);
let tail=Array(D.length+1).fill(0),un=Array(D.length+1).fill(0n);const mul=[];
for(let i=D.length-1;i>=0;i--){const {p,R}=D[i], b=BigInt(p);tail[i]=tail[i+1]+Math.max(...R.map(x=>pop(x[1])));un[i]=R.reduce((u,x)=>u|x[1],un[i+1]);const q=M/b;let j=1n;while(q*j%b!==1n)j++;mul[i]=q*j;}
const out=[],bad=D.map(()=>new Set());let calls=0;
function dfs(i,m,a){calls++;if(i===D.length){if(!m)out.push(a%M);return !m;}
if(m&~un[i]||pop(m)>tail[i]||bad[i].has(m))return false;
let ok=false;for(const [r,b] of D[i].R){if(D[i].p!==2&&!(m&b))continue;
if(dfs(i+1,m&~b,a+BigInt(r)*mul[i]))ok=true;
}if(!ok)bad[i].add(m);return ok;
}
dfs(0,(1n<<36n)-1n,0n);return out.sort((a,b)=>a<b?-1:a>b?1:0);}
const A=T.map(phases);
A.push(...A.slice().reverse().map(v=>v.map(r=>(M-r-96n)%M).sort((a,b)=>a<b?-1:a>b?1:0)));
const mrg=A.flatMap((v,j)=>v.map(x=>[x,j])).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
const stats=(u,v)=>{const D=u===v?A[u].map(x=>[x,u]):[{...[]}];let a=(u===v?D:[...A[u].map(x=>[x,u]),...A[v].map(x=>[x,v])].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0));return gap(a,u!==v);};
function gap(a,cross){let lo=M,hi=0n,eq=[];for(let i=0;i<a.length;i++){const x=a[i],y=a[(i+1)%a.length],d=y[0]-x[0]+(i+1===a.length?M:0n);if(d>hi)hi=d;if(cross&&x[1]===y[1])continue;if(d<lo){eq=[];lo=d}if(d===lo)eq.push([String(x[0]),x[1],String(y[0]),y[1],P.filter(p=>d%BigInt(p)!==0n)]);}return [String(lo),String(hi),eq];}
const gaps = {g:gap(mrg,false), pair:A.map((_,u)=>A.map((_,v)=>stats(u,v)[0])), count:A.map(a=>a.filter(x=>x<=50000000000000n).length), first:A.map(a=>String(a[0]))};
const W=T.concat(T.slice().reverse().map(L=>L.map(u=>96-u).reverse())).map(L=>L.map(BigInt));
const small=[];for(let p=47;p<=547;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(i=>p%i))small.push(BigInt(p));
function survives(n){for(const p of small)if(n%p===0n)return false;
let d=n-1n,k=0;while(!(d&1n)){d>>=1n;k++}let a=2n,z=1n;for(let e=d;e;e>>=1n){if(e&1n)z=z*a%n;a=a*a%n}if(z===1n||z===n-1n)return true;
for(let i=1;i<k;i++){z=z*z%n;if(z===n-1n)return true}return false;}
const hist=Array(14).fill(0),highest=[];let best=0;
for(let j=0;j<4;j++)for(let k=0n;k<16n;k++)for(const r of A[j]){
const n=r+k*M;const ok=W[j].filter(u=>survives(n+u));hist[ok.length]++;
if(ok.length>=best){if(ok.length>best){highest.length=0;best=ok.length}highest.push([j,String(n),ok.map(String)]);}
}
return {gaps,hist,best,highest};
}
console.log(JSON.stringify(replay(),null,2));
```

## Archive transfers

- [Legendre frieze strips](https://github.com/eliottcassidy2000/math/commit/2ba93dab07b14a9a816914ff86a5a73d298ff29f): preserve ordered local labels instead of replacing a strip by its aggregate counts; here that distinction reveals the gap spectrum.
- [Quintic unibranch index obstruction](https://github.com/eliottcassidy2000/math/commit/782b48b6002eb22bf9348413fea62581ab318bf6): distinguish a local certificate from the existence of a global arithmetic object; a congruence guard is not a prime-tuple witness.
- [Odometer carry and triangle shield](https://github.com/eliottcassidy2000/math/commit/0af424342a9cd33ebc37c10e42f3192f2dfeb32c): numerical adjacency depends on carry, whereas counting changed phase coordinates gives a different invariant.
