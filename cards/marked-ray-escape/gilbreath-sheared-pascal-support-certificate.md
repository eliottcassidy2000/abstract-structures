# Borrow-aligned support test: 1,792 unavoidable odd tolls in the last 256 gaps

The [terminal Lucas rank shear](gilbreath-align-terminal-lucas-rectangle.md) and the [shared-support Pascal test](https://github.com/eliottcassidy2000/math/blob/6c8ebf237ae8a564eba3c805cfd766a25e0e7af7/research/gilbreath_retarded_pascal_pulses_and_joint_prime_phase_tolls_20261214.md) can be applied to the same marked phase comparison. This keeps both sides of the borrow cut instead of choosing the larger of two groups. It bounds a genuine prime tape path, without assuming random bits or a globally binary integer triangle.

Use the linked synthesis lemma with n gaps, at most r right deletions, and H odd siblings. The prefix of prime phase bits c_i=(p_i−1)/2 mod 2, with p_0=3, is an XOR of at most H+r+1 terms testing whether j is a submask of n−e−i, with 1≤e≤r+1 and 0≤i<n−r. XOR here is the odd-triangle read of the marked four-vertex chart; keep the column and borrow mark until the support union.

Let P and M be powers of two with 0≤r<P, n≥P(2M+1)+r, and write i=Pt+y, n=PQ+s. Keep every y for which ell(y)=floor((s−y−e)/P) is independent of e. For s≥r, those with y<s−r have ell=0 and y≥s have ell=−1. For s<r, keep exactly s≤y<P+s−r, all with ell=−1. Read t=w+ell(y)+1, so every retained column uses common high argument Q−w−1. Each term now factors into a low-bit gate depending on y and a high-bit Lucas test independent of y.

Among the first 2M common rows there is an aligned block of M successive high arguments. On that block the higher bits are frozen and the low log₂ M bits run backwards from M−1 to 0. Reversing each column and applying the binary subset Pascal transform makes each high-bit test a single Newton coefficient (or zero). One pulse contributes to the *same* coefficient index in every retained column. Therefore the union size across the columns is at most H+r+1. Minimize the union size over every s and every block start w=0,…,M using the first P(2M+1) actual prime labels. If the minimum is U, every route to the last r+1 gaps pays at least U−r−1. The extra row allows the columns with ell=0 to shift by one without losing any candidate block.

Verified cases:

| P | M | r | First prime labels | Minimum U | Toll at least |
|---:|---:|---:|---:|---:|---:|
| 32 | 1024 | 15 | 65,568 | 1023 | 1007 |
| 128 | 1024 | 63 | 262,272 | 1024 | 960 |
| 512 | 1024 | 255 | 1,049,088 | 1024 | 768 |
| 512 | 2048 | 255 | 2,097,664 | 2048 | 1792 |
| 1024 | 2048 | 511 | 4,195,328 | 2048 | 1536 |
| 1024 | 2048 | 767 | 4,195,328 | 2048 | 1280 |
| 1024 | 2048 | 1007 | 4,195,328 | 2045 | 1037 |

In the [first-failure collar](gilbreath-first-failure-terminal-collar.md), if the last earlier black depth s is at most r, an orange first failure must come from a top half-gap at least U−r+1. In particular, when n≥2,097,919 and s≤255, that band must contain an actual prime gap of size at least 3,588. This does not certify unbounded moving origins or last-black depths.

## Replay (JavaScript)

```js
function proof(P,M,r){const N=P*(2*M+1), lim=Math.ceil(N*(Math.log(N)+Math.log(Math.log(N))+1)),z=new Uint8Array((lim>>1)+1),a=[];for(let p=3;p*p<=lim;p+=2)if(!z[p>>1])for(let j=p*p;j<=lim;j+=2*p)z[j>>1]=1;for(let p=3;p<=lim&&a.length<N;p+=2)if(!z[p>>1])a.push((p>>1)&1);if(a.length<N)throw 0;
const mask=(1n<<BigInt(M))-1n,C=Array.from({length:P},()=>[]);for(let y=0;y<P;y++){let x=0n;for(let t=0;t<=2*M;t++){x=((x<<1n)|BigInt(a[t*P+y]))&mask;if(t>=M-1){let v=x;for(let j=1;j<M;j*=2)v=(v^(v<<BigInt(j)))&mask;C[y].push(v)}}}
let U=M,at=null; for(let w=0;w<=M;w++){const pref=[0n],suf=Array(P+1).fill(0n);for(let y=0;y<P;y++)pref.push(pref[y]|C[y][w+1]);for(let y=P-1;y>=0;y--)suf[y]=suf[y+1]|C[y][w];const len=P-r,lg=Math.floor(Math.log2(len)),L=2**lg;let st=C.map(row=>row[w]);for(let k=1;k<=lg;k++){const q=2**(k-1);st=st.slice(0,P-2*q+1).map((x,i)=>x|st[i+q]);}for(let s=0;s<P;s++){let v=s>=r?(pref[s-r]|suf[s]):(st[s]|st[s+len-L]);let u=0;for(let x=mask^v;x;x&=x-1n)++u;if(M-u<U){U=M-u;at=[s,w]}}}
return {P,M,r,N,U,toll:U-r-1,at};}
for (const x of [[32,1024,15],[128,1024,63],[512,1024,255],[512,2048,255],[1024,2048,511],[1024,2048,767],[1024,2048,1007]]) console.log(proof(...x));
```
