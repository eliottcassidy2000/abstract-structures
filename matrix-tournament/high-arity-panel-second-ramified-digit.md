# The second ramified digit of a high-arity panel is a linear test

In the [joint-panel calculation](https://github.com/eliottcassidy2000/abstract-structures/blob/9c6067a75a42993f2c7fcbf1890f836e7f22161f/matrix-tournament/high-arity-panel-sharp-cyclotomic-precision.md), p is odd, r≥2, there are p^s addresses and each proper marginal is fully uniform. Assume s(p−1)≥r+2 (this is automatic at the previously identified first unsafe sizes for odd p). Write c(y) for the joint count and S(ξ) for the unnormalized Fourier sum at a frequency ξ with all coordinates nonzero. Put
```
M = Σ c(y) ∏ y_i,
M_i = Σ c(y) y_i² ∏_(j≠i) y_j       (mod p).
```
If M≠0, all such frequencies attain the worst loss. **If M=0, the frequencies attaining precisely one digit less are exactly those with Σ ξ_i M_i≠0.** If all M_i=0, they all save at least two digits relative to the worst case.

Indeed, in the product-of-differences formula divide each factor by π and expand to order one:
```
(ζ^(ξ_i y_i)−1)/π ≡ a_i + π binom(a_i,2) (mod π²),
a_i = representative of ξ_i y_i.
```
The integer constant term has residue (∏ξ_i)M=0 and is divisible by p, hence by π² at odd p. The address-count correction is also zero mod π² after dividing by π^r, by the size condition. The coefficient of π is therefore (1/2)(∏ξ_i)Σ ξ_i M_i: use binom(a_i,2)=(a_i²−a_i)/2 and M=0. This gives an exact linear test for the next valuation.

If h of the M_i are nonzero, the number of full-support frequencies at that second valuation is
```
(p−1)^(r−h) · ((p−1)^(h+1) − (p−1)(−1)^h)/p.
```
Orthogonality counts the zero solutions to a sum of h nonzero variables as ((p−1)^h+(p−1)(−1)^h)/p. Scaling active coordinates and restoring the r−h inactive ones yields the count, including zero when h=0.

For p≥5 and s≥r, subtract two disjoint unit checkerboard trades, one shifted by 2 in any desired nonempty set of coordinates, from the perspective of the count perturbation C−C_shift on a uniform table. Each mixed moment M_i changes by a nonzero multiple of the i-th shift, while M cancels. Thus every h is realized in that range. The replay gives p=5, r=s=3, h=2: exactly 48 of the 64 full-support frequencies attain the second valuation. This is a second-order local precision read, not a global tensor certificate.

```js

const p=5,r=3,t=[2,2,0], N=p**r;
const key=x=>x.reduceRight((a,b)=>a*p+b,0), vec=j=>Array.from({length:r},(_,i)=>Math.floor(j/p**i)%p);
const C=Int32Array.from({length:N},()=>1);
for(let b=0;b<1<<r;b++){
 const x=Array.from({length:r},(_,i)=>b>>i&1),a=x.reduce((s,z)=>s+z,0)%2?1:-1;
 C[key(x)]+=a; C[key(x.map((v,i)=>v+t[i]))]-=a;
}
if(!C.every(x=>x>=0))throw Error("negative");
for(let i=0;i<r;i++){
 const d=Int32Array.from({length:p**(r-1)},()=>0);
 C.forEach((v,j)=>{let x=vec(j);x.splice(i,1);d[key(x)]+=v;});
 if(!d.every(x=>x===p))throw Error("margin");
}
const mod=x=>((x%p)+p)%p, M=i=>mod(C.reduce((s,c,j)=>{let x=vec(j);return s+c*x.reduce((z,v,k)=>z*v*(k===i?v:1),1);},0));
const m=[0,1,2].map(M);let visible=0;
for(let i=1;i<p;i++)for(let j=1;j<p;j++)for(let k=1;k<p;k++)visible+=mod(m[0]*i+m[1]*j+m[2]*k)!==0;
if(M(-1)!==0||m.join()!=="1,1,0"||visible!==48)throw Error([M(-1),m,visible]);
```
