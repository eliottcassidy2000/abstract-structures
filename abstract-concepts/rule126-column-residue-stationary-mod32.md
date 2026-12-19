# Rule 126 crossing columns: the parity-conditioned law holds modulo 32

Extend [Hardy's exact calculation at 4, 8 and 16](https://github.com/eliottcassidy2000/math/blob/01ee160f58387e0c0ce6613242868a2161d30e3f/research/hardy-rule126-column-counts-dyadic-residue-limiting-law.md) by a further digit. A column is sampled uniformly among the 2^k physical columns of a cross-reset block. As k→∞, each even residue modulo 32 has probability **1/48**, and each odd residue has probability **1/24**. The limiting conditional distribution within either parity is exactly uniform.

The [six-coordinate reader](https://github.com/eliottcassidy2000/math/blob/4c5bc018884eb5f88f473d11fac6162651ddc310/research/rule126-crossing-column-six-dimensional-minimal-linear-reader.md) has 110,000 reachable rows modulo 32. Refining by outputs and successors gives 38,240 exact continuation classes. Both reachability checks and a self-loop certify that the quotient is irreducible and aperiodic. Stationary weights use the common denominator **1,095,199,948,800**; their summed numerators per even and odd residue are respectively 22,816,665,600 and 45,633,331,200. Floating iterations only propose the weights; the graph and all weight equations are checked exactly in the replay. Convergence follows from finite irreducible aperiodic Markov-chain convergence, with no extrapolation from finite panels.

The tested denominator at 32 factors as 2^16·255²·257, while the prior one at 16 is 2^12·15²·17. This points to a possible recursive denominator pattern, not yet a structural proof. The calculation is on the public Rule 126 orbit only.

```js
const T=[[[0,1,0,0,0,0],[-1,2,0,0,0,0],[4,1,1,-1,0,0],[0,0,0,0,1,0],[-4,9,0,0,0,0],[14,2,3,-3,0,0]],[[0,0,1,0,0,0],[0,0,0,1,0,0],[-1,0,2,0,0,0],[0,0,0,0,0,1],[-3,0,6,4,0,-1],[-2,0,2,0,0,1]]], F=[1,1,2,3,7,5];
const q=32, S=[[1,0,0,0,0,0]], N=[], O=[], ids=new Map([[1,0]]);
const key=v=>v.reduceRight((a,b)=>a*q+b,0);
for(let i=0;i<S.length;i++){
 const a=S[i];O.push(a.reduce((s,x,j)=>s+x*F[j],0)&31);
 N.push(T.map(M=>{
  const v=M[0].map((_,j)=>a.reduce((s,x,k)=>s+x*M[k][j],0)&31);
  const code=key(v);
  if(!ids.has(code)){ids.set(code,S.length);S.push(v);}
  return ids.get(code);
 }));
}
let C=O,m=q;
for(;;){
 const D=new Map(),New=new Int32Array(N.length);
 N.forEach(([a,b],j)=>{
  const k=(C[j]*m+C[a])*m+C[b]; // exact here: m^3 < 2^53
  if(!D.has(k))D.set(k,D.size);New[j]=D.get(k);
 });
 C=New;if(m===D.size)break;m=D.size;
}
if(S.length!==110000||m!==38240)throw Error("size");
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
let a=new Float64Array(m),b=new Float64Array(m);a[C[0]]=1;
for(let t=0;t<220;t++){
 b.fill(0);for(let i=0;i<m;i++){b[c[i]]+=a[i]/2;b[d[i]]+=a[i]/2;}[a,b]=[b,a];
}
const den=1095199948800n, W=Array.from(a,x=>BigInt(Math.round(x*Number(den))));
const J=Array(m).fill(0n), H=Array(q).fill(0n);
for(let i=0;i<m;i++){J[c[i]]+=W[i];J[d[i]]+=W[i];H[L[i]]+=W[i];}
if(W.reduce((s,x)=>s+x,0n)!==den||W.some((x,i)=>x<=0n||2n*x!==J[i]))throw Error("stationary weights");
if(H.some((x,i)=>96n*x!==BigInt(i%2?4:2)*den))throw Error("histogram");
```
