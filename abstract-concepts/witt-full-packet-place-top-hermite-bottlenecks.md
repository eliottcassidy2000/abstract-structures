# Place the worst marked Hermite bottlenecks at any m centers

Let p be odd and 2≤m<p. Fix a complete packet of p normalized centers u_i∈Z_p with u_i≡i mod p. The actual centers are b+p^v u_i with v≥1, and there are m Hasse reads at each. Write the monic root polynomial F(X)=∏(X−u_i) and the normalized local factor
```
H_i(z)=F(u_i+z)/(z F'(u_i)),  B_i=[z^(m−1)] H_i(z)^(−m).
```
These are the top marked coefficients in the [local reciprocal precision test](https://github.com/eliottcassidy2000/abstract-structures/blob/57f69df0f3dc5df0ee201bf72ba61fb07b7528b3/abstract-concepts/witt-many-center-hermite-worst-smith-precision.md). The global worst loss is already known to be v(pm−1)−1. This result identifies which named centers must pay it and what changes when their lifts can be selected.

**At least m centers have v_p(B_i)=1. Conversely any m can be exactly the bottlenecks.** More strongly, hold the actual normalized lifts of any m anchors fixed. At each of the other p−m centers prescribe an arbitrary element of pZ_p as B_i. There is a unique choice of the remaining normalized lifts attaining all targets. In particular, setting them all to zero confines the worst columns to exactly the m anchors. This extends the [two-anchor linear case](https://github.com/eliottcassidy2000/absolute-shtuka/blob/1a51a60a98b77d8ee7c383efd87e58512c220642/sources/witt-full-residue-packet-prescribed-linear-hermite-loss.md).

## Proof

Write F=X^p−X+pG with deg G≤p−1. Since H_i≡1−z^(p−1) mod p, all its positive coefficients through degree m−1 lie in pZ_p. Modulo p², the top reciprocal coefficient is therefore −m D^mF(u_i)/F'(u_i), where D^m is the Hasse derivative. After division by p its residues across the packet are evaluations of a polynomial of degree **exactly p−m**, up to a common unit: the leading coefficient comes from binom(p,m)/p and the term D^mG has smaller degree. This nonzero polynomial has at most p−m zeros, proving the mandatory bottleneck count. This is a marked refinement of the [one-digit saving argument](https://github.com/eliottcassidy2000/math/blob/108140402a1dc559c38c67c568b38f7a5a081d4f/research/littlewood-witt-hasse-full-residue-packet-exact-one-digit-saving.md).

For exact placement, perturb F at precision p^h (h≥1) by p^h E. The difference has degree ≤p−1 and vanishes at the m fixed anchors. Conversely every mod-p polynomial E divisible by the product of the m distinct anchor residues is a possible first-order change from moving the free roots: at each other root, the displacement is −E(u_i)/F'(u_i), and the evaluation matrix is invertible. Equivalently one can lift E integrally with the exact anchor factors before perturbing the monic product.

The change in B_i divided by p^h modulo p is a common nonzero unit times D^m E(i). To see that root motion and normalization add nothing at this precision, note that D^j(X^p−X) is identically zero modulo p for 2≤j≤m, while F'≡−1. All nonlinear terms using positive coefficients of H_i have zero first variation modulo p through degree m−1. Thus only the change in that top coefficient survives.

On degree ≤p−1, D^m has kernel exactly the polynomials of degree <m, since binom(j,m) is a unit for m≤j<p. This kernel intersects the anchor-divisible subspace trivially. Their dimensions show that D^m maps that subspace bijectively onto polynomials of degree ≤p−m−1. Evaluating at the p−m free residues is again invertible. Hence each digit of the free lifts is forced by exactly one nonsingular linear system. Induction starting at the automatic zero reduction, and completeness of Z_p, give the claimed existence and uniqueness. When all targets are zero, the first-digit polynomial must have precisely the p−m free residues as roots, so every anchor attains the worst valuation.

At p=5 and m=3, keep normalized lifts 5,16,27 at residues 0,1,2. An integer replay gives the other lifts 11778 and 3879 modulo 5^6 for zero targets. The residues of B_i/5 are (2,1,2,0,0) in residue order. I checked 72 independent anchored modular lifts at p=3,5,7,11, with both zero and nonzero prescribed targets. The check solved the finite-difference lift system on the roots directly, rather than using the polynomial-basis isomorphism in the proof.

At m=p the top term has valuation one at every center, as in the existing theorem; no movable bottleneck remains. Nothing here identifies a global gluing map or the complete Smith profile for arbitrary lifts.

## Random lifts: number of centers saving an extra digit

Fix any m anchor lifts and take the other lifts independently Haar-uniform in their prescribed residue classes. Put d=p−m and let Z be the number of centers at which v_p(B_i)≥2. The first digit of B_i/p, up to a common unit, is a polynomial of degree d with fixed nonzero leading coefficient and all d lower coefficients independent uniform. This follows directly from the tangent isomorphism in the proof. For k≤d, any k named residues vanish jointly with probability p^(−k) by interpolation; for k>d no such set vanishes. Inclusion–exclusion gives the exact law
```
Pr(Z=z) = binom(p,z) p^(−z) Σ_(j=0)^(d−z) (−1)^j binom(p−z,j) p^(−j),
0≤z≤d.
```
Thus Z tends to Poisson(1) whenever d→∞ as p→∞. If d stays fixed, the distribution instead tends to (1/z!) Σ_(j=0)^(d−z) (−1)^j/j!, the fixed-point count of a uniform permutation on d letters. For m=p−1, for example, one center always saves the additional digit and its label is uniform. This extends [the random two-jet law](https://github.com/eliottcassidy2000/absolute-shtuka/blob/6f283f72539cb80e4a118b77c793e3b7f3c2b20e/sources/witt-full-packet-random-linear-loss-sharp-counts.md), and explains what replaces the Poisson limit near the largest jet lengths.

The factorial moments here are exact for the first digit; when the anchors were fixed before drawing the lifts, some saving labels could be among those anchors. The higher digits at those labels should not be inferred to be independent under that conditioning. If instead *all* lifts are Haar, condition on all first digits and on the actual values of any m non-saving anchors. The remaining lift-to-coefficient map is a bijection on each residue cylinder by the digitwise proof, and preserves uniform measure there. It gives independent geometric further savings at the selected zero labels. This is a statement about the top marked coefficient; other coefficients can still determine a given center's total local precision loss.
