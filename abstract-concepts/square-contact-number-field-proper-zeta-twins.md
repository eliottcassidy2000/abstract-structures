# Proper square-contact zeta twins over a number field

**Atlas input.** The [four-contact character-sector card](https://github.com/eliottcassidy2000/abstract-structures/commit/3048a1d0ef4ceaab0782b34dee74dc9e251c223c) gives a one-prime example where all proper Frobenius factors agree but the top sector differs. It also poses the stronger proper-L-polynomial test. Here are two four-parent systems for which all corresponding proper signed-contact zeta factors agree at **every common good prime over one number field**, while the full signed-contact zeta factor differs at **every prime above a particular degree-one place**. The difference persists after every further finite base change.

Let u be a root of f(U)=5U³−8U²+5U−1, and put
```
v = u(2u−1)/(u−1),    z = 1−v,
A = (0,1,u,v),        B = (0,1,u,z).
```
This irreducible cubic defines K=Q(u); the rational root test proves irreducibility. The two equations
```
v(1−v)=u²,     −v/(u−1)=(v−u)/(v−1)
```
follow from f(u)=0 and the formula for v. The first trades inversion against the signed change v↦1−v. The second is the complementary affine cross-ratio move.

## The four proper elliptic factors are isomorphic after one finite extension

For a triple, normalize two entries to 0 and 1 by an affine change. Its triple-sector curve is a twist of the elliptic Legendre curve with parameter the normalized third entry. The six cross-ratio moves are the usual [Legendre j-invariant symmetries](https://www.math.ens.psl.eu/~benoist/refs/Silverman.pdf#page=68). In the four deletions the parameters are related as follows:

| Omitted parent | Parameter for A | Parameter for B | Relation |
|---|---|---|---|
| fourth | u | u | identical |
| u | v | z | λ↦1−λ |
| 1 | v/u | z/u | λ↦1/λ by vz=u² |
| 0 | (v−1)/(u−1) | (z−1)/(u−1) | λ↦1−1/λ by the second equation |

Thus the corresponding elliptic curves are geometrically isomorphic, and all four isomorphisms are defined over a single finite extension L/K. The empty, singleton and pair sectors have genus zero. The signed-root factorization from the starting card now gives equality of **all proper signed-contact local zeta factors at all common good places of L**, and hence equality of their good-prime partial L-functions. This is stronger than agreement on counts or L-polynomials at just one prime.

## The top factors cannot become indistinguishable

At p=23, the cubic has simple root u=7, so K has a degree-one place with reductions (u,v,z)=(7,19,5). All entries within each system stay distinct. The complete Frobenius traces at that place, in named deletion order followed by the top character, are
```
A: (0,8, 4,4 ;  0)
B: (0,8,−4,4 ; −8).
```
The top curve for A has Frobenius polynomial T²+23; its trace over any extension F_(23^f) is divisible by 23 (including zero for odd f). For B the Frobenius polynomial is T²+8T+23. If t_f is its trace over F_(23^f), then t_f≡(−8)^f mod 23 by the root power-sum recurrence. It is never divisible by 23. Therefore the top elliptic factors have *different* traces over every finite extension of the reduction, including at every place above the chosen one in L. The powers computation also avoids assuming that different geometric j-invariants alone imply different Frobenius traces.

Over F_(23²), for example, the four proper elliptic traces are (-46,18,-30,-30) in both cases. The top traces are -46 and 18, so the full signed covers have **664 and 600 points**, respectively. If positive parent labels are desired in a real embedding, translate both lists by the same sufficiently large rational number and shift x back; none of these statements changes. This is an arithmetic observation about the sign sectors, not a conclusion about rational contact rank or an absolute shtuka.

## Short exact residue replay

```js
const p=23, M=x=>(x%p+p)%p;
const Q=new Set(Array.from({length:p},(_,i)=>i*i%p));
const chi=x=>x===0?0:Q.has(x)?1:-1;
const trace=a=>-(a.length%2===0?1:0)-
 Array.from({length:p},(_,x)=>chi(a.reduce((v,z)=>M(v*(x+z)),1))).reduce((u,v)=>u+v,0);
const A=[0,1,7,19],B=[0,1,7,5];
const pack=a=>[...a.map((_,i)=>trace(a.filter((_,j)=>j!==i))),trace(a)];
const two=v=>v.map(x=>x*x-2*p);
const signed=v=>p*p+1-v.reduce((a,b)=>a+b,0);
if(JSON.stringify([pack(A),pack(B)])!=='[[0,8,4,4,0],[0,8,-4,4,-8]]'||
   signed(two(pack(A)))!==664||signed(two(pack(B)))!==600)throw Error('certificate');
```
