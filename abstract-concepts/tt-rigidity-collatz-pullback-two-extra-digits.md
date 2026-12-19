# What truth-table rigidity transfers: Collatz pullbacks, not descent

I read the linked [TT_RIGIDITY.md](https://github.com/bjoernkjoshanssen/tt-auto/blob/main/TT_RIGIDITY.md), its [masked-column construction](https://github.com/bjoernkjoshanssen/tt-auto/blob/main/RequestProject/TT/Mask.lean), and its [final theorem statements](https://github.com/bjoernkjoshanssen/tt-auto/blob/main/RequestProject/TT/Rigidity.lean). The repository states that every order automorphism of the **whole** truth-table degree order is the identity. Its key bridge is not an assumption of regularity: the mask gives countably many candidate representatives, and the comparison of translated generic rows identifies the correct candidates by a Borel test. I inspected the source; I did not independently run the pinned Lean build.

Here is a stand-alone transfer of the masking method. It separates local permutations, a genuine one-way Collatz operation, and the information a periodic height surrogate cannot retain. It is different from the earlier [obstruction for periodic labels fixed by an iterate](https://github.com/eliottcassidy2000/abstract-structures/blob/4651ebc2a3d4c2ccbe320176c200fa367d5c9943/abstract-concepts/collatz-automorphism-tower-polynomial-order-obstruction.md): the present labels need **not** be invariant.

## A join-and-meet copy of the computable mask algebra

Let G be a generic array of independently variable Cantor columns, and D(S) the degree of the array keeping just columns indexed by S and putting zeros elsewhere. Restrict S to computable subsets of the positive integers. Choose the same G to satisfy the source's independent-column property, and to avoid the boundaries of the following countably many closed equalities: for every computable S,T and two total truth-table functionals, their outputs on the two masked arrays agree. Such a G exists by Baire category; no definability is assumed of the tower or of individual degrees.

Inclusion is reflected by the independent-column property and preserved by computable masking. Union maps to the TT join, because either bank can compute the corresponding parts of the union. Intersection is also the true meet in the **whole degree order**: if two fixed functionals give a common output, their equality holds on a cylinder around G. Freeze coordinates in T and replace coordinates in S∖T by a computable tail agreeing with the cylinder. The output from T is unchanged, and the modified S-array is truth-table computable from the original (S∩T)-array, with a finite prefix hardcoded. This proves the greatest-lower-bound property. For arbitrary selectors one cannot claim the whole power-set order embeds below D(all columns): each TT lower cone is countable.

A finite tournament's named vertex masks therefore have genuine local permutations. For instance, rotate the three singleton marks of an oriented 3-cycle and their joins. This is an order automorphism of the finite marked sublattice; if the repository's ambient rigidity theorem is applied, that rotation **cannot extend** to an automorphism of the full degree order. A type cycle in an automorphism tower only supplies the former kind of local rotation unless a separate extension theorem is proved.

## The Collatz operation is an embedding, not an automorphism

Use ordinary T(n)=n/2 for even n and 3n+1 for odd n. On the mask algebra take S to T⁻¹(S); this induces a join-and-meet self-embedding on the D(S)'s because T is surjective (2x maps to x). Its dth image consists exactly of computable masks constant on fibres of T^d. Indeed the value at 2^d x reconstructs the unique source mask at x. The map is not onto: for example 1 and 8 have the same T-image, so the singleton mask {1} is not a one-step preimage.

## Exact loss for every periodic label

Write the proposed period as M=2^s m with m odd. A binary M-periodic label in the dth image has the form C(n)=F(T^d(n)); F is not assumed periodic, invariant, or given in advance. Then:
    
* At d=s the possibilities are exactly F on the m residues, with no further restriction.
* At d=s+1 the possibilities are exactly F on those residues invariant under y ↦ 6y+1. Equivalently F factors through m with all its factors of 3 removed, and is constant on the cycles of that affine permutation on the remaining modulus.
* At d≥s+2 only constant labels are possible. The preceding stage can still be nonconstant for every s: take m=7 and use the indicator of the fixed point 4 under y ↦ 1−y mod 7.

For the first two rows, the section 2^d x forces F(x)=C(2^d x) to factor through m. Changing n by M preserves the first s branch decisions: if h of those decisions are halvings and a the others, the two values at time s differ by 3^a 2^(s−h)m. So the value modulo m at time s is determined. The next branch is also the same unless all first s steps were halvings; in that case the inputs to the last step differ by the odd m. The two possible outputs mod m are y and 6y+1. Every such pair occurs, by comparing n=2^(s+1)y with n+M. This gives the exact criterion at d=s+1. Invariance under the affine map removes one factor of 3 at a time: residues differing by m/3 have the same affine image, and the induced rule descends to that quotient.

For the last row set g(x)=C(2^s x) modulo m. A d=s+2 fibre mask is constant on all earlier equal-time collisions as well. For each odd x, T(x)=T(6x+2); after doubling both inputs this is also a two-step collision at 2x and 12x+4. Apply these after s common halvings and run odd x through every residue modulo m. We obtain
    
    g(y)=g(6y+2)=g(6y+4).
    
Again remove factors of 3, then 6 is invertible and the two expressions imply invariance under translation by 2. This generates every odd cyclic residue group. Finally, n and 2^s T^s(n) have the same time-s image, so constancy on multiples of 2^s implies constancy everywhere. Larger d only shrink the image.

The proof uses only finite collisions and the named inverse section, never a termination assumption. It rules out the entire periodic-mask subalgebra as a carrier of indefinitely transportable nontrivial orbit labels. A proof of positive-integer Collatz would have to retain information outside that subalgebra; a transfer to automorphism towers would still need an actual global extension or a different invariant. No Chan–Pak or Collatz conjecture is settled here.

## Signed shortcut rails: classify exactly what survives

The same calculation explains when persistent residue marks **do** survive. Let U(n)=n/2 on even n and (a n+b)/2 on odd n, with a,b odd, a>0; work on the integers, or on the positive integers when a+b≥2. Use the same M=2^s m and let m₀ denote the largest divisor of m coprime to a. For masks periodic mod M, the following states classify the image of U^d:

* At d=s, any binary mask F on Z/m is possible.
* At d=s+1, F must be invariant under y ↦ a y+b/2 modulo m. Equivalently it factors through m₀ and is invariant under that affine permutation there.
* At every d≥s+2 the family stabilizes. Put g=gcd(m₀,|b|). The surviving masks are exactly functions of n mod g constant on the cycles of multiplication by a. In particular stable **nonconstant** masks exist precisely when g>1.

The section x↦2^d x again forces F to be periodic mod m when d≥s. The first s branches are fixed on an M-class and two M-congruent inputs at time s have outputs differing by an odd multiple of m (in fact a power of a times m for a single increment). The next parity can vary; comparing both options against an even final branch gives the displayed affine symmetry. Necessity can be checked on n divisible by 2^s, since the M-congruent starts 2^s(x+jm) let x run through both parities without changing its residue mod m.

At depth s+2 those same starts let x run through every mod-4 class. With y=x/4 mod m, the three length-two words even–even, even–odd and odd–even give y, a y+b/2, and a y+b/4. All corresponding F-values must agree. The first affine symmetry allows successive removal of the prime factors common to a and m: y values differing by m/gcd(a,m) have the same affine image, and the operation iterates on the new quotient. Once a is invertible, comparing the two affine symmetries gives invariance under translation by b/4; factoring modulo g removes the translations and leaves multiplication by a. Conversely on that smaller modulus, any such F satisfies F(U^d n)=F(2^(−d)n), since the odd branches only introduce powers of a and b=0 mod g. Thus the stable classification holds at every larger depth, not merely on a finite sample.

For the usual +1 and −1 Collatz rails (a=3,b=±1), every periodic mask still collapses after the two extra steps. For the offset-only family a=1, it instead retains precisely residues modulo gcd(m,|b|). This matches the odd-modulus register behind the [explicit many-basin family](https://github.com/eliottcassidy2000/math/blob/75d95ab31162973355ebb50cbbca989f58ed6dc6/research/riemann-tt-identical-shortcut-families-with-exact-basin-spectra.md), while making no area- or density-to-integer descent inference for 3x±1.
