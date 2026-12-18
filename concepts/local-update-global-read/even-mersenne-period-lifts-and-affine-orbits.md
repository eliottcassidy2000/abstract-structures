# Even Mersenne clocks: exact period transport and physical orbit census

Use the [single-layer balanced-window criterion](https://github.com/eliottcassidy2000/abstract-structures/blob/e1e0d3c782f635cb9869b9c137a01cb7654b7cbe/concepts/local-update-global-read/even-mersenne-perfect-packings-balanced-windows.md) for the perfect progression packings of an even clock with N=2^m−1. Two questions are distinct: whether a packing is a repeated smaller pattern, and whether two named packings are physically equivalent.

## Exact period transport

For p dividing N, a packing fixed by translation by p has N/3 occupied midpoints in its first layer, so 3 divides p. Conversely, suppose 3 divides p and write h=ord_p(2), which is even since 3 divides p. The complete class of first-layer words of period dividing p depends only on p, not on which even Mersenne clock contains it. Test the p-site word with exactly p/3 ones and the balanced-window conditions at j=1,…,h−1. Extend it periodically to the N-clock; this gives a bijection.

Indeed for j=r mod h with 0≤r<h, both stride 2^(1−j) and length 2^j mod p agree with their r-values. Each full lap of p samples contributes exactly p/3 and may be subtracted from either floor or ceiling without changing the test. At r=0 the remaining length is one, which is automatically binary. The layer recursion commutes with translations, so the period of the first layer is precisely the period of the full packing. The argument does not require a distinct-distance simple graph on the quotient of size p; labels distinguish all clock layers upstairs. In particular the 48 words of period dividing 15 recur on every clock of length m divisible by 4. The period-dividing-9, -21 and -63 counts 12, 24 and 22,965 likewise recur on every clock of length divisible by 6.

## Physical orbits on the first two even clocks

Act by x↦b±2^a x. These maps preserve the clock distances as a set, including their progression incidence. This is exactly its physical affine group: any preserving multiplier maps unit distance to an available signed distance. The first layer of the image under multiplication by ±2^a is the old layer (−a mod m) with every midpoint multiplied by ±2^a. Therefore one binary word is enough to deduplicate those orbits.

| N | Orbit size : number of orbits | Number of orbits |
|---:|---|---:|
| 15 | 3:1, 15:1, 30:1 | 3 |
| 63 | 3:1, 9:1, 21:1, 63:2, 126:3, 189:2, 252:2, 378:13, 756:22 | 46 |

These are neither translation-only classes nor trade components. The histogram sums to 48 and 22,965 reported packings, respectively.

## Three archived mechanisms

[Square-sum periodic lifts](https://github.com/eliottcassidy2000/math/blob/f8f94116c34e1665b849a2723be05b3f2b21da4d/research/square_sum_local_conflict_near_periodic_edit_barrier_20261214.md) distinguish a periodic model from unrestricted configurations; no lower bound for unrestricted packing counts is inferred from transport here. [Goldbach trimmed windows](https://github.com/eliottcassidy2000/math/blob/85fbe2a874b1cd3a1080b21c70941a1c3375d6f9/research/weil-shared-goldbach-trimmed-three-prime-window-threshold.md) treat uniformity over window start as crucial; the present windows allow *exact* complete-lap subtraction rather than asymptotic control. [Rule 30 de Bruijn resets](https://github.com/eliottcassidy2000/math/blob/27fd225e25a48250a809991756669acec9cc3e76/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md) show how cycles can have inverse fibers; this model has an exact singled-out layer that recovers all other layers.

## Exact replay

```js
function census(m){const N=2**m-1,V=m*N,C=[],L=Array.from({length:V},()=>[]);
for(let i=0;i<m;i++)for(let s=0;s<N;s++){const p=(i+m-1)%m,e=[i*N+s,i*N+(s+2**i)%N,p*N+(s+2**p)%N];for(const v of e)L[v].push(C.length);C.push(e);}
const A=new Int8Array(V).fill(-1),trail=[],hist={}, seen=new Set(), orb={}; const encode=(B)=>Array.from(B).reduceRight((h,x)=>(h<<1n)|BigInt(x),0n);let nodes=0;
function set(v,z){if(A[v]>=0)return A[v]===z;A[v]=z;trail.push(v);
for(const c of L[v]){let one=0,u=[];for(const x of C[c]){if(A[x]===1)one++;if(A[x]<0)u.push(x);}
if(one>1||(!one&&!u.length))return false;
if(one){for(const x of u)if(!set(x,0))return false;}else if(u.length===1&&!set(u[0],1))return false;}return true;}
function rec(){nodes++;let U=null;for(const e of C){const u=e.filter(v=>A[v]<0);if(u.length&&(!U||u.length<U.length)){U=u;if(u.length===2)break;}}
if(U){for(const v of U){const h=trail.length;if(set(v,1))rec();while(trail.length>h)A[trail.pop()]=-1;}return;}
const key=encode(A.subarray(0,N));if(!seen.has(key)){
let O=new Set(), B=new Uint8Array(N);
for(const sign of [1,-1])for(let i=0;i<m;i++){
B.fill(0);for(let j=0;j<N;j++)if(A[i*N+j])B[((sign*(2**((m-i)%m))*j)%N+N)%N]=1;
let w=encode(B);for(let b=0;b<N;b++){O.add(w);w=(w>>1n)|((w&1n)<<BigInt(N-1));}}
for(let w of O)seen.add(w);orb[O.size]=(orb[O.size]??0)+1;
}
for(let p=1;p<=N;p++)if(N%p===0&&A.subarray(0,N).every((x,j)=>x===A[(j+p)%N])){hist[p]=(hist[p]??0)+1;break;}}
rec();return {hist,nodes,orb,seen:seen.size};}
for (const m of [4,6]) console.log(census(m));
```
