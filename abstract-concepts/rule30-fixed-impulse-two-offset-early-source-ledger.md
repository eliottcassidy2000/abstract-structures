# A fixed-impulse Rule 30 ledger at the first two positive dyadic offsets

Use the actual Rule 30 orbit u from one central impulse, and the Rule 150 splitting with source S_a(i)=u_a(i)u_a(i+1). Fix any power of two M≥4 and positive integers m,n with opposite parities of ν₂. Compare the two center times Mm+δ and Mn+δ, for δ=1 or 2. The XOR of contributions from **every source row a with 0≤a<M** is exactly

    contribution contrast of row a = 1 if a≥δ, else 0.

For δ=1, the **only** responsible source cell in each counted row is its far left end. For δ=2, the responsible cell is the far left end when a is even and the near-right cell at i=a−1 when a is odd. Summing the whole early slab gives the exact two-offset vector **(1,0)**. This is a statement about the actual single-impulse source field, not an arbitrary-input control.

## Proof

Write L=1+X+X⁻¹ over F₂. For times Mm+δ, exponent Mm+δ−a−1 is the source propagation time. If a<δ, split off L^(Mm). The remaining row lies inside width δ−1<M, so only coarse address zero contributes; its Rule 150 coefficient is the constant 1, and the difference is zero.

If a≥δ use L^(M(m−1)) and residual exponent r=M+δ−a−1 in [0,M). Only coarse addresses 0 and ±1 are possible since the source radius is at most a<M. The 0 address cancels. The ±1 addresses have contrast one because their coefficient is g(m−1)=ν₂(m) mod2, the [exact Rule 150 residue clock](https://github.com/eliottcassidy2000/abstract-structures/blob/ebdebb4926d2ecb44e0004b1894abc2b1e587c3d/abstract-concepts/rule150-stationary-center-aperiodicity-and-exact-balance.md). Therefore only physical source addresses with |i|≥a+1−δ can contribute. Their coefficients are the first edge coefficients of (1+z+z²)^r.

The outside Rule 30 cells are always 1 at the two moving edges and zero beyond them. At inward address one, the left value is 1 at every positive time, while the right value is a mod2. At inward address two the left value is zero at every a≥2. These follow by one-step induction in the two moving frames. Thus S_a(−a)=1 for a≥1, S_a(a)=0, S_a(−a+1)=0 for a≥2, and S_a(a−1)=a mod2. At δ=1 the edge kernel coefficient is simply 1. At δ=2 the far-left term gets coefficient r mod2=1−(a mod2), and the near-right term has coefficient 1 multiplied by a mod2. This proves the marked claim, including the exact side swap. The inherited single-impulse term is 1 at both times and cancels.

## Consequence for any proposed center period

Take a proposed period p=2^b q, q odd, and M also divisible by 2^b. For example choose m=1 and n≡1 mod q, n≡2 mod4. The compared times are congruent modulo p at both offsets. If the eventual period holds, the two *later* source contrasts from rows a≥M must be exactly (1,0) for all sufficiently large M. In particular the offset-1 comparison cannot be explained by the first M rows, or by a cancellation that ignores the later slab. The calculation also shows that the early compulsory signal is all rim, not bulk. It sharpens the [stationary inherited-clock identity](https://github.com/eliottcassidy2000/math/blob/adb5db39dab6632fb926b55450458636ca81e9e6/research/fermat-rule30-stationary-dyadic-forcing-clock.md) to individual actual source cells at a pair of adjacent center offsets. It does not show that the later slab fails the required compensation.

## Replay

The calculation compares direct Rule 150 propagation of the actual Rule 30 sources on 4,320 early-layer pairs, with separate inherited and internal transport checks.

```js
const Mlist=[8,16,32,64], ms=[1,2,3,4,6,8],N=64*8+2,O=N+2,W=2*O+1;
const u=[new Uint8Array(W)],L=[new Uint8Array(W)];u[0][O]=L[0][O]=1;
for(let t=1;t<=N;t++){
 const a=new Uint8Array(W),b=new Uint8Array(W),x=u[t-1],y=L[t-1];
 for(let i=O-t;i<=O+t;i++){a[i]=x[i-1]^(x[i]|x[i+1]);b[i]=y[i-1]^y[i]^y[i+1];}
 u.push(a);L.push(b);
}
function inherit(a,t){let v=0;for(let i=-a;i<=a;i++)v^=u[a][O+i]&L[t-a][O-i];return v;}
function layer(a,t){let v=0;for(let i=-a;i<=a;i++)v^=(u[a][O+i]&u[a][O+i+1])&L[t-a-1][O-i];return v;}
function parity(m){let n=0;while(!(m&1)){n^=1;m>>=1;}return n;}
let aChecks=0,bChecks=0;
for(const M of Mlist)for(const m of ms)for(const n of ms)if(parity(m)!==parity(n))
 for(let a=3;a<M;a++)for(let d=1;d<=2;d++){
  const t=M*m+d,s=M*n+d;
  if((inherit(a,t)^inherit(a,s))!==Number(d===1+(a&1)))throw Error(["inh",M,m,n,a,d]);aChecks++;
  if(a+1<M){if((layer(a,t)^layer(a,s))!==1)throw Error(["layer",M,m,n,a,d]);bChecks++;}
 }

let extras=0;
for(const M of Mlist)for(const m of ms)for(const n of ms)if(parity(m)!==parity(n))
 for(let d=1;d<=2;d++){
  let sum=0;
  for(let a=0;a<M;a++){
   const b=layer(a,M*m+d)^layer(a,M*n+d);
   if(b!==+(a>=d))throw Error(["full",M,m,n,d,a]);sum^=b;extras++;
  }
  if(sum!==+(d===1))throw Error(["xor",M,m,n,d]);
 }
console.log({aChecks,bChecks,extras});
```
