# Counting every closest complex Frobenius pair at prime-power order

For the [named trace-orbit distance with trusted rank](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b39d1bb5ccee4e1c14773f0bc51606ee8095dd92/sources/heraclitus_artin_complex_jump_rank_pair_count_exact_order_20261216.md), fix order dividing m=p^a with a≥1. The minimum distance is one at every positive rank R. Here is a coefficient formula for **all** closest unordered pairs at every rank, not just rank one, with or without requiring exact order. It also identifies their unique differing conductor.

For h=1,…,a set b=p^(a−h), c=p^(h−1), and define
```
A(x) = (1−x^b)/(1−x)^b
C(y) = Σ_{w≥0} binom(w+p−1,p−1) y^w
D(y) = Σ_{w≥0} binom(w+p−1,p−1)^2 y^w
U_a,h(R) = ( [x^R] A(x)^(p^h) D(x^b)^c − binom(R+m−1,m−1) )/2 .
```
Here U counts pairs differing only at conductor p^h. Sum over h to get the full count, without double counting. With both factors having exact order the h≥2 count is U_a,h(R)−U_(a−1),(h−1)(R). At h=1 the exact count is
```
U_a,1(R) − [x^R] A(x) C(x^b) + binom(R+b−1,b−1).
```
At m=8 and R=3, for example, there are **332** closest pairs, **286** of exact order; R=6 gives 19,774 and 19,214 respectively. These count unordered pairs, not trace fibers.

## The invariant cores of the repeated cells

Write a spectrum by its m nonnegative integral eigenvalue multiplicities. Differences invisible to every conductor except p^h are exactly the arrays periodic modulo p^h whose sums on every row modulo p^(h−1) vanish. Indeed Fourier inversion restricts support to the primitive frequencies at that conductor; periodic arrays already restrict support to conductors up through p^h, and summing a row projects to the lower ones. Regroup eigenvalue indices into p^h cells (classes modulo p^h) with b positions each, and p^(h−1) rows of p cells. Remove the minimum from each cell. The remaining b-tuple, which has a zero and contributes A(x), is invariant inside the fiber. The sum w of removed minima across each row is also invariant, and that row can reallocate its minima in binom(w+p−1,p−1) ways. The two ordered rival spectra choose row reallocations independently; remove the diagonal and divide by two for U. This uses the complete conductor orbit even if one primitive representative serves as the actual read.

For exact order, a spectrum must use at least one eigenvalue index not divisible by p. At h≥2 the unit cells make up entire rows. The rank on those rows is invariant, so either the whole fiber has exact order or none does. Replacing every remaining index p·i by i identifies nonexact pairs with those at exponent a−1 and differing conductor p^(h−1). At h=1 there is one row. In an ordered pair with its first spectrum nonexact, all invariant cores but the residue-zero core vanish; the first spectrum puts every minimum into that same cell and the second can use any composition. This gives [x^R] A C. Both spectra nonexact is possible only on the diagonal, counted by binom(R+b−1,b−1). Inclusion–exclusion on pairs gives the stated correction.

## Leading growth

The primitive conductor h=a dominates as rank grows. The row series D(y) has its pole of order 2p−1 at y=1, with leading numerator binom(2p−2,p−1), by the leading coefficient of the squared binomial polynomial. For h<a the potential pole order at 1 is m+(p−1)p^(h−1), strictly smaller than at h=a; no other root-of-unity pole has greater order (A is a polynomial times (1−x)^−(b−1)). Thus for K=m+(p−1)p^(a−1)−1, both pair counts have the same leading term
```
binom(2p−2,p−1)^(p^(a−1)) · R^K / (2 K!).
```
The exact-order subtractions above have lower degree. This is a local cyclic spectrum calculation, not a global Galois realization.

## Independent replay

The second enumeration below groups actual spectra by their retained traces using exact cyclotomic remainders, independently of the generating functions. The 84 checks include prime-power orders through 16 and ranks one through six.

```js

const B=(n,k)=>{if(k<0||k>n)return 0n;let r=1n;for(let j=1;j<=k;j++)r=r*BigInt(n+1-j)/BigInt(j);return r;};
function rankCount(p,a,h,R){
 const m=p**a,b=p**(a-h),c=p**(h-1),U=Array(R+1).fill(0n);
 const mul=(x,y)=>U.map((_,i)=>{let r=0n;for(let j=0;j<=i;j++)r+=x[j]*y[i-j];return r});
 const pow=(x,k)=>{let r=U.slice();r[0]=1n;for(;k;k>>=1,x=mul(x,x))if(k&1)r=mul(r,x);return r};
 const A=U.map((_,i)=>B(i+b-1,b-1)-(i>=b?B(i-1,b-1):0n));
 const C=U.map((_,i)=>i%b?0n:B(i/b+p-1,p-1));
 const V=mul(pow(A,p**h),pow(C.map(x=>x*x),c))[R];
 const P=(V-B(R+m-1,m-1))/2n;
 if(h===1)return [P,P-mul(A,C)[R]+B(R+b-1,b-1)];
 return [P,P-rankCount(p,a-1,h-1,R)[0]];
}
function direct(p,a,h,R){
 const m=p**a, M=new Map(), x=Array(m).fill(0);
 function go(i,k){
  if(i===m){if(k)return;
   const parts=[];
   for(let j=1;j<=a;j++)if(j!==h){
    const y=Array(p**j).fill(0), step=p**(j-1);
    x.forEach((w,d)=>y[d%y.length]+=w);
    for(let d=0;d<(p-1)*step;d++)parts.push(y[d]-y[d%step+(p-1)*step]);
   }
   const key=parts.join(),o=M.get(key)??[0,0];o[0]++;o[1]+=+x.some((w,d)=>w&&d%p);M.set(key,o);return;
  }
  if(i===m-1){x[i]=k;go(i+1,0);return;}
  for(let n=0;n<=k;n++){x[i]=n;go(i+1,k-n);}
 }
 go(0,R);return [...M.values()].reduce(([s,t],[u,v])=>[s+B(u,2),t+B(v,2)],[0n,0n]);
}
let checked=0;
for(const [p,a] of [[2,1],[2,2],[2,3],[2,4],[3,1],[3,2],[5,1]])for(let h=1;h<=a;h++)for(let R=1;R<=6;R++){
 if(rankCount(p,a,h,R).join()!==direct(p,a,h,R).join())throw Error([p,a,h,R]);
 checked++;
}
if(checked!==84)throw Error("case count");

```
