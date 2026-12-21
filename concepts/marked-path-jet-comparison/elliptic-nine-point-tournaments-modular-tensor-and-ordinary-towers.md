# Two nine-point elliptic groups: the modular tensor sees what traces and cuts forget

[Feng, Arithmetic Tensor Geometry and the Cost of Sharing Information, §§4–5, 15](https://arxiv.org/pdf/2612.21913v1) motivates checking a common tensor across different coefficient regimes: equivalent real models need not stay equivalent after reduction. Here is an exact finite elliptic test, not an application of the paper's price lower bounds or a proof of Tate or BSD.

## Point counts and intrinsic marked tournament symmetries

Over F_7 take E: y²=x³+3x+2 and E': y²=x³+2. They are smooth (the discriminant factors 4a³+27b² are nonzero mod 7) and each has nine points. E has two affine points above each of 0,2,4,5; E' has two above each of 0,3,5,6. For a point with y nonzero, the tangent formula tests 3P=0 by (3x²+a)² = 12xy²: this is x(2P)=x(P), and 2P=P would imply P=0. For E only x=5 passes, whereas all four marked values pass for E'. The (abstract rational-point) groups are C9 and C3², despite equal Frobenius trace -1 and hence equal extension point counts.

For an odd group A use a connection set S with A minus {0}=S disjoint union (-S), and direct x to y iff y-x belongs to S. Every such tournament has odd-order automorphism group: a nonidentity involution swaps two vertices and reverses the one arc between them. Add the origin-free heap relation w=x-y+z. Its own automorphisms are affine, since f-f(0) preserves addition by taking y=0. The joint automorphism group is therefore exactly A semidirect Stab_Aut(A)(S).

* For C9 choose S={1,2,3,4}. The four out-neighbors of each x induce the transitive order x+1,x+2,x+3,x+4, so the first in that order supplies the intrinsic successor. The bare tournament already has exactly C9.
* In C3² all 16 connection sets are in one GL2(F3) orbit and have stabilizer C3. Take S0={(1,0),(0,1),(1,1),(1,2)}. Its sum is (0,1), so its stabilizer fixes that point, acts faithfully on the remaining three (the set spans), and has odd order. The shear (x,y)->(x,x+y) cycles those three and fixes the fourth. Thus the stabilizer has order 3, so the orbit has 48/3=16 members, all choices. The heap-marked tournament group has order 27 for every choice; the ordinary marked group on the cyclic side has order 9.

These are tournaments on the rational-point sets, not claims about algebraic curve automorphisms.

## Actual ordinary tower of the point group (iteration up to isomorphism)

Starting with C9 gives C9 -> C6 -> C2 -> 1. Starting with C3² gives C3² -> GL2(F3) -> S4 × C2 -> S4 × C2. In the second chain, GL2(F3) acts on the four projective lines with kernel {±I}; the quotient is S4 by its order. Every automorphism of this quotient is inner (it preserves transpositions, and their maximal triples of pairwise noncommuting elements generating S4 are precisely the stars). Lift those automorphisms via conjugation. An automorphism acting trivially on the quotient has form g -> χ(g)g, with χ a central character trivial on the center because the center has order 2. Hence the only options are the trivial and sign characters, both valid. This kernel commutes with all inner automorphisms; the result is S4 × C2. For S4 × C2 itself the same central character argument gives the same abstract next group. This is not stabilization by the canonical inner embedding, and these are towers of the rational-point groups, not of the marked tournament groups.

## The place-sensitive tensor test

Take the multiplication tensor of k[A], with basis products [a][b]=[a+b]. All three flattenings have rank |A| in every characteristic, since multiplication is unital and the output coefficients can be read on inputs with one coordinate the identity. Over an algebraically closed field of characteristic not dividing |A| these are all copies of coordinatewise multiplication in k^|A|, by the character basis.

Over any field of characteristic 3, the two nine-dimensional algebras are k[u]/(u^9) and k[u,v]/(u³,v³), by substituting u=g-1, etc. Their radical nilpotence indices differ, 9 versus 5, and their dimensions by radical layer are (1,1,1,1,1,1,1,1,1) and (1,2,3,2,1). This obstruction survives even independent invertible linear maps on all three legs: if H(xy)=F(x)G(y) relates two unital commutative algebras, F(1) and G(1) are units, as multiplication by each is a composition of invertible maps, and H(xy)=H(x)H(y)/H(1). Thus H/H(1) is a unital isomorphism. No separation of numerical tensor prices follows just from this non-equivalence.

For any finite abelian A, over algebraically closed characteristic p, k[A] is a product of |A_{p'}| isomorphic local factors. The p-primary local factor for exponents e_i has Hilbert series for its radical grading product_i (1+t+...+t^{p^{e_i}-1}). Its coefficient of t counts the number r of factors; multiplying by (1-t)^r gives product_i(1-t^{p^{e_i}}), from which the exponents can be read recursively by the least nonconstant term. So the modular multiplication tensors across all primes suffice to recover the abstract rational-point group and its ordinary tower. In this example only characteristic 3 is needed, and the characteristic does not refer to the curve's field of definition.

## Archived tests with the same information failure

1. [Normalized Pascal carry at odd primes](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/pascal-carry-odd-prime-local-smith-form.md): the *layer profile*, not the unfiltered rank, separates specializations. Here the replacement for the Smith layers is the radical filtration.
2. [Divisor-duad Pell ladder](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/gauss-divisor-duad-pell-ladder.md): a chart intertwines prime exchange without intertwining complementation. In the tournament chart, translations survive but inversion sends S to -S; no unmarked orientation can retain even-order tower operators.
3. [Magic-square diagonal transversal lattice](https://github.com/eliottcassidy2000/math/blob/329b0c1fb0e15599065d8e90e43b14b980f0106f/research/magic-square-six-five-and-sharp-transversal-lattice.md): the integer image lattice is extra data even when a real Gaussian rank has settled. Our analogue is the common integral multiplication table before reduction, not the real/Fourier tensor alone.
