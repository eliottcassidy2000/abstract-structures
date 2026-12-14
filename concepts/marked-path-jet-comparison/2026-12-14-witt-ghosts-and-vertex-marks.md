# Witt ghosts recover a determinant, not a route

Inputs: [Barsky–Pérez-Marco–Ramis, §§5, 10](https://arxiv.org/html/2606.01395v2), [Adkins, polynomial Sidon, Proposition 1](https://github.com/dannyadkins/vibemath/blob/main/notes/erdos-324/polynomial-sidon.tex), and the [existing rooted XOR chart](https://github.com/eliottcassidy2000/abstract-structures/commit/0c59c9e61adfce42316ed7e0636cd5f4bceefa4e). The paper explains how multiplying the spectral atoms makes ghost components multiply; the two small results below specify which marks to keep before this scalar read.

## Exact six-vertex obstruction and a repair

Begin with the transitive order 1→2→…→6 (all forward arcs). On board L reverse 14,15,24; on board R reverse 12,13,16,24. The integer adjacency matrices have the same first six traces, (0,0,12,12,10,48). Newton identities give the same reciprocal determinant 1−4t³−3t⁴−2t⁵, hence all scalar ghosts coincide. Their Hamiltonian-path counts are 13 and 17. To replay the path counts use F({v},v)=1 and F(S,v)=sum_{u in S−{v}, u→v} F(S−{v},u), then sum over v at the full set. Thus no manipulation of unmarked ghosts alone can recover both counts.

The compact state is a squarefree, vertex-marked walk before the last read. For adjacency A, use D=diag(x_v) in R=Z[x_v]/(x_v²), and set
```
B = A D
P = 1ᵀ D (I−tB)⁻¹ 1.
```
In P, an occurrence of a vertex writes its name; revisiting it makes the term zero. Thus the coefficient of t^(|S|−1) times the monomial x_S counts paths using exactly S. For a nonempty S of size at least 3, the coefficient of t^|S| x_S in tr(B^|S|) is |S| times the number of directed cycles on S (each rotation supplies a start). One need not retain all ordered paths: the endpoint can be summed after composition, not before. For wholly disjoint factors, external marks and tensor products preserve componentwise return ghosts; shared marks must be identified before applying x_v²=0. This is a concrete instance of keeping precisely the relation that a projected count forgets. For a four-vertex XOR cut chart, fix the reference vertex first: three triangle parities recover the switched orientation class, but that quotient is not the same as vertex-marked walk composition.

## Exact guard for the polynomial Sidon progression

Fix a positive exponent k. For every nontrivial primitive positive collision u of two pairs of k-th powers, define
```
d(u) = gcd(|u_2−u_1|, |u_3−u_1|, |u_4−u_1|).
```
For any M≥2 the progression ((Mn+1)^k)_{n≥0} is Sidon **if and only if M divides no d(u)**. Necessity of finding such a divisor from a progression collision: divide by the common gcd, a unit mod M, so all primitive entries are congruent. Conversely if M divides d(u), their common residue is a unit: any prime dividing it and M divides all four u_i. Multiplying by a positive inverse of that residue mod M puts all four entries in the progression, preserving nontriviality.

This replaces a sufficient bound on every primitive height with an exact common-mark condition. A bound on d(u) alone, or a proof that the d(u) omit multiples of one fixed modulus, would suffice. For a proposed modulus, the local test alone cannot establish that exclusion: it is the global collision set that matters. No new unconditional exponent is asserted. Squarefree marks and the affine congruence guard solve different problems; the reusable step is to defer forgetting the shared labels until after gluing.
