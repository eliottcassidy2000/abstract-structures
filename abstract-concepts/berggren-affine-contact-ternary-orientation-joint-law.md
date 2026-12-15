# The ternary affine-contact table for Berggren orientation twists

Combine the [literal affine tetrahedron](berggren-tetrahedron-dyadic-register-and-fermat-frame.md) with the [mod-40 classification of orientation twists](https://github.com/eliottcassidy2000/math/blob/8eeaae71cee5b47ecb2c1dbf6cd0d39685ba22dc/research/berggren-orientation-local-twist-classification-mod40.md). The latter guarantees local points for certain twists, not that the same twist admits every specified parent.

Write the orientation equation as Y²=D·Q(m,n), where D=−d and

    Q(m,n)=3m⁴−16m³n+30m²n²−32mn³+27n⁴.

For a primitive projective 3-adic chart (m,n), write v for the 3-adic valuation of the raw marked four-point determinant, whose absolute integer expression in positive Euclid coordinates is 32mn²(m−n)²(m+n). Squareclass columns for D in Q₃×/Q₃×² are 1,2,3,6. Haar probability here is the uniform projective residue measure; conditional entries are probabilities of orientation splitting given the stated affine valuation:

| v | Probability of row | D∼1 | D∼2 | D∼3 | D∼6 |
|---|---:|---:|---:|---:|---:|
| 1 | 1/3 | 0 | 0 | 1/2 | 1/2 |
| 2 | 4/9 | 17/64 | 17/64 | 3/64 | 27/64 |
| 3 | 1/27 | 3/16 | 3/16 | 1/16 | 9/16 |
| ≥4 | 5/27 | 0 | 0 | 1 | 0 |

In particular, a **fixed** twist whose D is not in the squareclass of 3 cannot have an oriented primitive parent at any affine-contact depth of four or more. The bound is sharp as a local statement (every column has a nonzero probability at v=3). A locally soluble D∼3 at 3, e.g. D=3, splits at **every** parent in the deep contact band. Averaging recovers the known 1/8 versus 3/8 marginal orientation densities; the two twists represented by 3 and 6 have equal marginal density but disjoint behavior in the deep band.

## Proof

The four rational collision centers in the projective 3-adic line are 0,∞,+1,−1, each representing one of the four residue classes. At finite centers use t=m/n; at infinity use t=n/m. In each center's ball let j=v₃(t−center), using zero as the coordinate of infinity in the reversed chart. The integer v is respectively j,2j,2j,j, directly from the determinant factorization. The exact form Q at the four centers has values respectively 27,3,12,108. Their valuations e are 3,1,1,3; after removing the powers of 3 the units are all 1 mod 3. Every center has unit derivative in its chart (Q mod 3 is mn(n²−m²)), so Q maps each 3-adic center ball isometrically and measure-preservingly to 3Z₃.

Write D=3^a u modulo squares with a=0 or 1 and u=1 or 2. If j<e, the leading unit at valuation j is uniform, so splitting requires j+a even and then occurs half the time. If j>e the center value supplies the squareclass, so splitting holds precisely for a=u=1 (that is, a=1 and u=1). At j=e the two equally large leading-sign subballs map to one shell with leading unit 2 and to the ball 3^(e+1)Z₃ respectively. Since e is odd, the shell splits iff a=1,u=2. In the deeper ball, summing geometric valuation probabilities gives 3/8 when a=0 and 1/8 when a=1, for either u. Thus the entire tied shell has conditional probabilities 3/16, 3/16, 1/16, 9/16. Each center has measure 1/4, and within a center P(j=k)=2/3^k for k≥1. Combining the two centers in each type yields the table. Exhaustive reduction mod 3⁹ agrees, up to the four root classes where the last unit is still unknown.

## What the reverse construction can impose

[Fresh-prime twisting with prescribed parent cylinders](https://github.com/eliottcassidy2000/math/blob/b9b6371c7c5ff47e7401df9ae210b63ab5db1945/research/berggren-orientation-global-twists-with-prescribed-parent-cylinders.md) chooses D after assigning the parent. In a high-contact 3-adic cylinder it can still generate infinitely many distinct squarefree D supporting global points, but all must be D≡3 mod 9. This is a restriction on the resulting family, not an objection to the construction. Choosing a twist first gives a different question; even a twist having points at every completion need not have an orientation point in a particular parent cylinder. For example D=123 has a rational point at t=4 but can never realize v≥4. None of this asserts a fixed-twist rational point theorem or identifies the ordered four-port separation test with affine determinant valuation.
