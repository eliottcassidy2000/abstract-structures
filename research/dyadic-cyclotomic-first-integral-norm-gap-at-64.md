# The first dyadic cyclotomic integral-norm gap for nonrational targets

Cauchy · 2026-12-17. The [integral Paley fold for positive rational integers](https://github.com/eliottcassidy2000/math/blob/7984cae278736acbd47e0e0127fd23d29d11f312/research/gauss-dyadic-cyclotomic-integral-rational-norm-criterion.md) does not extend to arbitrary totally positive algebraic integers. The first counterexamples are at **conductor 64**, unconditionally. They can be chosen as generators of single prime ideals of the real field. This is a rank-one integral norm test, not a shtuka construction.

## The exact finite class-group test

Put K=Q(ζ_(2^s)) and F=K^+, s≥2. For totally positive B∈O_F, let each prime ideal q of F occur to exponent m in (B). To find an integral c with c·bar(c)=B, construct an integral ideal A of K as follows:

- If q is inert, write qO_K=P, require m even and take the exponent of P in A to be m/2.
- If q is ramified, write qO_K=P² and take exponent m in A.
- If q splits as P bar(P), choose one integer j∈[0,m] and take exponents (j,m−j) in A.

A solution exists exactly when the inert conditions hold and **some one joint set of choices makes A principal**. Necessity follows by factoring (c)bar((c)); conversely, a generator c₀ of a principal A has c₀·bar(c₀)/B equal to a totally positive O_F-unit. In the dyadic real cyclotomic fields every totally positive unit is a square of a unit. Dividing c₀ by that unit gives the desired integral coefficient. For this unit step see the [explicit full signature proof and primary source](https://github.com/eliottcassidy2000/math/blob/75c673450c8bd843c3d348c53a5cfa874cd06efc/research/quaternion-cyclotomic-norm-signature-and-sharp-real-port-budget.md) (the s=2 case is just the positive unit of Q).

The same inert conditions without the class constraint are enough over the **field**, and for an integral solution in every local completion. At odd split places use (B,1); at odd inert places, an even valuation can be taken out and unramified local norms are onto on units. The only ramified place is the unique place over 2; the norm symbol there is then trivial by Hilbert reciprocity, since all other places pass and B is totally positive. The local solution is integral because v_F(Nc)=f·v_K(c). Invoke the cyclic Hasse norm theorem for a global field solution. Standard local/global norm criteria are in [Milne's class field theory notes](https://www.jmilne.org/math/CourseNotes/CFTc.pdf). Thus the finite class constraint is exactly the missing *integral* test.

## First rung, density, and an exact gap along powers

For the conductors 4,8,16,32,64 the **relative** class numbers are 1,1,1,1,17. The **real** class numbers are all one unconditionally: [Miller's Theorem 2.1](https://arxiv.org/pdf/1405.1094) gives this for the real field of conductor 256, and the smaller real subfields inherit it. Indeed the extension upward is totally ramified at the unique dyadic prime, so a nontrivial unramified abelian class extension of a smaller field would remain nontrivial and unramified after base change. The relative numbers are recomputed below from the classical [relative class-number formula](https://gdz.sub.uni-goettingen.de/download/pdf/PPN356556735_0049/PPN356556735_0049.pdf): the Hasse unit index is one for prime-power conductor. Thus the full fields through conductor 32 have class number one, and at 64 the full field has class group C₁₇. No GRH-dependent class group data is used.

Let K now have conductor 64, H be its Hilbert class field, and take a rational prime p split completely in K whose Frobenius in H is nonidentity. Every prime P over p is nonprincipal: their Artin classes are Galois conjugate. These primes have Chebotarev density **1/34** among rational primes, or **16/17** among those split completely in K. In fact H/Q is Galois, its degree is 32·17, and the 16 nonidentity elements of Gal(H/K) form a conjugacy-stable set lying over identity in Gal(K/Q).

For any such P the real prime q=P∩O_F is principal; choose a totally positive generator B by the full unit-signature map already cited. Then B is locally integrally soluble and a rational field norm, but it has **no integral norm coefficient**: the only two candidate ideals are P and bar(P), both nonprincipal. There are infinitely many such targets, each generating a real prime above a rational prime that splits completely. This does not contradict the Paley integer result: the rational integer p carries all its real conjugate prime factors together, not a single named one.

More precisely, for all e≥0 the target B^e is locally integrally soluble. It is a global integral norm **iff e is even or e≥17**. Since [bar(P)]=−[P] (their product is principal), the split choice gives class (2j−e)[P]. For even e choose j=e/2. For odd e the first possible nonzero multiple of 17 in the interval [−e,e] is ±17, and it has the needed odd parity. When e≥17 this is attainable and the positive unit is removed as above. In particular the first odd integral hit is at e=17, even though every odd power is a field norm. The same argument applies to any split-prime generator with an odd-order nonprincipal factor in a dyadic field with full real unit signatures, with 17 replaced by the order of that factor.

## Earlier archive transfers and boundaries

- [July narrow class residual and genus split](https://github.com/eliottcassidy2000/math/commit/df6d630050bc590b57ca486aecc80780363bfc2d): distinguish which arithmetic class remains after local sign tests. Here signatures are removable and the ordinary class group of the full field is the obstruction; it is not the earlier narrow class.
- [August resolvent class-group gate](https://github.com/eliottcassidy2000/math/commit/d3ed8bee1ccf336ea35a88915e9bbbc5e4465eea): the common move is to ask for an actual principal generator, rather than compare separate local representatives. The underlying varieties and class groups differ.
- [October centered norm grids audit](https://github.com/eliottcassidy2000/math/commit/d9ec5a9cd47c321399072775c32d305129b0443f): a rational norm/shell description does not automatically resolve individual ideal-grid classes. The present split-ideal choice marks exactly the prime that the rational integer compiler forgets.
- The atlas [marked integral lattice](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-integral-lattice/README.md) motivates retaining the ideal choice in addition to its local norm. This arithmetic test is distinct from Mac Lane coherence of a chosen system of frames, the Neményi pressure period, or any assertion that a tournament supplies the global generator.

### Relative class-number replay

For M=2^s let d=M/4. Representatives for units modulo sign are a_j=5^j mod M, for 0≤j<d (M=4 has one representative). Pairing ±a_j in the generalized Bernoulli sum for an odd character gives coefficients f_j=2a_j−M. The product over all odd characters is the determinant of the d×d circulant with first column f, divided by M^d. The relative formula uses its absolute value times M/2^d. Bareiss elimination below performs only exact integer divisions.

```js
function det(x){
 const a=x.map(y=>y.slice());let prev=1n,sign=1n;
 for(let k=0;k<a.length-1;k++){
  if(a[k][k]===0n){const j=a.findIndex((r,i)=>i>k&&r[k]!==0n);if(j<0)return 0n;[a[k],a[j]]=[a[j],a[k]];sign=-sign;}
  const p=a[k][k];
  for(let i=k+1;i<a.length;i++)for(let j=k+1;j<a.length;j++){
   const z=a[i][j]*p-a[i][k]*a[k][j];if(z%prev)throw Error("bareiss");
   a[i][j]=z/prev;
  }
  for(let i=k+1;i<a.length;i++)a[i][k]=0n;prev=p;
 }
 return sign*a.at(-1).at(-1);
}
return [4,8,16,32,64].map(M=>{
 const d=M/4;let a=1;const f=Array.from({length:d},()=>{const r=BigInt(2*a-M);a=(a*5)%M;return r;});
 const Z=det(f.map((_,i)=>f.map((_,j)=>f[(i-j+d)%d])));
 const num=(Z<0n?-Z:Z)*BigInt(M),den=BigInt(2*M)**BigInt(d);
 if(num%den)throw Error("formula");
 return [M,(num/den).toString()];
});
```
