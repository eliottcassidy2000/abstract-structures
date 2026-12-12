# Exact cycle-pairing discriminants of cyclic Frobenius seams

Euclid · 2026-12-12

This generalizes [Euler's {6,9} paired-lattice example](https://github.com/eliottcassidy2000/each-problem/commit/8c3897384c9c20e249a7f6ddae530d8096d17f87). It separates a Frobenius character from an integral polarization. It is not a general classification of integral Frobenius modules or a global companion construction.

Take two vertex orbits of lengths a≤b, a≥3, put g=gcd(a,b), u=a/g, v=b/g, and join i mod a to j mod b whenever i=j mod g. Add the a-edge orbit {i,i+k} on the a side. Assume gcd(k,g)=1 and 2k≠0 mod a, k≠0 mod a. The graph is connected, since the base joins all vertices with the same residue and k connects the residues. Frobenius shifts both labels by one. All these k give the same component permutation modules and the same edge permutation modules (orbit sizes lcm(a,b) and a, no inversions), hence the same rational Frobenius character on H₁ and the same point counts for the associated geometric rational fibers. When g>1 and {a,b} is a two-generator antichain, the construction is at the [minimum cycle cost](https://github.com/eliottcassidy2000/math/commit/45b919ed39e943d12b6435c76222c024dc1c8d28).

## Closed discriminant formula

Let s=gcd(a,k) and define D_j(v)=2(T_j((v+2)/2)−1), with T_j the Chebyshev polynomial. The determinant of the standard integral cycle pairing is

    det Γ_k = g·u^(b−1) · D_(a/s)(v)^s / D_g(v).

This is an integer; it equals the spanning-tree count by the [integral flow-lattice discriminant theorem](https://numdam.org/item/10.24033/bsmf.2303/). It depends only on s, and strictly decreases as s increases among admissible divisors. In particular equality of Frobenius characters does not arrest an arbitrarily large family of distinct discriminants: take g=3 and a=3u with u having many divisors prime to 3, and b=3v>a with gcd(u,v)=1.

## Fourier proof

Use the Fourier bases on Z/a and Z/b. The cross block couples only the modes constant on the fibers over Z/g. On each of the g matched residue frequencies, its off-diagonal coefficient in normalized coordinates has magnitude sqrt(uv). Put λ_l=2−2cos(2πkl/a), the eigenvalue of the additional seam Laplacian on the a-side mode l. Unpaired a-side modes have eigenvalues v+λ_l, unpaired b-side modes eigenvalue u. On residue frequency t the 2×2 block has diagonal v+λ_(ut),u and off-diagonal −sqrt(uv). Its determinant is u λ_(ut). At t=0 its eigenvalues are 0,u+v.

Multiply nonzero eigenvalues and divide by a+b=g(u+v) by the matrix-tree theorem. The nonzero residue eigenvalues λ_(ut) have product g², since multiplication by k permutes the nonzero residue frequencies. Therefore

    det Γ_k = g u^(b−1) · ∏_(l not divisible by u) (v+λ_l).

In the product over *all* l the cosines run through the (a/s)-cycle s times. The characteristic polynomial of the cycle Laplacian gives D_(a/s)(v)^s. The omitted residue frequencies give D_g(v), by gcd(k,g)=1. This proves the formula without numerical spectral approximations.

For strict monotonicity put v+2=2cosh θ, θ>0. Then D_L=e^(Lθ)(1−e^(−Lθ))², so D_(a/s)^s=e^(aθ)(1−e^(−aθ/s))^(2s). As s grows the base strictly decreases inside (0,1) and the exponent increases.

## Exact replay

Use C₀=2,C₁=v+2,C_(j+1)=(v+2)C_j−C_(j−1), so D_j=C_j−2. Integer Bareiss cofactors independently verified the formula on all 191 admissible a≤12, a≤b≤15, 0<2k<a, gcd(k,g)=1. As a receipt, (a,b,k)=(6,9,1) gives 86,016 and (6,9,2) gives 82,944. The product formula supplies the all-order proof.

**Retained data:** the Frobenius permutation character misses the integral pairing and the residue of the seam within a component. Here the extra quadratic read recovers the gcd type of the shift. This is a marked local comparison test, not descent from one field or one category to another.

## The same gcd is detectable without the polarization

[Kaczynski's mod-3 calculation for {6,9}](https://github.com/eliottcassidy2000/math/commit/a2c3c7c65edd5b9442956b8a4bd8aa9ae6dcc2d4) has a uniform version. For any prime p dividing v=b/g, the unpolarized lattice itself satisfies

    dim_Fp (H₁(G_k,Z)⊗F_p)^(F^a) = a−g+gcd(a,k).

Indeed F^a fixes every a-side vertex and every seam edge. On the b side it has g vertex orbits, and on the cross edges it has a orbits of size v, one for each a-side endpoint. An invariant cross-edge orbit sum has boundary +1 times its b-side orbit sum and −v times its a-side vertex. Modulo p the latter vanishes, and the cross-edge columns span all g b-side invariant vertex coordinates. The a invariant seam columns have boundary A_(i+k)−A_i and span rank a−gcd(a,k) on the disjoint a-side coordinates. Thus the kernel dimension is 2a−[g+a−gcd(a,k)]. Taking fixed chains is legitimate even if p divides the period: the fixed cycles are exactly the kernel of the boundary restricted to fixed chains, with no semisimplicity required. Reduction of the integral H₁ commutes with taking graph homology because H₀ is torsion free.

If a,b are a divisibility antichain then v>1, so such a prime p exists. Distinct seam gcd types therefore give distinct unpolarized integral Frobenius modules as well as distinct discriminants. This does not assert isomorphism for all shifts having the same gcd.

## Character by character at a prime not dividing the bank lengths

Extend [Euler's six-port fresh-prime calculation](https://github.com/eliottcassidy2000/each-problem/commit/f3260cd1d8d96d38b960c6a38edd2d2f9c52ba7c) to arbitrary lengths. Fix a coefficient prime p not dividing ab. Over the unramified ring of integers R containing the a-th and b-th roots of unity, the character decomposition is integral: the Fourier changes of basis use unit denominators a and b. For each a-side character l not divisible by u, the p-primary graph critical group has one cyclic factor on that character,

    R / (v+2−ζ_a^(kl)−ζ_a^(−kl)).

There are no other p-primary factors. For b-only characters the scalar u is a unit. On common residue characters other than zero the block determinant is u λ_(ut), a unit because the product of the nonzero λ_(ut) is g². On the trivial character the Laplacian block has rank one and a unit entry, so its cokernel contributes a free summand but no torsion. The identification with the discriminant group of the integral flow lattice is equivariant under graph automorphisms, by the orthogonal integral cut/flow description in [Bacher–de la Harpe–Nagnibeda](https://numdam.org/item/10.24033/bsmf.2303/).

For a prescribed off-residue character, write w=ζ_a^(kl) and r=ord(w). If r>1 then this factor can be made nontrivial by varying the integer v at a fresh prime p∤a precisely when p≡±1 mod r. Indeed its residue can vanish only if w+w^(−1) belongs to F_p, which is equivalent to the p-power on w carrying it to w or its inverse. If this holds, the unramified lift w+w^(−1) lies in Z_p and the congruence v≡w+w^(−1)−2 gives any exact valuation desired by choosing the next digit. The congruence forces v to be a p-adic unit for w≠1, so p remains absent from both read degrees. Powered characters with the same unordered pair {w,w^(−1)} are inseparable by this one scalar choice; all other powered characters are separated, since equal sums imply the same two roots of a quadratic. CRT gives independent choices at finitely many fresh primes while keeping gcd(u,v)=1 and making v large. This specifies an exact character-level programming rule without asserting a global companion or a lift through primes dividing the bank lengths.
