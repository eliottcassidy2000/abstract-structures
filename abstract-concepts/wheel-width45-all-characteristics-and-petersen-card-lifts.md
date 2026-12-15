# Width 45 in every characteristic, and the Petersen card one digit up

Start with the [Petersen face-code atlas](petersen-ternary-face-code-shortens-perfect-golay.md), [the original rank-45 cut](https://github.com/eliottcassidy2000/math/blob/baf4ecd62a3881f5a257adbb1102392cc42d9be2/research/gilbreath-full-conductor-curried-rank.md), [the Ogg and level-11 roles](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md), and the [signed rail convention](https://github.com/eliottcassidy2000/math/blob/main/research/twin-sandwich-rail-sign-rigidity-and-tournament-gluings.md).

## Every field, even after reoptimizing the order

At each prime take basepoint differences f(r)−f(p−1). This is a split integral quotient by the constants. Tensoring those maps kills exactly the sum of subspaces of functions that each miss a prime coordinate: use the direct-sum decomposition into constants and functions vanishing at the basepoint in each coordinate. This holds after base change. The resulting dimensions are (1,3,5,9,11,15). It is not the cleared average, which can acquire Smith defects at the averaging primes. See the parallel [primitive versus centered comparison](https://github.com/eliottcassidy2000/math/blob/40d1a8391ab4f5e8f0d90ce1fee6e8d9b06a5b23/research/gilbreath-rank45-primitive-contrast-and-centering-smith.md) and [integral fixed-order checks](https://github.com/eliottcassidy2000/math/blob/2415374772b51de5793836254b1202412f84ecce/research/gilbreath-width45-integral-smith-petersen-rail-obstructions.md).

**Even after changing the order in each field, 45 is the optimal width in every characteristic.** Deleting the one-dimensional factor leaves five positions. The first and last pairs are disjoint, so at least one excludes the three-dimensional factor (prime 5). Each of the six pairs inside {7,11,13,17} has gcd 1 among its 45-minors. For example {7,11} has minors 88561200, 26744052, 37555766, −674904493; {11,17} has 446463 and −119870816. Thus some 45-minor survives for every field and for every prime order. The order 3,5,13,17,7,11 has ranks (1,3,33,45,9), confirmed by maximal-minor gcds 1. This gives the upper bound as well. No Ogg prime (or any other prime) buys an alternative ordering of smaller width.

An integer representation with those widths comes from choosing bases of the saturated column lattices in the successive prefix ranks. Slicing a vector in a later lattice at the last local index lies in the preceding rational column space by contraction and has integral entries, so belongs to the preceding saturated lattice. Its coordinates give the integer transition matrices. This does not pick independent sign eigencoordinates or produce an equivariant isomorphism to the Petersen switch edges; the [index-four comparison](https://github.com/eliottcassidy2000/math/blob/f84ef4ecc895e7c0667808a7493a7a4d759132de/research/gilbreath-width45-oriented-switch-minimum-integral-index.md) asks that separate question.

The replay uses a fixed pseudorandom list only to name minors. It computes the minors over Z and checks their gcd, not merely ranks at sample primes.

```js
const ps=[3,5,7,11,13,17],d=ps.map(p=>p-1),e=ps.map(p=>p-2),N=92160,W=255255;
const a=new Int32Array(N);
for(let u=0;u<W;u++){
 let k=0;for(const p of ps){const r=u%p;if(!r){k=-1;break}k=k*(p-1)+r-1;}
 if(k>=0)a[k]=+((u-5141+W)%W>=127627);
}
let st=N;
for(const m of d){st/=m;for(let i=0;i<N;i+=st*m)for(let j=0;j<st;j++){
 const b=a[i+j+(m-1)*st];for(let h=0;h<m-1;h++)a[i+j+h*st]-=b;
}}
function mat(mask){
 const nr=e.reduce((s,t,i)=>mask>>i&1?s*t:s,1),nc=22275/nr;
 const M=Array.from({length:nr},()=>new Int32Array(nc));
 for(let j=0;j<N;j++){
  let k=j,x=0,y=0,s=1,t=1,ok=true;
  for(let i=5;i>=0;i--){
   const v=k%d[i];k=(k-v)/d[i];if(v>=e[i]){ok=false;break}
   if(mask>>i&1){x+=s*v;s*=e[i]}else{y+=t*v;t*=e[i]}
  }
  if(ok)M[x][y]=a[j];
 }
 return M;
}
function det(A){
 A=A.map(row=>row.map(BigInt));const n=A.length;let e=1n,s=1n;
 for(let k=0;k<n-1;k++){
  let i=k;while(i<n&&!A[i][k])i++;if(i===n)return 0n;
  if(i!==k){[A[k],A[i]]=[A[i],A[k]];s=-s;}
  const d=A[k][k];
  for(let i=k+1;i<n;i++){
   const b=A[i][k];for(let j=k+1;j<n;j++){
    const x=d*A[i][j]-b*A[k][j];if(x%e)throw Error("nonexact");A[i][j]=x/e;
   }
   A[i][k]=0n;
  }e=d;
 }
 return s*A[n-1][n-1];
}
const gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a);let seed=91827;
function rand(k){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%k;}
function choose(n,r){
 const a=Array.from({length:n},(_,i)=>i);
 for(let i=0;i<r;i++){const j=i+rand(n-i);[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,r);
}
function verify(mask,r){
 const M=mat(mask);let g=0n;
 for(let k=0;k<100&&g!==1n;k++){
  const I=choose(M.length,r),J=choose(M[0].length,r);
  const z=det(I.map(i=>J.map(j=>M[i][j])));
  if(z)g=gcd(g,z);
 }
 if(g!==1n)throw Error(mask);
}
for(const m of [12,20,36,24,40,48])verify(m,45);
for(const [m,r] of [[1,1],[3,3],[19,33],[12,45],[8,9]])verify(m,r);
```

## The 9/4 card reappears one digit deeper, with nontrivial multiplicity

Two physical two-halving rail steps multiply the centered coordinate by a=9/16. The 9/4 trace multiplier b comes instead from two one-halving steps. Following the [mod-5 Ogg-phase comparison](https://github.com/eliottcassidy2000/math/blob/70d74437ba80cf8e45d106da917b283a96eec53d/research/signed-rail-ogg-phase-fences-and-petersen-5-torsion.md), lift diag(a,1) and diag(b,1) to the free projective lines over Z/5^e. This is a linear marked model for primitive directions; no claim of a Frobenius lift along the physical rail is needed.

For c a unit and v=v_5(c−1), if v≥e the diagonal action is scalar and fixes all 6·5^(e−1) lines. Otherwise it fixes 2·5^v lines. In the disjoint charts (x:1) for all x and (1:y) for y divisible by 5, the criterion is simply (c−1)x=0 or (c−1)y=0. In the nonscalar case every solution reduces to one of the two named axes.

* a=9/16 fixes just two lines at every depth, since a−1 is a unit. They are exactly the two unambiguously lifted axes.
* b=9/4 is scalar and fixes all six lines at depth one. At **every** depth e≥2 it fixes exactly ten, with five above each of those same two axes and no lifts over the other four mod-5 lines. Thus the Petersen card that 9/4 fails to select at depth one is recovered as the reduction of its fixed locus at depth two, but the lift is fivefold at each endpoint rather than unique.
* Iteration has distinct clocks: v_5(b^k−1)=1+v_5(k), whereas v_5(a^k−1)=0 for odd k and 2+v_5(k) for even k. This follows by odd-prime lifting the exponent, using a+1=25/16. The orders mod 5^e are respectively 5^max(e−1,0) and 2·5^max(e−2,0). Both multipliers erase the separate mod-9 coordinate in one step, since both have 3-adic valuation two.

For the signed wall at 21, the local signs really disagree: mod 3 requires −, mod 7 requires +. The CRT unit 8 retains the two signs and satisfies 2·8=4² mod 21, but is neither common ± sign. The 4^j3^k rule tells when the rail remains integral, not whether the local signs agree. Neither this sign obstruction nor the lifted Petersen card is an identification of torsion groups with the 45-dimensional cut, nor a new bound on actual prime counts.
