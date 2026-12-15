# The 45 wheel coordinates, a signed Petersen comparison, and actual 9/4 torsion

In the [marked, optimal width-45 read](https://github.com/eliottcassidy2000/math/blob/5bcb6ffab83eff4274695bd90a6a51dc5b057fc0/research/gilbreath-full-conductor-curried-rank.md), take the displayed order 3,5,13,17,7,11. The 45-dimensional cut space can be taken on the two-prime side, with natural saturated lattice L=A_7⊗A_11, where A_p is the integral augmentation lattice on the p−1 nonzero residues. Using the dual read lattice instead gives the same module tests here. This does not assert that the cut's specific integer matrix image is saturated. The [reflection-pencil result](https://github.com/eliottcassidy2000/abstract-structures/blob/dccd11928254cdbadb4f54a9d1e254677162600d/abstract-concepts/gilbreath-wheel-reflection-pencil-complete-rank-locus.md) gives its exact rational-rank exceptions under varying weights. Here we test integral signs and a different operator on that lattice.

## Same diagonal rational reflection, different integral reflection

For a named antipodal pair of residues, the differences to the last pair and their reflected partners give
`A_p = Z[C2]^((p−3)/2) ⊕ Z_−`.
Indeed take one representative a_i per pair, use e_(a_i)−e_(a_last) and their negatives' corresponding differences, and finish with e_(a_last)−e_(−a_last). They constitute an integral basis. It follows that with **simultaneous** reflection L is 22 regular two-cycles plus one positive fixed line, with trace 1.

Compare the [45 switch edges of the nine-clock](https://github.com/eliottcassidy2000/math/blob/0d8544b5afd1590091fe17849e9db764a984969a/research/paley-nine-duad-exchange-six-petersens-and-final-spheres.md), in KG(6,2), not the 15 edges of one Petersen deletion. Give each switch edge a direction as in the ordinary oriented edge-chain module. A double transposition of the six labels has three fixed edges preserving direction, two fixed edges reversing direction, and twenty swapped edge pairs. Thus the oriented graph lattice has the **same rational trace 1** and the same rational reflection dimensions (23,22), but the dimensions of the fixed spaces mod 2 are 25 on the graph and 23 on the wheel. Equivalently, the indices of the sum of the two integral eigenspaces are 2²⁰ and 2²². The lattices are not integrally equivariantly isomorphic as given.

This discrepancy has an exact repair, obtained independently and in both directions in the [parallel minimum-index proof](https://github.com/eliottcassidy2000/math/blob/f84ef4ecc895e7c0667808a7493a7a4d759132de/research/gilbreath-width45-oriented-switch-minimum-integral-index.md). Pair two fixed positive graph lines f_i with the two negative fixed lines g_i. Adjoin the two halves (f_i+g_i)/2. Their reflected partners (f_i−g_i)/2 then form two integral swap blocks, leaving exactly one positive fixed graph line. The resulting index-four overlattice is isomorphic to L as a one-involution lattice. Index four is minimal: an odd index cannot change the mod-2 rank of 1+reflection; an index-two extension can change it by at most one, by passing through the image hyperplane of the reduction map. The missing rank is two.

This depends on *which* graph edges are oriented. The [Petersen-pair comparison](https://github.com/eliottcassidy2000/math/blob/ee1a6fd333995aaef8549d557e786a814d116545/research/petersen45-signed-crt-baer-height-and-oriented-read.md) orients edges between pairs of the ten vertices of one Petersen deletion, not switch edges between the fifteen duads. Under the same double transposition that version has trace −3, and the unsigned version has trace 5. The one-involution repair here does not intertwine the two independent CRT reflections (see also the [parallel joint census](https://github.com/eliottcassidy2000/math/blob/09b088b3b6203475972a13b04b4a0bfdc5f3d077/research/petersen45-two-reflection-sector-classification.md)): their traces on L are −9 and −5. Every natural oriented switch-edge lift induced by a graph involution has trace 45,9,1,or −3 (or its negative if globally twisted), never magnitude 5. All graph automorphisms are relabelings of six symbols: the maximum pairwise-intersecting families are the six stars, and every duad is determined by its two stars.

For both signs at once the sector dimensions are (8,10,12,15). As a lattice for the Klein group, L is eight regular Klein blocks, six regular two-cycle blocks twisted on the other sign, and one sign-by-sign line. The joint eigenlattice quotient is therefore (Z/4)^8 ⊕ (Z/2)^22, as in the [independent sign calculation](https://github.com/eliottcassidy2000/math/blob/bd070ace160023f34d618034d28a5875a81eb225/research/gilbreath-rank45-antipodal-integral-gluing-and-petersen_20261215.md): the 4-by-4 sign matrix has Smith factors (1,2,2,4). This is dyadic gluing, not elliptic torsion.

## An odd torsion calculation from the actual scalar 9/4

Multiplication by rational numbers with unit denominators is well-defined on the residue labels at 7 and 11. The actions below then permute the coordinates before restricting to A_p. These are local multiplicative transports on the marked read, not assertions that the full cut tensor or a prime orbit is invariant.

| multiplier | mod 7 | mod 11 | combined order |
|:--|--:|--:|--:|
| 3/2 | 5 | 7 | 30 |
| 9/4 | 4 | 5 | 15 |
| 3/4 | −1 | 9 | 10 |

For σ=9/4, the square subgroup acts on each local alphabet with two orbits, of sizes three and five respectively. Put R_m=Z[C_m] and I_m=ker(augmentation). The integral map (a,b)→(a,a+b) on the two orbit registers identifies A_7=R_3⊕I_3 and A_11=R_5⊕I_5 for σ. Coinvariants mean quotienting by v~σv. Since σ generates the product of the two coprime cycles, use the coinvariants of each tensor factor separately. The coinvariants of R_m are Z, and those of I_m are Z/m: g−1 generates that quotient and the relation (1+g+...+g^(m−1))(g−1)=0 gives order exactly m, also seen by the coefficient-index sum mod m. Therefore
`coker(σ−1 on L)=Z ⊕ Z/3 ⊕ Z/5 = Z ⊕ Z/15.`
The rational characteristic polynomial is (x−1) Φ_3² Φ_5² Φ_15⁴. No relabeling of six symbols has order divisible by 15, so this rotation cannot be the switch graph's relabeling action.

The half-step ρ=3/2 gives a further distinction: ρ²=σ and ρ¹⁵ is simultaneous negation. On the two-orbit register (a,a+b), negation acts by (x,y)→(y−x,y). The inclusion I_m→R_m has zero map on coinvariants. Thus simultaneous negation fixes the free line of the σ-coinvariants and negates both odd torsion factors, killing them on passage to the ρ-coinvariants. Those are just Z. For η=3/4, the cyclic subgroup is the product of reflection at 7 with the square subgroup at 11, so the coinvariant quotient is (Z²⊕Z/2)⊗(Z⊕Z/5) = Z²⊕Z/2⊕(Z/5)². The signed physical rail is η and still requires 4^j3^k to divide h for the requested j forward and k backward steps. These local torsion computations do not turn 9/4 into a physical two-step rail: the actual two-step multiplier is 9/16.

Finally, at the [signed wedge](https://github.com/eliottcassidy2000/math/blob/b48e379758bbd68cdba69ea1e968953f7f101e3e/research/fermat-signed-idempotent-squareclass-and-rail-packet-sieve.md) the two different signs at 3 and 7 glue to the marked CRT involution 8 mod 21; 2·8=16≡4². They do not glue to a scalar +1 or −1. This failure persists after 2 is inverted and is distinct from the index-four dyadic repair above. Both 7 and 11 are [Ogg primes](https://www.numdam.org/item/SDPP_1974-1975__16_1_A4_0/), but the odd torsion just computed comes from the orders of the residue multipliers, not from the [level-11 elliptic 5-torsion or Petersen's 15 Ogg-card comparison](https://github.com/eliottcassidy2000/math/blob/72f507a0cd2439d3157dfa9e4400a4af16e06d22/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md). It gives no prime-count cutoff.

## Tiny replay for the marked permutations

```js
const a=(x)=>{if(!x)throw Error('certificate failure')};
const V=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)V.push((1<<i)|(1<<j));
const E=[];for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)if(!(V[i]&V[j]))E.push([i,j]);
function counts(k){
 const p=Array.from({length:6},(_,i)=>i<2*k?i^1:i);
 const z=V.map(v=>V.indexOf(p.reduce((w,i,j)=>w|(((v>>j)&1)<<i),0)));
 const s=E.filter(([i,j])=>z[i]===i&&z[j]===j).length;
 const r=E.filter(([i,j])=>z[i]===j&&z[j]===i).length;
 return [s,r,(E.length-s-r)/2];
}
a(E.length===45&&counts(1).join()==='9,0,18'&&counts(2).join()==='3,2,20'&&counts(3).join()==='3,6,18');
function ord(u,p){let v=1,k=0;do{v=v*u%p;k++}while(v!==1);return k}
a([5,6,4].map(v=>ord(v,7)).join()==='6,2,3'&&[7,9,5].map(v=>ord(v,11)).join()==='10,5,5');
```

Three independent archives: [pentagon-operator coherence](https://github.com/eliottcassidy2000/math/blob/f17bc9393834e36f1aeca69f75759e4981bdcd57/05-knowledge/results/collatz_pentagon_operator_coherence_20260930.md) separates a graph rebuilt from cycles from the original graph action; [the (p=11) Walsh script](https://github.com/eliottcassidy2000/math/blob/0485efbe4321eebc7c6079d3cf75577189fa9b57/04-computation/ck_walsh_signs.py) distinguishes signs of named residue flips from closed-walk trace information; and [the Knuth torus-cycle comparison](https://github.com/eliottcassidy2000/math/blob/9c9ee487fc05216bb6914348788a08a27cb45077/03-artifacts/drafts/knuth-connections-research.md) separates an algebraic cycle order from an enumeration of Hamilton paths. The common test is to write down the action before identifying objects with the same number of coordinates.
