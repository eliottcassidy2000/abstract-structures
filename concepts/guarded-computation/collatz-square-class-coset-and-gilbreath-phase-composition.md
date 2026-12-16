# Keep the square classes, not just the product

## A single 2-descent class for each Collatz tape

In the [fixed-pair elliptic cut](https://github.com/eliottcassidy2000/math/blob/978ff07508b586835bf558f5578c78a2b7df3f1b/research/ramanujan-collatz-third-square-join-bounded-length-elliptic-cut.md), write the three raw sums as (L_i(B)=a_i(B-r_i)). Their roots are distinct by the dyadic certificate; the eligible positive raw sums never vanish. Put (A=a_1a_2a_3), (x=AB), and (e_i=Ar_i). The product curve becomes
```
E: y² = (x−e1)(x−e2)(x−e3),    y=A sqrt(L1 L2 L3).
```
For a nonzero product, *all three* original factors are rational squares iff the point has Kummer class
```
([x−e1], [x−e2], [x−e3]) = ([a2 a3], [a1 a3], [a1 a2]).
```
This follows from (x-e_i=(A/a_i)L_i); brackets denote square classes. By the standard [split 2-descent map](https://www.mathe2.uni-bayreuth.de/stoll/papers/Stamminger-8descent.pdf#page=17), the fiber in (E(\mathbb Q)) is either empty or one coset of (2E(\mathbb Q)), with the excluded points removed. Equivalently solve the two quadrics in the three square roots obtained by eliminating the same (B). Passing the product test alone does not select this coset.

In this Collatz bank (a_1=P/(2J)) and (a_2=3P/(4J)), so ([a_1a_2]=[6]) for *every* third tape and landing: (3P^2/(8J^2)=6(P/(4J))^2). Thus the third marked coordinate is fixed across the bank. The other two are still tape dependent.

For the **unrestricted local rational** test of this class, only infinity, 2, and finitely many odd primes need inspection. Include primes at which a slope is not a unit, a root (e_i) is not integral, or a difference (e_i-e_j) is not a unit. Outside this set the curve has good reduction and the proposed tuple is a product-one triple of unit square classes. Any local Kummer image is such a triple: if (v_p(x)<0), the cubic forces (v_p(x)) even; otherwise at most one of the three factors is nonunit, and its valuation is even. The image has size four, because the kernel of reduction is uniquely 2-divisible and all four 2-torsion points survive in the finite group. There are also exactly four product-one unit tuples. Hence all such tuples occur. One may avoid the finitely many exceptional points in a local coset by adding a small point in (2E(\mathbb Q_p)). This shortcut does **not** remove good primes from the specific integral-seed, rung or [common-exponent](https://github.com/eliottcassidy2000/math/blob/9eea732e7156c29d07722866a385f3e02186ab9b/research/collatz-common-exponent-shared-digit-tree-and-cycle-tests.md) tests. Local solvability alone is not a rational point; a square-class solution also needs the original integer and trajectory checks. No new length exclusion is claimed.

## Gilbreath: one tape for both wheel primes

The [shared-phase envelope](https://github.com/eliottcassidy2000/math/blob/3ef597c510837950f2734324bc508786f252a625/research/gilbreath-shared-mod3-mod5-top-cones-through-199999.md) permits different starting phases at different moduli, but not different half-gap tapes. This distinction is sharp. For positive parity caps ((6,6,6,1)), the exact depth-three maximum is 5 modulo 3 alone, 3 modulo 5 alone, and 1 jointly. Witnesses are ((6,6,6,1)), ((2,2,6,1)), and ((2,6,6,1)), respectively. Taking the minimum of the two separately optimized bounds still gives 3.

For fixed mod-3 input, the exact compositional boundary record has six elements: identity, zero, and four singleton start/end relations on the two nonzero prime residues. A half-gap divisible by 3 gives identity, and residues 1 and 2 give opposite directed transitions. Thus nonzero half-gap residues must alternate after zeros are erased. Every relation is attained by a word of length at most two (empty word allowed). These are also pairwise distinguishable by admissibility with arbitrary left/right contexts: a left transition can force either input residue, and a right transition can require either output residue. So a bank of fixed-width tests cannot replace the boundary record: the positive tape ((1,3,\ldots,3,1)) fails globally but passes on every proper contiguous subword. These are statements about the arithmetic constraints, not about consecutive primes occurring.

Fixture replay:
```js
function ok(g,p){
 let m=1,z=0;
 for(const a of g){z=(z+a)%p;m|=1<<z;}
 return m!==(1<<p)-1;
}
function height(g){
 while(g.length>1)g=g.slice(1).map((x,i)=>Math.abs(x-g[i]));
 return g[0];
}
let best=[-1,-1,-1];
for(const a of [2,4,6])for(const b of [2,4,6])for(const c of [2,4,6]){
 const g=[a,b,c,1], u=ok(g,3), v=ok(g,5), h=height(g);
 [u,v,u&&v].forEach((z,i)=>{if(z)best[i]=Math.max(best[i],h);});
}
if(best.join()!=="5,3,1")throw Error(best);
```

## Archive transfers

- [Tournament Walsh forest decomposition](https://github.com/eliottcassidy2000/math/blob/e4b3805525927ef04a32564db7436d5310f91188/01-canon/theorems/THM-4761-random-tournaments-the-forest-identity-is-the-walsh-chaos-decomposition-of-kappa.md): the orthogonal decomposition relies on independent labeled arcs. The modular cone example shows why that separation cannot be assumed after coupling the tape.
- [Two-edit necklace norm audit](https://github.com/eliottcassidy2000/math/blob/e4b3805525927ef04a32564db7436d5310f91188/05-knowledge/results/collatz_two_swap_norm_barrier_20261020/crosscheck_two_edits.py): it records both a cyclic class and a concrete oriented word. Likewise the mod-3 block can be composed only with its ordered endpoint record; rotation invariance is not a valid substitute for a fixed boundary.
- [Abelian Rule 90 conductor traces](https://github.com/eliottcassidy2000/math/blob/e4b3805525927ef04a32564db7436d5310f91188/research/rule90_abelian_clock_conductor_trace_precision_20261214.md): the character's actual order controls trace loss, not a uniform ambient period. In the Pell sieve the analogous exact preprocessing retains actual shared prime-power digits before gluing rather than imposing a common full-period state everywhere.
