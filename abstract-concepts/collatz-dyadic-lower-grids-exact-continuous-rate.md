# Dyadic lower grids for the continuous Collatz survival rate

For every **0<b≤41/50** and every λ>0, the probability that the continuous joint Collatz envelope survives t fair shortcut bits is **Ω((48297/50000)^t)**. This rate 0.96594 is strictly above the pure multiplier rate ρ≈0.965906553. The statement is about the actual second affine coordinate x=bA+B, not the scalar upper potential or the integer-cylinder proof. It improves the intercept range of [Shannon's 3/4 certificate](https://github.com/eliottcassidy2000/math/blob/389b91d7755af918cf4eb58b7a58f3d86be9070d/research/shannon-collatz-continuous-exponent-lower-intercept-three-quarters.md); Shannon's numerical lower rate at 3/4 is stronger than this rate.

## Certified positive vector

Use E(x)=x/2 and O(x)=(3x+1)/2. In units of 1/4096 take all integer levels above the cutoff through level 8191, then each dyadic band obtained by multiplying the levels 4096,…,8191 by 2^j, j=1,…,35. Round each child down to the greatest available level below or equal to it; kill if none exists. The 148,193 live states are all strictly greater than 41/50. Two initial odds force the true X≥5/4, hence dominate the starting grid point 3359/4096. A positive integer vector v satisfies 100000(v_E+v_O)≥193188 v in every live state, with killed weight zero, by exact integer checks (minimum slack 1,548,334,592). Thus the unweighted count is bounded below by a fixed multiple of (193188/100000)^t, giving the claimed probability after normalization by 2^t.

To compare with ρ choose q=49/100 in the multiplier moment. The two strict rational upper bounds 0.712025098 and 1.219789013 are checked by raising to the 100th power; their sum is below 193188/100000. No numerical eigenvalue estimate enters the acceptance condition.

## What the finite grid family can recover

Together with [Hardy's finite-witness formula](https://github.com/eliottcassidy2000/math/blob/4c7805a764cf21dfb8a95519c418570663e58d15/research/hardy-collatz-envelope-exact-scalar-rate.md), the downward-rounded dyadic graphs have a spectral-radius characterization. Let A_{M,J}(b) count the two live successors at mesh width 1/M in the first band, with M a power of two, then M levels per dyadic band and a cap at band J. The exact continuous per-bit survival rate is
```
R(b) = sup_{M,J} spr(A_{M,J}(b))/2.
```
This is the compact-word proof of grid completeness, complementary to the [uniform-mesh shift comparison](https://github.com/eliottcassidy2000/math/blob/cf5d46d8a92973b6a61e73b142542efa39294aa7/research/nemenyi-collatz-rounded-grid-completeness-and-mesh-shift.md).

For the upper inequality on each finite spectral radius, from x=b a fixed all-odd prefix can dominate the top state; then actual paths dominate every rounded path. The maximum row sum of the t-th power is the maximum finite path count, so the matrix norm root gives the rate bound. For the reverse inequality, fix a depth t, with C_t exact weakly surviving words from x=b. Prepend O to each word. Strict monotonicity of every prefix maps these finitely many words to paths staying strictly above b, including their final states. The minimum positive clearance over all their tested prefixes is positive. With a fine enough dyadic grid and a cap above their finite maximum, start at the lowest grid point above b; continuity and downward rounding preserve the clearance and ensure each final point is at least the start. (At finite depth and on this bounded height range the mesh tends uniformly to zero.) Monotonicity lets these C_t returning blocks concatenate, giving a spectral radius at least C_t^(1/(t+1)). Let t tend to infinity and invoke Hardy. This uses no uniform-in-depth accuracy of a fixed nonuniform grid.

Three archive comparisons:
- [Signed tournament matchings](https://github.com/eliottcassidy2000/math/blob/2cc5574f2534af84577e5dad83189a2a6fb68f38/04-computation/pfaffian_H_connection.py): signed Pfaffian cancellation answers a different counting problem. Here coordinatewise positivity is what lets Av≥cv iterate; replacing unweighted live counts by signed determinant weights would break that inference.
- [One-sided resonance error](https://github.com/eliottcassidy2000/math/blob/465ae6eab63ed76933904cb758ffbe2bbdc02158/04-computation/lrc14_thread3_poserror_scaling_kpswf7.py): its error budget tracks only the sign that can spoil its bound. Here only down-rounding is safe for an obstruction; nearest rounding could invent a survivor at the wall.
- [Cyclotomic Voronoi digits](https://github.com/eliottcassidy2000/math/blob/b1064bf2fa0846126f4d7a43a5655b38d167bda3/05-knowledge/results/lagrange_cyclotomic_voronoi_behrend_all_clock_orders_20261211.md): the archived shell respects a group action by working inside an invariant cell. The analogous requirement here is respecting *order*, not rotation: discard height while preserving comparison under both affine maps.

## Replay

The floating iteration is only a source of candidate weights. The destination rounding and all inequalities are explicitly checked. On the tested grid the affine numerators are exactly representable binary64 integers.

```js

function graph(M,n,d,E){
  const x=[];const low=Math.floor(n*M/d);
  for(let i=low+1;i<2*M;i++)x.push(i);
  for(let j=1;j<=E;j++)for(let i=M;i<2*M;i++)x.push(i*2**j);
  const last=x.at(-1), es=[],os=[];
  function idx(u){
    if(u<=low)return 0;
    if(u>=last)return x.length;
    if(u<2*M)return u-low;
    let j=Math.floor(Math.log2(u/M)), step=2**j;
    return (2*M-low-1)+(j-1)*M+(Math.floor(u/step)-M+1);
  }
  for(const a of x)for(const [dst,u] of [[es,Math.floor(a/2)],[os,Math.floor((3*a+M)/2)]]){
    if(!Number.isSafeInteger(3*a+M))throw Error('grid range');
    const j=idx(u);
    if(j<0||j>x.length||(j>0&&x[j-1]>u)||(j<x.length&&x[j]<=u))throw Error('incorrect floor');
    dst.push(j);
  }
  return {es,os,x};
}

function verify(n,d,M,E,K,num,den,init){
 const {es,os,x}=graph(M,n,d,E);
 let v=new Float64Array(x.length+1),w=v.slice();
 for(let i=0;i<x.length;i++)v[i+1]=init?(x[i]/M)**.488:1;
 for(let k=0;k<K;k++){
  for(let i=0;i<x.length;i++)w[i+1]=(v[es[i]]+v[os[i]])/1.93;
  [v,w]=[w,v];
 }
 let max=0;for(const t of v)max=Math.max(max,t);
 const V=Array.from(v,t=>BigInt(Math.floor((t/max)*10**13)));
 const p=BigInt(num),q=BigInt(den);
 let min=null,iMin=0;
 for(let i=0;i<x.length;i++){
  if(V[i+1]<=0n)throw Error('nonpositive');
  const slack=q*(V[es[i]]+V[os[i]])-p*V[i+1];
  if(slack<0n)throw Error(['failed',i,x[i],String(slack)].join());
  if(min===null||slack<min){min=slack;iMin=i;}
 }
 const Q=10n**9n,A=712025098n,B=1219789013n;
 if(A**100n * 2n**49n <= Q**100n|| B**100n*2n**49n <= Q**100n*3n**49n || p*Q <= (A+B)*q)throw Error('rate');
 return {states:x.length,min:min.toString(),arg:x[iMin],start:x[0]};
}

const r=verify(41,50,4096,35,1050,193188,100000,false);
if(r.states!==148193||r.min!=="1548334592"||r.start!==3359)throw Error(JSON.stringify(r));
console.log(r);
```
