# A five-phase cut improves the retained-parity lower bound for high error budgets

Keep the original ten large-prime slots and the forced pair 133547, 135026. This retains the earlier quotient XOR. The [triangle cut](https://github.com/eliottcassidy2000/math/blob/e83cf6ae110b1c88bc7d859f6dc14e7fdf85a30e/research/fermat_phase_retained_xor_triangle_exact_six_20261214.md) shows that at least 3s further bits are required to recover the whole quotient, or the full phase, with s wrong replies. There is a stronger bound at **every s≥10**:
```
m ≥ max(3s, ceil((10s−9)/3)).
```
This holds even if appended tests are arbitrary binary columns, not restricted to physical phase slots. It does not apply to the single designated quotient bit (its decoding only separates two families, not the five distinct quotient labels).

The phases 14, 19, 21, 30, 59 occupy distinct quotient blocks. Their ten distances in the retained slots, in lexicographic pair order, are
```
3,2,3,2,3,2,3,3,4,3
```
and sum to 28. A binary query splits the five labels into shores of sizes r and 5−r and increases the distance sum by exactly r(5−r)≤6. Thus 28+6m≥10(2s+1), giving the bound. At s=10 it demands 31 further slots, not the triangle's 30. At s=30 it demands 97, not 90. Infinite s here refers to a hypothetical supply of binary tests; it is a lower bound, not a construction of readouts attaining it.

More generally, any set of k phases from distinct quotient classes, initially of total distance D, gives
```
m ≥ ceil((binom(k,2)(2s+1)−D)/floor(k²/4)).
```
The triangle is optimal at low s among these two certificates because its original budget is especially small. Five labels improve the *slope* since one cut must leave at least four of the ten pairwise distinctions untouched. It is the same adjacency bookkeeping as a tournament cut: preserve the complete set of intersubjective comparisons when projecting a column to individual bits.

## Replay of the five-phase witness

```js

function sqpow(a,n,p){let z=1%p;for(;n;n=Math.floor(n/2),a=a*a%p)if(n%2)z=z*a%p;return z;}
function board(p,o,n){
 const a=sqpow(2,sqpow(2,n-1,o),p),C=sqpow(2,2*n+3,p);
 return [a,C];
}
function bits(p,o,n,S){
 const [a,C]=board(p,o,n),F=(a*a+1)%p,r=new Uint32Array(Math.ceil(p/32));
 for(let k=0,x=(a+1)%p;k<p;k++,x=(x+C)%p)if(S[(x*x%p-F+p)%p])r[k>>5]|=1<<(k%32);
 return r;
}
function pop(x){x-=x>>>1&0x55555555;x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0x0f0f0f0f)*0x01010101)>>>24;}


const A=[513,724,2491,2255,1921,736,1336,1242,2493,79,911,453,1906,1517,31,2131,1623,2312,2096,2513,961],B=[230600,211838,113579,173483,50230,213198,267043,42555,155399,94949];

function words(p,o,L,Q){
 const sq=new Uint8Array(p);for(let i=0;i<p;i++)sq[i*i%p]=1;
 return Array.from({length:L},(_,i)=>{const[a,C]=board(p,o,i+8),F=(a*a+1)%p;return Q.reduce((z,k,j)=>{const x=(a+1+C*k)%p;return z|(sq[(x*x%p-F+p)%p]<<j);},0);});
}
const w1=words(2521,1260,1260,A),w2=words(274177,128,64,B),W=[];
for(let i=0;i<w1.length;i++)for(let j=i%4;j<w2.length;j+=4)W.push(w1[i]|w2[j]<<A.length);
if(W.length!==20160||new Set(W).size!==W.length)throw Error("CRT");



const V=words(274177,128,64,[133547,135026]),K=[14,19,21,30,59],T=[16,29,34];
const D=(i,j)=>pop(w2[i]^w2[j])+pop(V[i]^V[j]);
const ds=[];for(let i=0;i<K.length;i++)for(let j=i+1;j<K.length;j++)ds.push(D(K[i],K[j]));
if(ds.join()!=="3,2,3,2,3,2,3,3,4,3")throw Error("five-phase cut");
if(new Set(K.map(x=>x>>2)).size!==5)throw Error("phase classes");

```
