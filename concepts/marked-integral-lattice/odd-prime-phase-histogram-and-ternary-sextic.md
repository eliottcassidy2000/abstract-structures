# Prime-root residue costs and a sharp ternary sextic

The [odd-payment test at −1](https://github.com/eliottcassidy2000/math/blob/2b52dbb219fcd881e9ac5e4ff7482166557025d0/research/gilbreath-odd-newton-payment-sharp-parity-support.md) generalizes to a prime root, but the correct residue code depends on the remainder of the grade. This is the odd-prime counterpart of the [dyadic phase histogram](https://github.com/eliottcassidy2000/abstract-structures/blob/18ed0480624dbff5df5236edf77691a628bcf817/concepts/marked-integral-lattice/dyadic-phase-histogram-popcount-law.md). It sharpens the [ternary lower bounds](https://github.com/eliottcassidy2000/math/blob/a61459b6614b74d34572512a2b3467d8cd77e4ea/research/gilbreath-ternary-newton-payment-eisenstein-cost.md) at grade six.

Let a switch P=(z−1)^r Q have Q(1) prime to p. Let v_j be the signed sum of its coefficients on residue j mod p; write r=q(p−1)+b with 1≤b≤p−1. Then the exact minimum l1 norm of an **abstract residue histogram** of valuation r is p^q h_p(b), where h_p(b) is the minimum l1 norm of an integer zero-sum vector w such that W(z)=Σ w_j z^j has multiplicity exactly b at 1 modulo p. The actual switch needs at least that many distinct sites and can need more, as at ternary grade five.

## Why the normalized residue code is exact

At ζ a primitive p-th root, evaluation identifies the zero-sum coefficient lattice on p residues with the ideal (ζ−1): its kernel would consist of constant vectors, which cannot be nonzero and sum to zero; surjectivity follows by evaluating (z−1)B(z) and folding exponents modulo p. Writing π=ζ−1, one has (p)=(π^(p−1)), and Q(ζ) is a unit at π since its reduction is Q(1) modulo p. Hence v=p^q w in that lattice, with w corresponding to exact valuation b.

If b≤p−2, reduce in the ring modulo p, which is F_p[z]/((z−1)^(p−1)). The exact valuation condition is exactly multiplicity b in its representative W(z). For b=p−1 this representative is a nonzero multiple of Φ_p modulo p: reduction in the quotient is zero, but w is not divisible by p **in the zero-sum lattice**, since p times this lattice has valuation at least p. Conversely, either multiplicity condition gives exact valuation b. This proves the histogram formula without claiming the existence of moment-matched physical sites.

* h_p(1)=2.
* For p≥3, h_p(p−2)=(p²−1)/4. The order ≥p−2 conditions are the power sums through p−3, so the residue vector is an affine function of its index (the constant and linear vectors lie in that two-dimensional space by the finite-field power sums). Exact order means the slope is nonzero. Every residue is used once; choosing balanced representatives gives sum zero and reaches the sum of minimum absolute representatives.
* h_p(p−1)=2(p−1). The entries are all a fixed nonzero residue c. The minimum for that residue is 2c(p−c), from taking p−c entries c and c entries c−p. Indeed if k entries are negative, their absolute sum is at least k(p−c), while the positive sum is at least (p−k)c; minimize the maximum over k.

## Grade-six ternary witness, sharp even in span at that cost

Here q=2 and b=2. The ternary minimum 36 requires a histogram permuting (−18,9,9) up to sign. Thus one party has eighteen sites in the same residue class, so the span is at least 3·17=51. Take the negative sites 0,3,…,51 and the positive sites
```
1,10,13,25,28,34,37,46,49, 2,5,14,17,23,26,38,41,50.
```
The payment is −22610 and all lower moments vanish. Thus the exact support at grades one through six is now 2,4,6,12,20,36. The grade-six span-51 solution is unique up to translation and exchanging the signs. The lower span bound forces the 18 sites to occupy the full residue-0 progression when normalized to [0,51]. The replay matches the first five ordinary power sums for the other two residue lists.

```js
function span6(M) {
 const V=Array.from({length:3},(_,k)=>Array.from({length:M+1},(_,i)=>i).filter(i=>i%3===k));
 function sub(v,n){const z=[],a=[];function ray(j,k,s,t,u,w,h){if(!k){z.push([s,t,u,w,h,a.slice()]);return;}for(let i=j;i+k<=v.length;i++){const x=v[i],x2=x*x;a.push(x);ray(i+1,k-1,s+x,t+x2,u+x2*x,w+x2*x2,h+x2*x2*x);a.pop();}}ray(0,n,0,0,0,0,0);return z;}
 const A=V.map(v=>sub(v,9)),B=V.map(v=>sub(v,18)),factor=9*M*M+1,idx=A.map(v=>{const m=new Map();for(const a of v){const k=a[0]*factor+a[1],r=m.get(k)??[];r.push(a);m.set(k,r);}return m;});
 const out=[];for(let i=0;i<3;i++){
 const j=(i+1)%3,k=(i+2)%3;
 for(const z of B[i])for(const a of A[j]){
 const d=z[0]-a[0],e=z[1]-a[1];
 if(d<0||e<0||e>=factor)continue;
 const c=idx[k].get(d*factor+e);if(!c)continue;
 for(const b of c)if(z[2]===a[2]+b[2]&&z[3]===a[3]+b[3]&&z[4]===a[4]+b[4])out.push([z[5],a[5],b[5]]);
 }
 }return out;
}
const u=span6(51);
if(u.length!==1)throw Error("sextic census");
const [neg,...rest]=u[0],pos=rest.flat();
const B6=x=>{let a=1;for(let j=1;j<=6;j++)a=a*(x-j+1)/j;return a;};
if(pos.reduce((s,x)=>s+B6(x),0)-neg.reduce((s,x)=>s+B6(x),0)!==-22610)
 throw Error("sextic payment");
```

Neither the phase code nor the sextic witness certifies consecutive-prime behavior or a particular unreserved placement.
