# Shortest extinction: recursive-versus-free quotient prefactor

Carrier: anchored shortest signed-walk extinction words on a finite abelian two-group G. The exact Hamilton-listing criterion is that the doubled next hop belongs to the translation stabilizer of the visited prefix. Recursive tree listings additionally split into two cosets at every node, with independent subtree choices.

R(G) counts recursive listings, T(G) all shortest listings. Littlewood’s exact tree recursion is R(G)=|G|/2 Σ_[G:H]=2 R(H)^2. The elementary group maximizes it among all fixed-order types, and C4×C2^(d−2) uniquely maximizes among non-elementary groups of order 2^d. This does not make its internal nonrecursive histories rare; their complement is superexponentially rare.

For fixed Q=G/G[2], q=|Q| and N=|G| growing by elementary factors, the exact equivalent is
    R(G)/T(G) ~ (R(Q)/T(Q)) q^(3q/2) / [8^q(2π)^(q/2)] · N^(−3q/2)(qeκ/N)^N,
where κ=8 ∏_(j>=1)(1−2^(−j))^(2^(−j)).
The hyperplane recurrence reduces the constant to the recursive count of the quotient using the explicit scalar gauge. Erasing the quotient's type therefore erases an actual asymptotic factor even at fixed size.

[Extremal non-elementary theorem](https://github.com/eliottcassidy2000/math/blob/e8ee19860568a233e524af84d5c48fa953f79508/research/euclid-gilbreath-coset-tree-extremal-and-recursive-fraction.md), [fixed quotient prefactor and multi-return bounds](https://github.com/eliottcassidy2000/math/blob/0e6a6352e4037d8a09b8b1405e3d4615c77ef6d2/research/euclid-gilbreath-exponent-four-rank-recursive-fraction.md), [Littlewood tree classification](https://github.com/eliottcassidy2000/math/blob/8c00d1558a909fb8e0d317a1a8f7e1dccf1d6c0e/research/littlewood-shortest-extinction-coset-tree-classification.md), [Erdős concentration](https://github.com/eliottcassidy2000/math/blob/130945613f42840b4ea8b7b9b5347ef5e2c337a2/research/erdos-gilbreath-fixed-quotient-shortest-word-torsion-concentration.md).

Scope: fixed quotient, not uniform growing quotient, and abstract group signed-walk dynamics rather than actual noncyclic prime-gap lifts. The prime-2 leading wall remains open.
