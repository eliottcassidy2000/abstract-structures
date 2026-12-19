# Pythagorean rotations move seven-octahedral solutions deeper inside the positive box

Start from the [FCC/BCC parity dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/5156c303715fd452b5a43dae569e0e06bc1cd296/abstract-concepts/cubic-parity-fcc-bcc-metagraph-leaf-symmetry.md) and the [centered seven-octahedral chart](https://github.com/eliottcassidy2000/abstract-structures/blob/80a2e6e479783442f07e54b4baf44fe519210fdc/abstract-concepts/pollock-octahedral-fcc-bcc-positive-dyadic-band.md). Write M(K) for the smallest max(|x|,|y|,|z|) among integer triples of squared norm K. Since O(t)=(2t³+t)/3, the seven terms with paired indices m±x,m±y,m±z and singleton u have sum 6O(m)+O(u)+4mK. All six paired indices are positive precisely when the offset vector fits the box of half-width m−1.

## Sharp contrast between the dyadic and Pythagorean families

For all s≥0, M(4^s)=2^s: if three squares sum to a multiple of four their roots are all even; descend to norm 1. In fact M(4^s K)=2^s M(K) on every representable K by the same argument.

In contrast,
    
    lim_(r→∞) M(25^r)/5^r = 1/√3.

The lower bound is Euclidean. For the upper bound, use the 3–4–5 rotation A=[[3,−4],[4,3]]/5 in the xy-plane k times, then in the yz-plane l times. Acting on (1,0,0) produces the unit vector

    (cos(kθ), sin(kθ) cos(lθ), sin(kθ) sin(lθ)),   cos θ=3/5, sin θ=4/5.

The angle θ/π is irrational: if it were rational, 2cosθ=6/5 would be the sum of roots of unity and therefore an algebraic integer, impossible for a nonintegral rational. Each rotation can independently approach the angles arccos(1/√3) and π/4 arbitrarily closely, by density of irrational rotations. Fix nonnegative k,l realizing a given tolerance. The vector has denominators dividing 5^(k+l), so multiplying it by 5^r gives an integer triple for *every* r≥k+l. The tolerance is arbitrary. The same ratio holds at all dyadic scales 4^s25^r.

Explicitly k=l=1 gives (15,12,16) at K=625. With center 17 the six positive indices are (2,32),(5,29),(1,33); with u=1 their sum of octahedral numbers is 62187. In this chart this uses K/(m−1)²=625/256, beyond the automatic positive band K≤(m−1)². Along the rotated family one can asymptotically reach the geometric limit K/(m−1)²→3 by taking m=M(K)+1. This is a selected family, not a coverage theorem for intervals.

## What the solids forget

The rhombic dodecahedron and truncated octahedron are the FCC and BCC Voronoi cells in the parity dictionary; the paired-index cap is a cube, not either Voronoi cell. The rotations preserve the norm and are the identity modulo 2 (interpret denominator 5 as a unit), hence preserve both parity conditions, but they do not preserve the cube and are not integral automorphisms of the lattice.

More strongly, fix any dyadic precision 2^q. The two plane rotations have finite orders modulo 2^q, so require k and l to be multiples of these orders; these restricted angle orbits are still dense. Also require r to be a multiple of the order of 5 modulo 2^q. Then the rotated integer offset triple is congruent to (1,0,0) modulo 2^q, even while its normalized max-coordinate tends arbitrarily close to 1/√3, versus exactly 1 for the normalized dyadic-axis family. Thus no fixed dyadic precision on the marks can determine the normalized box cost, even for these exact square norms. The missing Pollock step is reaching arbitrary residual K with small positive indices, not just these Pythagorean norms. [Brady's threshold](https://arxiv.org/abs/1509.04316) concerns all sufficiently large targets and uses a different, unequal-center construction.

## Five tetrahedral terms: a two-dimensional companion

For T(t)=t(t+1)(t+2)/6 the two pairs m±x,m±y and singleton u give 4T(m)+T(u)+(m+1)(x²+y²). The same one-plane rotation gives lim M₂(25^r)/5^r=1/√2, the sharp square-box limit, and M₂(4^s)=2^s by the same modulo-four descent. The high-precision parity retention also works in this section with the unused third coordinate zero. At m=5, x=3, y=4, u=1, this produces 291 exactly with positive indices (2,8,1,9,1). Unlike the three-coordinate octahedral chart, a two-coordinate norm can have odd-prime obstructions: a prime 3 mod 4 dividing x²+y² must occur to even valuation, by descent after −1 is ruled out as a square modulo that prime. The rotations therefore supply a new range of positive examples for both stencils, not uniform coverage of the tetrahedral residuals.
