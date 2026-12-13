# Sharp precision at the first unsafe high-arity panel size

The [first-failure classification](https://github.com/eliottcassidy2000/math/blob/6c6041e8a3740f3bffb13c15ff650645d74fd110/research/prime_panel_first_high_arity_registration_failure_20261213.md) gives the smallest address space where safe proper panels fail jointly. At that size the maximum possible loss in the normalized joint Fourier read is:
```
binary:     1 bit;
ternary:    r ramified digits;
p≥5:        (r−1)(p−1)−r ramified digits.
```
Here r≥2 is the number of scalar panels. More generally at p^s addresses at or above those thresholds, the sharp loss is s(p−1)−r. The case s≥r uses a uniform-table trade, as in [Littlewood's concurrent proof](https://github.com/eliottcassidy2000/math/commit/eec26bf750fb34aebce1fded0e61757e6a811ca8); below, a Latin trade also attains the bound at s=r−1 for p≥5. This is one shared-address average, not separately averaged products.

## Universal upper bound and a single leading moment

Let c(y) count addresses at y∈Fₚ^r. If a proper projection had a nontrivial affine relation, solve for one coordinate. The remaining r−1 coordinates have an affine-uniform law, so the full law, obtained by adjoining an affine function, would also be safe. Thus an unsafe joint read with safe proper reads has fully uniform proper projections.

At any frequency ξ with every coordinate nonzero, let S(ξ) be its unnormalized Fourier sum. Expanding the product of differences gives
```
Σ_y c(y) ∏_i (ζ^(ξ_i y_i)−1) = S(ξ) + (−1)^r p^s.
```
The nonempty proper frequency sums vanish. For π=ζ−1, the left side is divisible by π^r, and at the failure thresholds s(p−1)>r. Reducing after division gives
```
π^(-r) S(ξ) mod π = (∏_i ξ_i) M,   M=Σ_y c(y) ∏_i y_i mod p.
```
Hence all full-support coefficients reach the maximum loss together or none does, depending on the **single mixed moment M**. Proper frequencies contribute no denominator. Normalization by p^s gives the bound.

## Attainment at the minimal Latin size

Add one to the odd-parity points and subtract one from the even-parity points of {0,1}^r. All proper marginals are unchanged, while M changes by ±1. When s≥r, start from the uniform table, which is positive everywhere and has vanishing full Fourier sum. The modified table attains the bound.

When s=r−1 and p≥5, build a Latin square over p symbols containing the XOR subsquare on {0,1}: row zero is the identity list, row one is a derangement transposing 0,1 and cycling the remaining p−2 symbols. Complete each additional row by a perfect matching in the regular column–symbol graph, which satisfies Hall's condition. Iterate the binary operation. This gives an (r−1)-input Latin hypercube whose graph contains exactly the even-parity part of {0,1}^r. Switching that part to odd parity keeps counts nonnegative and all proper marginals uniform. The two mixed moments differ by ±1, so at least one graph attains the bound. Every scalar read is balanced, so it can be realized by a coordinate after its own address registration.

## Exact replay at p=2,3,5,7 and r=2,…,5
```js

const assert=(c,msg)=>{if(!c)throw Error(msg);};
function square(p){
 const a=[Array.from({length:p},(_,i)=>i),Array.from({length:p},(_,i)=>i===0?1:i===1?0:i===p-1?2:i+1)];
 while(a.length<p){
  const out=Array(p).fill(-1);
  for(let j=0;j<p;j++){
   const seen=new Set();
   function match(x){
    for(let v=0;v<p;v++)if(!seen.has(v)&&a.every(row=>row[x]!==v)){
     seen.add(v);if(out[v]<0||match(out[v])){out[v]=x;return true;}
    }return false;
   }
   assert(match(j),"matching");
  }
  const row=Array(p);for(let v=0;v<p;v++)row[out[v]]=v;a.push(row);
 }
 return a;
}
function check(p,r,s){
 const key=x=>x.reduceRight((a,b)=>a*p+b,0);
 const vec=(i,n)=>Array.from({length:n},(_,j)=>Math.floor(i/p**j)%p);
 const base=new Int32Array(p**r);
 if(s>=r)base.fill(p**(s-r));
 else {
  const L=square(p);
  for(let j=0;j<p**(r-1);j++){const x=vec(j,r-1);base[key([...x,x.reduce((z,a)=>L[z][a],0)])]=1;}
 }
 const changed=base.slice();
 for(let j=0;j<1<<r;j++){
  const x=Array.from({length:r},(_,i)=>j>>i&1),q=key(x);
  changed[q]+=x.reduce((a,b)=>a+b,0)%2?1:-1;
  assert(changed[q]>=0,"negative count");
 }
 const moment=A=>A.reduce((s,c,i)=>(s+c*vec(i,r).reduce((a,b)=>a*b,1))%p,0);
 assert((moment(changed)-moment(base)+p)%p===(r%2?1:p-1),"moment");
 for(const A of [base,changed])for(let j=0;j<r;j++){
  const margins=new Int32Array(p**(r-1));
  A.forEach((c,i)=>{const x=vec(i,r);x.splice(j,1);margins[key(x)]+=c;});
  assert(margins.every(c=>c===p**(s-r+1)),"margin");
 }
 assert(moment(base)||moment(changed),"no witness");
 return s*(p-1)-r;
}
const out=[2,3,5,7].map(p=>[2,3,4,5].map(r=>check(p,r,p===2?r+1:p===3?r:r-1)));
if(JSON.stringify(out)!=="[[1,1,1,1],[2,3,4,5],[2,5,8,11],[4,9,14,19]]")throw Error(out);

```
