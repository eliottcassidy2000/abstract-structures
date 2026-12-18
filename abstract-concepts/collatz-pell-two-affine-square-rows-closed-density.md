# Closed density for two affine square tests on a shared Pell ball

The [joint affine root test](https://github.com/eliottcassidy2000/math/blob/576559dd7298013371841073d95ded9490963507/research/hardy-collatz-pell-same-prime-joint-affine-square-cutoff.md) decides whether several rows on one p-adic coordinate can pass. For **two** rows there is a closed probability formula with no residue-tree enumeration. It identifies exactly how a nearby second root changes the one-row mass, and where treating the rows independently fails.

Assume p is odd and the squared Pell image is a full ball, with Haar-uniform coordinate on that ball; this is the off-center case of the [Pell coordinate lemma](https://github.com/eliottcassidy2000/math/blob/4d2a6cab05fa1e87b813a187758c3831e00c9f82/research/collatz-pell-singular-padic-coset-and-finite-joint-cutoff.md). Normalize the ball to Z_p, absorbing the change in the slopes, and write the two rows as a(x−r) and b(x−s). A root outside the ball gives a constant square class, and coincident roots either reduce to one row or have jointly zero density when b/a is nonsquare. Below assume r and s are distinct and integral. Write

    s−r=p^h u,  u a unit,
    A=a p^h u,  B=b p^h u,
    e=χ(unit(A)),  f=χ(unit(B)),  η=χ(−1),

where χ is the quadratic character mod p.

## Outside the ball containing both roots

For v_p(x−r)=j<h, the leading units of x−r and x−s agree exactly. Hence the two rows can pass on this shell only if b/a is a square. In that case the outside contribution is

    (1−1/p)/2 · Σ_{0≤j<h, j≡v_p(a) (mod 2)} p^(−j).

This finite geometric sum is zero if there are no such j. If b/a is nonsquare, the **entire accepted set** is confined to the common root ball of mass p^−h.

## Inside the common ball

Set x=r+p^h u y, so the rows become A y and B(y−1) on y∈Z_p. Define

    Φ(k) = p/(2(p+1))  if k is even,
           1/(2(p+1))  if k is odd.

This is the square density of a uniform element in p^k Z_p, from the sum over its even valuation shells. The inside contribution to the original mass is

    p^(−h−1) · [
       C + 1_{−B square} Φ(v_p(A)+1)
         + 1_{A square} Φ(v_p(B)+1)
    ],

where C=0 if either v_p(A) or v_p(B) is odd, and otherwise

    C = (p−2 − e − η f − e f)/4.

In the classes y=0 or 1 mod p, one factor has constant square class and the other contributes the corresponding Φ. In the other classes expand the two character indicators. The sums of χ(y), χ(y−1), and χ(y(y−1)) on y≠0,1 are −1, −η, and −1. For the last sum, the count of z²=y(y−1) becomes the count of (2y−1−2z)(2y−1+2z)=1, which is p−1. Subtract p to obtain −1.

For example, at p=7 the two tests x and 7^(2m)−x have joint mass **(9/56)7^(−2m)**, while x and 7^(2m+1)−x have no simultaneous solution. Their slopes have nonsquare ratio −1. A conditioned ball may therefore make separate rows each acceptable on a constant proportion while the shared acceptance is exponentially small in their root separation, or empty on alternate depths. At equal roots a nonsquare slope ratio can leave a single exact common zero but zero mass, as in the preceding root-tree note.

For comparison, the [prime-wall incoming-height reset](https://github.com/eliottcassidy2000/abstract-structures/blob/c0b1f241671394686fa442d716c480fa1cf37d24/research/gilbreath-exact-incoming-height-reset-190819-prime-appends.md) uses a single integer entering carry on an exact old edge. In both settings a common coordinate must be retained before applying local tests; the p-adic formula itself is not a result about absolute-difference tails. Across distinct primes the density of an already grouped finite bank multiplies by CRT; at one prime it generally does not. No real square join or width-86 prefix is settled by this formula.

## Brute replay

The finite square test mod p^5 overcounts the exact measure only in the classes where one valuation reaches 5. The two such exceptional sets have masses at most p^v1/p^5 and p^v2/p^5. This check verifies the closed formula against that rigorous enclosure for small odd primes.

```js
const mod=(x,p)=>(x%p+p)%p;
const chi=(p,x)=>{x=mod(x,p);if(!x)return 0;for(let u=1;u<p;u++)if(u*u%p===x)return 1;return -1;};
const phi=(p,k)=>(k%2===0?p:1)/(2*(p+1));
function density(p,h,u,v1,v2,a,b){
  const n=chi(p,-1), e1=chi(p,a*u), e2=chi(p,b*u);
  let outside=0;
  if(v1%2===v2%2 && chi(p,a)===chi(p,b))
    for(let j=v1%2;j<h;j+=2)outside+=(1-1/p)/(2*p**j);
  const m1=v1+h,m2=v2+h;
  const C=(m1%2===0&&m2%2===0)?(p-2-e1-n*e2-e1*e2)/4:0;
  const left=(m2%2===0&&n*e2===1)?phi(p,m1+1):0;
  const right=(m1%2===0&&e1===1)?phi(p,m2+1):0;
  return outside+(C+left+right)/p**(h+1);
}
for(const p of [3,5,7]){const M=p**5,sq=new Uint8Array(M);for(let z=0;z<M;z++)sq[z*z%M]=1;
 for(let h=0;h<=2;h++)for(const u of [1,2])for(const a of [1,2])for(const b of [1,2])
 for(let v1=0;v1<=1;v1++)for(let v2=0;v2<=1;v2++){
   const d=density(p,h,u,v1,v2,a,b);let c=0;
   for(let x=0;x<M;x++)c+=sq[mod(p**v1*a*x,M)]&&sq[mod(p**v2*b*(x-p**h*u),M)];
   if(c/M+1e-12<d||c/M-d>(p**v1+p**v2)/M+1e-12)throw Error([p,h,u,v1,v2,a,b,c/M,d]);
 }
}
```
