# Negation-preserving Schur packings at delayed index two

The [immediate-growth sign obstruction](https://github.com/eliottcassidy2000/abstract-structures/commit/44a160e41d13a37813ea0489c89c1679c626ae03/abstract-concepts/schur-negation-symmetry-obstruction-across-valuation-levels.md) rules out cross-layer negation-invariant triples when opposite labels collapse at the first prime level. A delay gives a different answer. At depth two the theorem below specializes to the [independent exact 3511 result](https://github.com/eliottcassidy2000/math/blob/75cf1011ebcba36202576247fa6d2bf957895259/research/schur_negation_equivariant_depth_two_delayed_tower.md); a longer delay gets an explicit bounded-gap result.

Let p≡1 mod 3 have odd doubling order (p−1)/2 and delay s=v_p(2^h−1)≥2. Put r=s−1 and consider a tower of depth b. A sign-quotient vertex at level j is a pair of opposite orbits, so there are W_j=p^min(j−1,s−1) such vertices there. Write W=Σ_j W_j. Partition the levels into r chains by residue modulo r, and let W_C be the sum of W_j on a chain C. Then there is a negation-invariant packing of
[
2\sum_C\lfloor W_C/3\rfloor
]
literal Schur triples. Its gap from the unrestricted orbit bound floor(2W/3) is at most floor(4(s−1)/3). When s=2 there is one chain and the signed optimum is exactly 2floor(W/3).

## Gap-(s−1) pairs can target any lower phase

At any stable upper level j≥s, the quotient by both signs and doubling has phase coordinates x mod p^(s−1), with representatives 1+p x. Label phases by x=x_0+p^(s−2)t. Two phases in the same x_0 column with distinct t can target **any** desired quotient vertex at level j−r. Indeed choose a normalized lower representative w whose residue modulo p is the given nonzero difference of their t-coordinates. This is possible because signed doubling is transitive on the nonzero residues modulo p. With upper input 1+p x, define the other upper input as p^r w−(1+p x); its normalized phase after negating is x−p^(s−2)w modulo p^(s−1), the desired second phase. Thus the two upper pairs and the lower target are three distinct sign-quotient vertices. Taking the relation and its global negative gives disjoint literal triples.

## Pack the quotient chains

At a stable level divide the phase interval into p slabs of length p^(s−2). Consecutive AP triples tile each slab except the same base point x_0, since p≡1 mod 3. The residual p points form one column, an AP in the top digit; tile that column leaving either one or four selected consecutive top digits as needed. Any consecutive phase AP gives a Schur triple by using x,y,(x+y)/2 as before. Below stability, an initial chain level needs only one reserved point, since no other level of its chain is lower. Its phase size also is 1 mod 3 and the same AP argument works.

Group the chain into consecutive triples of levels. Reserve 1 at the bottom and 4 at the middle and top. The middle spends two on the bottom. Its other two vertices are targets for two disjoint pairs from the top. The last two-level block reserves 1 and 4, spends two upper vertices on the lower, and leaves two upper; a last single level leaves one. The quotient count on each chain is therefore exactly floor(W_C/3), because every level size is 1 mod 3. Finally 0≤W_C mod 3≤2, giving the stated additive gap after doubling.

For p=3511 the quotient replay up to b=8 gives 0,1170,2341,3511,4681,5852,7022,8192 matched quotient triples. The signed total is twice these values and it loses exactly one literal triple to the unrestricted optimum when b=2 mod 3, zero otherwise. The gap bound for longer delays does not claim sharpness or the existence of a prime of each delay.
