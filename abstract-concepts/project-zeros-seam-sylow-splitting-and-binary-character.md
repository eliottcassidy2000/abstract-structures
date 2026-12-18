# The seam for arbitrary Sylow groups, including the modular four-cycle exception

This extends [Euler's cyclic odd-prime test](https://github.com/eliottcassidy2000/math/blob/2a24338bd3296eee74979fbd9aabf1beba573c69/research/project-zeros-seam-cyclic-odd-prime-exact-splitting.md) and [the full-symmetry obstruction](https://github.com/eliottcassidy2000/math/blob/80e39c67d0125c0a7023897242f1325b35fe859b/research/project-zeros-regular-factor-seam-no-full-linear-symmetry.md). Use the integral unsigned-incidence kernel L of K_n, and a bad prime p dividing the centering denominator. Write W=L/pL. For a relabeling group G, the question is whether some G-invariant linear form on W takes the all-edge vector J to 1.

**At odd p the answer is yes exactly when a Sylow p-subgroup fixes at least two vertices.** This does not require any element to generate that subgroup. At p=2 there is a second mechanism, governed by a character and the parity of two-edge orbits.

## Reduction to a marked augmentation space

Let P be a Sylow p-subgroup. A P-invariant functional taking J to 1 extends to a G-invariant one by averaging its translates over left cosets of P (divide by [G:P]); the converse is immediate. Since n≡1 mod p, P fixes at least one vertex z. Forget the edges through z. Integrally L maps isomorphically to the total-zero lattice on the internal edge set Ω: the omitted coefficients must be the negatives of the internal degrees, and the integral equation at z is twice the internal total. Thus over every p, **including p=2**, W identifies with the augmentation subspace of F_p^Ω. J identifies with the all-ones vector on Ω. This uses reduction of the integral kernel, not the potentially larger mod-two unsigned kernel.

Extend a linear functional on W to a coefficient function c on Ω. Invariance means that for each g in P the difference c(gx)−c(x) is constant as x varies, because the annihilator of the augmentation subspace is the constant functions. These constants form an additive character χ:P→F_p. A character occurs precisely if it vanishes on every internal edge stabilizer: on each orbit choose a base x and set c(gx)=c(x)+χ(g). The choices of c(x) are arbitrary, one per orbit.

An internal fixed edge immediately works, by its coordinate. If there is none, every orbit size is divisible by p, so the choices of base values do not affect the value on J. If χ is zero the total is zero. If χ is nonzero, its values on each orbit occur equally often, so the contribution is

    (|O|/p) (0+1+...+(p−1))  in F_p.

For odd p this is zero, proving nonsplitting with no fixed internal edge. A fixed edge under an odd-order group fixes both endpoints. Conversely, if two vertices are P-fixed, there is a fixed edge in the original lattice giving the desired functional directly.

## At p=2

In the absence of fixed internal edges, the character calculation says the seam splits **iff** the number of size-two internal edge orbits is odd and there exists a nonzero character vanishing on all internal edge stabilizers. Equivalently the character must give the same swapping action on every size-two orbit and all other edge stabilizers must lie in its kernel. For the cyclic four-cycle on four internal vertices and a fixed fifth vertex, the diagonals are one size-two orbit and the sides are a free size-four orbit. Thus the character of the cyclic group modulo 2 gives a split, despite no fixed edges. In K_5 with a V_4 regular action on those same four vertices, there are three size-two orbits but their actions give three different characters, so the split fails. This is a direct group-action distinction, not a change in the centering denominator.

There is no exotic character split when n≡1 mod 8. Indeed, if no edge is fixed then z is the only globally fixed vertex (the number fixed is odd) and no internal vertex orbit has size two. A size-two edge orbit must consist of two disjoint edges spanning a single four-vertex orbit: if those edges meet or their endpoint set is not transitive, their endpoint set contains a fixed vertex or a two-orbit. On a four-vertex orbit, the invariant perfect matchings are the fixed points of a 2-group acting on the three perfect matchings, so their number is odd. Hence the parity of the size-two edge count is the parity of the number of size-four vertex orbits, which is (n−1)/4 mod 2.

Consequently, at p=2 if the centering denominator is divisible by 4, then r is even (n is odd), and n≡1 mod 8. In that situation a fixed edge of the Sylow group is necessary and sufficient already mod 2. This addresses a finite equivariant recovery question, not the existence of an absolute shtuka.
