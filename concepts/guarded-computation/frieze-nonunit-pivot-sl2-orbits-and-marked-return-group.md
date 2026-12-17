# A nonunit frieze edge remembers its row lattice even after SL₂ gauge

Start with the [common determinant chart](https://github.com/eliottcassidy2000/math/blob/3c70aaaf945ca8bbe0dc292179ad504d661b2e19/research/frieze-tournament-simplex-marked-return-multiplicity.md) and the [facewise simplex register](https://github.com/eliottcassidy2000/abstract-structures/blob/34428bfe688712c08fc5bc8bce55bb8a758d6ab2/concepts/guarded-computation/tournament-five-simplex-frieze-signs-mc3-facet-budget.md). Let R=Z/p^e. Fix a realizable skew edge form on n labelled vertices. Mark a pivot of valuation a<e equal to the minimum valuation of its entries. A frame is a 2-by-n matrix whose column determinants are exactly the edge labels. Quotient by left SL₂(R), not by vertex permutations or changes of the marked labels.

**Exact orbit count**
```
p^(a(n-2)) * sum_(0<=b<=floor(a/2)) p^b N_(a-2b),
N_0 = 1,
N_d = (p+1)p^(d-1) for d>0.
```
The summand with b carries pivot Smith exponents (b,c)=(b,a-b). Its per-vertex completion **group**, before an affine origin is chosen, is a torsor for Z/p^b × Z/p^c. Its cardinality is the MC3 return count p^a, but it is not cyclic when b>0. For example, at p=2, a=2 there are six gauge classes of pivots with cyclic order-four completion group and two with Klein-four completion group. Both are seen as four by the cyclic return counter.

## Proof
Use one fixed invertible change of vertex coordinates, preserving the first two columns, to subtract known combinations of the pivot from the other columns. The normalized Plücker relations ensure the edge array is now zero off the first two vertices. This is a bijection on frames, equivariant for left multiplication. Thus for a pivot matrix A with det(A)=p^a u (u a fixed unit), the remaining columns vary independently in K_A = {w : det(A_1,w)=det(A_2,w)=0}. In Smith coordinates A is diagonal (p^b,p^c) with b+c=a, so K_A has coordinates (p^(e-c)R,p^(e-b)R). Any two such columns have determinant zero since 2e-a≥e.

A pivot's row lattice L is invariant under left SL₂. Pivots with the same row lattice are related by GL₂: each row pair maps to a generating pair of the same module, and the change of generators is invertible modulo p by Nakayama (both Smith exponents are <e). For fixed determinant the change of generators can be any matrix with determinant in 1+p^(e-a)R. The GL₂ stabilizer of a Smith pivot consists of I+H with its first and second columns divisible by p^(e-b) and p^(e-c), respectively. Its determinant image is exactly 1+p^(e-c)R: containment is immediate, and multiplication of the second row by any such unit attains it. Hence a fixed row lattice splits into p^b distinct SL₂-orbits at the required determinant. This determinant index cannot be removed by just retaining Smith exponents.

Row lattices with exponents (b,c) correspond, after dividing by p^b and passing to precision e-b, to sublattices of exponents (0,c-b). If c=b there is just one. Otherwise these are kernels of primitive maps onto Z/p^(c-b), with two maps having the same kernel iff they differ by a unit. Counting primitive pairs and dividing by the unit count gives N_(c-b). Finally every pivot stabilizer acts trivially on K_A: in Smith coordinates each term of H times a column in K_A is divisible by p^(2e-a). Thus fixing a pivot representative leaves precisely p^(a(n-2)) different frame orbits, not just ordered frames accidentally overcounted. CRT gives the product of local formulas wherever each marked pivot component is nonzero.

## Limits and archive transfers

The scalar MC3 return only measures multiplicity. To model composition of actual marked seam moves, a cyclic clock cannot realize the noncyclic completion fiber by group translation. Two independent clocks of orders p^b and p^c do suffice. This is also a warning about modeling higher Gilbreath carries by splitting a color only into a cyclic count: equal branching factors may have inequivalent translation laws. There is no result here about which walks occur for consecutive primes, or about physical equal-area Mondrian seams.

- [Radial GMC witness](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-1770-gmc2-detection-depth-grows-with-radial-degree.md): the span is fixed while the first distinguishing moment changes. Likewise the kernel size is fixed while the exponent p^c changes, and an order test distinguishes it.
- [Connected prime-query support](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/a203069-connected-prime-query-coefficients-fourth-order.md): separate genuinely coupled marked events from independent local choices. The vanishing of stabilizer action on every old kernel column is the exact decoupling test here.
- [Bass–Connell–Wright shear verifier](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/bcw_reduction_verified_construction_agent_S61b.py): distinguish a determinant-preserving shear from an arbitrary invertible coordinate change. The determinant subgroup of the stabilizer, rather than the full GL₂ orbit, prices the difference here.

Pivot orbit counts independently replayed over Z/4, Z/8, Z/9 and Z/27:
```js
for (const [p,e] of [[2,2],[2,3],[3,2],[3,3]]) {
 const q=p**e, mod=x=>(x%q+q)%q, G=[], buckets=new Map();
 for(let u=0;u<q;u++)for(let v=0;v<q;v++)
 for(let w=0;w<q;w++)for(let x=0;x<q;x++){
  const det=mod(u*x-v*w);
  if(det===1)G.push([u,v,w,x]);
  for(let a=0;a<e;a++)if(det===p**a){
   if(!buckets.has(a))buckets.set(a,[]);
   buckets.get(a).push([u,v,w,x]);
  }
 }
 for(const [a,board] of buckets){
  const seen=new Set();let got=0;
  for(const [u,v,w,x] of board){
   if(seen.has([u,v,w,x].join()))continue;got++;
   for(const [r,s,t,z] of G)seen.add(
    [mod(r*u+s*w),mod(r*v+s*x),mod(t*u+z*w),mod(t*v+z*x)].join());
  }
  let want=0;
  for(let b=0;b*2<=a;b++){
   const d=a-2*b;
   want+=p**b*(d===0?1:(p+1)*p**(d-1));
  }
  if(got!==want||seen.size!==board.length)throw Error([p,e,a,got,want]);
 }
}
```
