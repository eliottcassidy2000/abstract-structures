# The missing shtuka definition and a transport test at arbitrary precision

## What the sources actually identify

Peter Scholze [reports explicitly](https://mathoverflow.net/questions/518553/would-a-shtuka-over-operatornamespec-bbb-z-prove-effective-results-in-numbe/519575#519575) that Alpöge told him the shtuka definition is absent from the published Lean release. Scholze also warns that the key definition behind the results may be a different definition. He identifies the *intended* object with a shtuka over Spec(Z), not a shared implementation, and points to the need for differentials on an arithmetic base. [The MIT verification](https://math.mit.edu/~drew/alpoge-anon-claude/) independently checks the 41 published statements and explicitly separates checking the formal statements from interpreting them. [The linked Kaiyi Zhang preprint](https://github.com/kzoacn/math/blob/main/preprints/Elliptic-Curve-Discrete-Logarithms-in-L-half-Time-December-16-2026/README.md) is separate work about elliptic nets; its README does not supply the missing definition.

There is a precise public *reconstruction* one can study, namely [Ulam.ai Definitions 5.2–5.3](https://www.ulam.ai/archive/shtukas-over-spec-z.pdf#page=14). In the readable Lean edition compare [ArithmeticModel](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/Auxiliary/G/GlobalArithmeticModelStructure.lean#L31-L70), with marked subspace maps, integral saturation and a prime-log-weighted transport inequality, and [FrobeniusInvariantReductionDim](https://github.com/1337isnot1337/alpoge-lean-deobfuscated/blob/b6040c98eccabf26088d5d03974e504d9521325a/Edition/P/ZeroEstimates/F/FieldReductionBasics.lean), which compares the dimension of the same marked reduction under a matrix and its entrywise Frobenius transform. This is not an attribution of Ulam's Definition 5.3 to Alpöge or an identification with Scholze's geometric construction.

## An exact test: same spectrum, same pair data, different intermediate descent

A directed tournament triangle has three maximal transitive charts (its three edges). Each pair meets in one vertex; the triple does not meet. The marked overlap nerve is a circle. Give each chart and overlap a free rank-two lattice; take the restriction maps to be identity except for one transport around the circle. Choosing an oriented tree trivialization reduces the Čech complex to
```
Z²  -- (M−I) -->  Z² .
```
Equivalently eliminate the two chart differences on the tree: a section must be fixed by the remaining monodromy M, and those same eliminations identify the cokernel. Every individual restriction below is unimodular (in particular saturated); each induced action on the local lattices can commute with a fixed coefficient action, for example entrywise Frobenius on finite-field scalar extensions since the transition matrices have prime-field entries after reduction. That observation is not an assertion of the Lean Frobenius dimension axiom on a full arithmetic model.

For any prime p and any s≥1, let N=p^(2s+2) and take the two monodromies
```
M₀ = [1   p^s    ; p^(s+2)   1+N]
M₁ = [1   p^(s+1); p^(s+1)   1+N].
```
They have the same trace and determinant, and M₁=D M₀ D⁻¹ with D=diag(p,1). They are conjugate over Z[1/p] and thus at every other prime and over Q. Their marked transitions are literally identical modulo p^s. Nevertheless the elementary divisors of the two maps M−I are, respectively,
```
(p^s,p^(s+2))  and  (p^(s+1),p^(s+1)).
```
Indeed the first Smith factor is the gcd of the entries, and the product is |det(M−I)|=N. This is an example where even the prime-weighted total index log N agrees, but the distribution across elementary divisors does not. It does not assert that either toy model satisfies the matrix condition of ArithmeticModel.

At precision p^k, if the two exponents are a,b, the number of fixed sections is p^(min(k,a)+min(k,b)). Their image mod p has size p to the number of exponents at least k. Thus:

- Through p^s the actual reduction data coincide.
- At p^(s+1) there are p^(2s+1) versus p^(2s+2) sections.
- At p^(s+2) the counts agree again, but a one-dimensional family of mod-p sections still lifts on the first side and no nonzero mod-p section lifts on the second.
- Neither side has a nonzero integral or p-adic fixed section. The finite counts alone at every sufficiently high precision fail to see what lifts to a *specified* earlier section.

The connecting calculation makes this exact. From 0→C --p^k→ C→ C/p^k→0, a fixed class v modulo p^k has obstruction represented by (M−I)·lift(v)/p^k in H¹(C)[p^k]; choosing a different lift adds an image of M−I. The marked reductions and connecting maps, not just individual dimensions or the cardinality of a high-precision fiber, are the data needed to compare two such coefficient systems.

## Where this sits in the archive

- The [June endpoint-owner hypergraph search](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/poke-forum/posts/20260624-172000Z-lrc14-holistic-lineage-synthesis/post.md) already required the marked owner, exact scale, and a common endpoint witness rather than a tournament of pairwise decisions.
- [THM-2688](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/01-canon/theorems/THM-2688-affine-facet-normalization-vertical-sphere-diagonal-simplex-and-lens-quotient.md) already separates a coarse nerve from the nonzero coefficient Bockstein in a physical lift. Similarly, the [December tournament-topology comparison](https://github.com/eliottcassidy2000/math/blob/75de9cb35e02255a76257af47e48761fa2683f4f/05-knowledge/results/nim39_fraction_dynamics_20261210/TOURNAMENT-TOPOLOGY.md) distinguishes the topology generated by cyclic triangles from the strong-component topology: the choice of shadow matters before arithmetic is attached.
- The [signed six-chart obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/0680fa87aabfbfa2a24926eb326507535a51b40f/research/arithmetic-overlap-complex-tournament-bockstein-test.md) tests filling genuine triple overlaps; the [line-transport tensor example](https://github.com/eliottcassidy2000/abstract-structures/blob/f5815283a906728023faa70ffdd4def04f65271f/affine-line-torsion-gluing/tournament-nerve-frobenius-probes-and-tensor-monodromy.md) tests a relative orientation under tensoring. This rank-two example tests *intermediate precision* even when the loop, rational transport class, total index and complete data at a prescribed low precision are the same. The safest candidate interface is therefore the actual marked overlap diagram with filtered integral coefficient objects, maps on each incidence, oriented holonomy and compatible reduction/lift data. A global arithmetic base, its Frobenius action, and an inequality for actual subspace joins are extra requirements, not consequences of the hypergraph.

## Replay

The loops enumerate 3,799,086 two-coordinate candidates at small prime powers and independently check each kernel size and image modulo p.
```js
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a);}
let count=0;
for(const p of [2,3,5])for(let s=1;s<=3;s++){
 for(const [a,b] of [[s,s+2],[s+1,s+1]]){
  const u=p**a,v=p**b,c=u*v;
  if(gcd(gcd(u,v),c)!==p**a||u*v!==p**(2*s+2))throw Error('Smith');
  for(let k=1;k<=s+3;k++){
   const q=p**k;if(q>2401)continue;
   let total=0,p0=new Set();
   for(let x=0;x<q;x++)for(let y=0;y<q;y++)if(u*y%q===0&&(v*x+c*y)%q===0){
    total++;p0.add(x%p+p*(y%p));
   }
   const r=p**(+(k<=a)+ +(k<=b));
   if(total!==p**(Math.min(k,a)+Math.min(k,b))||p0.size!==r)throw Error([p,s,a,k,total,r]);
   count+=q*q;
  }
 }
}
console.log(count);
```
