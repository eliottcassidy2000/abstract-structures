# Platonic Riemann-sphere quotients: exact local trace gate dimensions

The [Long–Le Blanc exponential-integral proof](https://hexagonmath.org/abs/2612.03322v1) uses the pole bound on a common inverse-branch curve. The [two-pole Laurent extension](https://github.com/eliottcassidy2000/math/blob/38617f6b98498340daa6e77a1ecda66acb267b75/research/exponential-integral-laurent-two-pole-local-trace.md) adds constant local trace at each pole to guarantee exact moments. For a finite rotation group on the sphere the entire many-pole gate can be computed from the stabilizer, and different Platonic solids give different answers.

## One finite-group character test replaces all moments

Let G be a finite group of algebraic Möbius transformations. Take a rational quotient map q: P¹→P¹/G≅P¹, placing one branch value at infinity. Its pole set is a single orbit Gp, with all pole orders d=|G_p|. Write H=G_p (cyclic), and let V be the rational primitives over the algebraic numbers with poles only there, each of order at most d−1, modulo constants. Then

    V ≅ Ind_H^G (regular_H − trivial_H).

Indeed, modulo constants, taking principal parts is an isomorphism by partial fractions on the sphere. At p the orders 1,…,d−1 give each nontrivial character of H once, using a local coordinate linearizing the finite cyclic action. All other pole spaces are its translates. This also treats a pole at the coordinate infinity.

On a regular germ near the chosen pole, the d branches over the quotient coordinate are precisely H-translates of one inverse germ. Thus the individual local trace is constant iff the stabilizer averaging operator vanishes on the class in V. The full gate is the intersection of the kernels for all conjugates of H. In an irreducible representation W this intersection is G-invariant; it is all of W if W^H=0, and zero otherwise. Apply the same assertion to each irreducible factor including its multiplicity. Frobenius reciprocity gives multiplicity dim W−dim W^H in V. Consequently the exact gate dimension is

    Σ_(irreducible W with W^H=0) (dim W)².

Constants can always be freely adjoined; they have zero derivative. Summing the traces over all poles first would average over all G and miss the test.

## Maximal stabilizer orbits of the Platonic solids

Use the vertices of a tetrahedron, the face centers of a cube, and the vertices of an icosahedron:

| Rotation group | Pole order d | Number of poles | Strict primitive window dim V | Nonconstant gate dimension |
| --- | ---: | ---: | ---: | ---: |
| A₄ | 3 | 4 | 8 | 2 |
| S₄ | 4 | 6 | 18 | 10 |
| A₅ | 5 | 12 | 48 | 16 |

For A₄ the two nontrivial one-dimensional characters are both nontrivial on the 3-cycle. The three-dimensional rotation representation has a fixed axis, so does not pass. For S₄ use a 4-cycle. The sign and the standard representation (permutation representation minus constants) have no fixed vector; the sign twist of the standard gains a fixed vector and the two-dimensional representation through S₃ has a fixed vector under the induced transposition. Thus the survivors contribute 1²+3². For A₅ use a 5-cycle. The two three-dimensional representations have fixed axes (one is obtained from the other by the outer automorphism). The four-dimensional representation from the permutation action on five letters has no fixed vector. The five-dimensional representation is the traceless symmetric square of the rotation representation: eigenvalues on the rotation space are 1,ζ,ζ⁻¹, with ζ primitive of order five; the symmetric square has two fixed vectors, one of which is the trace. Hence only the four-dimensional representation survives, with multiplicity four. In particular twelve order-five poles permit **16** nonconstant directions, not the twelve-times-four suggested by the local pole-order window alone.

## Why the gate suffices analytically

The branch change-of-variables argument in the Laurent proof holds pole by pole for rational q and rational A. The coefficient of t^(−m) in the local trace of A at a pole of q is, up to a nonzero factor for m>0, the residue of q^m dA there. Vanishing at every pole makes all q^m dA exact rational differentials on P¹ by partial fractions. The moment primitives evaluated at algebraic endpoints have exponential conjugate bounds and common denominators dividing C^(m+1) lcm(1,…,C(m+1)) for some fixed C: expand in partial fractions at the fixed algebraic pole locations, where powers of fixed pole differences and binomial coefficients suffice before division by the integer exponent plus one. The moment ordinary generating function is D-finite from integrating A′(x)/(1−wq(x)) by partial fractions over its algebraic splitting field; algebraic functions and logarithms of algebraic functions are D-finite. Thus the compact-path exponential integrals are E-functions by the same proof as the Laurent case.

The common-star lift is connected because finite branch loops generate the monodromy, their product being inverse to the loop at infinity. On the common inverse-branch curve, the strict local pole-order ratio still gives ord(dA)≥−ord_pole(t) at every pole above infinity, including after ramified pullback. There are no finite poles of these pulled-back primitives. The division, Cauchy jump, and pole elimination are therefore the same as in the Laurent proof. In particular, the compact-path linear transfer holds with this gate and the same strict pole bound, for algebraic endpoints away from the poles. It does not assert that all 16 gate directions are observable on one named endpoint pair, nor furnish a nonlinear independence theorem.

The exact group-theoretic contrast with the [degree-two versus degree-three geometry](./chord-two-neighboring-square-seams-path-components.md) is that the local move here is an actual stabilizer average. Orbit size alone is not the invariant; whether an irreducible layer has a fixed vector is.
