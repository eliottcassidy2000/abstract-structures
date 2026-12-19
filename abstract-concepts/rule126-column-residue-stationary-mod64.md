# Rule 126 crossing columns: the parity-conditioned law holds modulo 64

For a uniformly chosen column of an expanding dyadic cross-reset block, each even residue of the Rule 126 crossing-triple count modulo 64 tends to **1/96**, each odd residue to **1/48**. This extends [the exact modulo 32 certificate](https://github.com/eliottcassidy2000/abstract-structures/blob/4af723d4265c48380d6b2deec7319bed3aca0796/abstract-concepts/rule126-column-residue-stationary-mod32.md) and [Hardy's lower precisions](https://github.com/eliottcassidy2000/math/blob/01ee160f58387e0c0ce6613242868a2161d30e3f/research/hardy-rule126-column-counts-dyadic-residue-limiting-law.md).

There are 920,800 reachable rows of the [six-coordinate integer reader](https://github.com/eliottcassidy2000/math/blob/4c5bc018884eb5f88f473d11fac6162651ddc310/research/rule126-crossing-column-six-dimensional-minimal-linear-reader.md) reduced modulo 64, and 338,560 distinct continuation states. Both graph reachability tests and a self-loop give an irreducible aperiodic chain. Its exact stationary distribution has common denominator **4,427,151,022,665,105,408,000**, or 15·2²⁰·65535²·65537. The factor 15 is needed in this successful reconstruction: simply rounding using 2²⁰·65535²·65537 gives the correct-looking residue sums but fails 512 of the individual stationary equations. This is not a claim that the displayed common denominator is minimal. The proof uses fixed-point iterations solely to propose integer weights, then checks each incoming equation, positivity, normalization, and the parity-conditioned histogram exactly. There is no assertion here for larger moduli or Rule 30.

```js
const T=[[[0,1,0,0,0,0],[-1,2,0,0,0,0],[4,1,1,-1,0,0],[0,0,0,0,1,0],[-4,9,0,0,0,0],[14,2,3,-3,0,0]],[[0,0,1,0,0,0],[0,0,0,1,0,0],[-1,0,2,0,0,0],[0,0,0,0,0,1],[-3,0,6,4,0,-1],[-2,0,2,0,0,1]]], F=[1,1,2,3,7,5];
const q=64, S=[[1,0,0,0,0,0]], N=[], O=[], ids=new Map([[1,0]]);
const key=v=>v.reduceRight((a,b)=>a*q+b,0);
for(let i=0;i<S.length;i++){
 const a=S[i];O.push(a.reduce((s,x,j)=>s+x*F[j],0)&63);
 N.push(T.map(M=>{
  const v=M[0].map((_,j)=>a.reduce((s,x,k)=>s+x*M[k][j],0)&63);
  const code=key(v);
  if(!ids.has(code)){ids.set(code,S.length);S.push(v);}
  return ids.get(code);
 }));
}
let C=O,m=q;
for(;;){
 const D=new Map(),New=new Int32Array(N.length);
 N.forEach(([a,b],j)=>{
  const k=m<100000?(C[j]*m+C[a])*m+C[b]:C[j]+','+C[a]+','+C[b];
  if(!D.has(k))D.set(k,D.size);New[j]=D.get(k);
 });
 C=New;if(m===D.size)break;m=D.size;
}
if(S.length!==920800||m!==338560)throw Error("size");
const c=new Int32Array(m).fill(-1),d=new Int32Array(m),L=new Int32Array(m);
N.forEach(([a,b],i)=>{
 const k=C[i];
 if(c[k]!==-1&&(c[k]!==C[a]||d[k]!==C[b]||L[k]!==O[i]))throw Error("unstable class");
 c[k]=C[a];d[k]=C[b];L[k]=O[i];
});
const R=Array.from({length:m},()=>[]);
for(let i=0;i<m;i++){R[c[i]].push(i);R[d[i]].push(i);}
function reach(edges){
 const Q=[C[0]],V=new Uint8Array(m);V[C[0]]=1;
 for(let i of Q)for(let j of edges(i))if(!V[j]){Q.push(j);V[j]=1;}
 return Q.length;
}
if(reach(i=>[c[i],d[i]])!==m||reach(i=>R[i])!==m||!c.some((x,i)=>x===i||d[i]===i))throw Error("mixing");
const Q=1n<<112n;
let a=Array(m).fill(0n),b=Array(m).fill(0n);a[C[0]]=Q;
for(let t=0;t<440;t++){
 b.fill(0n);for(let i=0;i<m;i++){const x=a[i]>>1n;b[c[i]]+=x;b[d[i]]+=x;}[a,b]=[b,a];
}
const den=4427151022665105408000n, W=a.map(x=>(x*den+(Q>>1n))/Q);
const J=Array(m).fill(0n), H=Array(q).fill(0n);
for(let i=0;i<m;i++){J[c[i]]+=W[i];J[d[i]]+=W[i];H[L[i]]+=W[i];}
if(W.reduce((s,x)=>s+x,0n)!==den||W.some((x,i)=>x<=0n||2n*x!==J[i]))throw Error("stationary weights");
if(H.some((x,i)=>192n*x!==BigInt(i%2?4:2)*den))throw Error("histogram");
```
