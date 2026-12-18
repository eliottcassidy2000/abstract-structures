# The valuation simplex of two-digit Armstrong incidences

**Result.** Choose uniformly a marked incidence (n,b), where n≤X is a two-digit Armstrong number in base b. Write its digits a,c, and split a=uv with u=gcd(a,c), v=gcd(a,c−1). Put R=√X. Then the joint weak limit of

    (√n/R, log u/log R, log v/log R)

is the product of uniform measure on [0,1] and uniform area on U,V≥0, U+V≤1. The density on this prism is 2. Consequently the limiting density of log b/log X is 8(1−β) on 1/2≤β≤1. Prime values all have u=1, a face of limiting mass zero. This counts marked incidences, not distinct composite values, and estimates no prime correlation.

## Proof

The digit equation is n=ab+c=a²+c², or b=a+c(c−1)/a. Valid incidences have a≥1, c≥2 and a|c(c−1), and every such pair is valid: b>a and a(b−c)=a²−ac+c²−c≥3c²/4−c>0. At each prime power dividing a exactly one side receives that entire power; consequently (u,v)=1, a=uv and c≡0 mod u, c≡1 mod v. For fixed u,v this is one residue class modulo uv, including the case u or v equals 1.

For fixed t∈(0,1] and fixed region in the two log coordinates, the count of c with n≤t²R² is √(t²R²−(uv)²)/(uv)+O(1) for uv≤tR. Summed O(1) contributes O(R log R) by the ordinary divisor bound Σ_(a≤R)τ(a)≪R log R. Replacing the numerator by tR costs O_t(R log R) using tR−√((tR)²−a²)≤a²/(tR). Extending uv≤tR to uv≤R costs O_t(R log R), by the same divisor bound, because the products are in a fixed-ratio end strip. These absolute error bounds also hold on every restricted region.

On any log rectangle contained strictly within the interior of the triangle, the coprime harmonic sum, divided by log²R, tends to its planar area divided by ζ(2). For a rectangle [α,β]×[γ,δ] this follows by inserting Σ_(d|u,v)μ(d); for fixed d the harmonic sums over u/d and v/d are (β−α)log R+O_d(1) and (δ−γ)log R+O_d(1), and the normalized sum is dominated by a summable constant times 1/d². Approximate the triangle and its intersections by inner and outer rectangular meshes; rectangles meeting its boundary cost O(mesh) after normalization, even without the coprimality constraint. Thus the full count is R log²R/(2ζ(2)) + o(R log²R), and the count with radius at most t and with (U,V) in a continuity region B is t|B| R log²R/ζ(2) + o(R log²R). Normalizing proves the product law, including at t=0 by continuity. This refines rather than reproves the remainder in the [value-ordered total](https://github.com/eliottcassidy2000/math/blob/d2326984fdc560650108b8493db43d8254f682a2/research/narcissistic-value-ordered-two-digit-sieve.md).

Since b=(n/a)(1−c/n) and 1/2≤1−c/n≤1, on every radius range bounded away from zero, β=1−(U+V)/2+O(1/log R). The omitted region has arbitrarily small limiting mass. The triangle gives U+V density 2s on [0,1], hence density 8(1−β). Conditional on β in the limiting law, U is uniform on [0,2(1−β)]. In particular for 0≤ε≤1/2 the limiting share with gcd(a,c)≤X^ε is 4ε(1−ε).

## Quantitative boundary layer and scope

For each **fixed** g≥1, the same residue-class count restricted to u=g gives

    # { (n,b) : n≤X, gcd(a,c)=g } = [φ(g)/g²] R log R + O_g(R).

Indeed the rounding and radial replacement are O_g(R), and the harmonic sum on v coprime to g up to R/g is (φ(g)/g)log R+O_g(1), by finite inclusion–exclusion on divisors of g. If g>1 then g²|n. Every prime incidence lies in g=1, but even on that face one must still sieve and estimate shifted primality; its abundance gives no lower bound for prime or twin incidences. The [two-conic upper sieve](https://github.com/eliottcassidy2000/math/blob/b84890a80f584f96214e5078ef47d4f271e82d89/research/armstrong-twin-sector-two-dimensional-conic-sieve.md) treats that sparse prime sector separately.

## Three structural transfers

- [March simplex–cuboid cyclotomic calculation](https://github.com/eliottcassidy2000/math/blob/f40e3d0f462ba41586ec58c9e570ead671cd8390/05-knowledge/results/simplex_cuboid_cyclotomic.md): its adjacent-square gap is an exact degree-one reduction; here the nonlinear radial constraint changes the count only in the next-order scale. Unlike band counts, the simplex here is a weak limit in logarithmic coordinates, not a conjectural finite packing.
- [June aliquot fixed-point carrier](https://github.com/eliottcassidy2000/math/blob/c310115144b41fb18824eafb1bf69e9925a516e2/07-reflections/perfect-aliquot-fixed-point-carrier-s645.md): keep prime-power factors before projecting to the scalar. Here that instruction is literal: each entire prime-power factor chooses the c or c−1 side; the c side certifies a square divisor of n.
- [October nonnormal attachment-kernel example](https://github.com/eliottcassidy2000/math/blob/06a4582ac7320fb412468e9f7355defb4fa32660/05-knowledge/results/attachment_lattices_square_sum_20261023/lattice/NON_NORMAL_KERNEL.md): the scalar lift count forgets named owners. Likewise 2^ω(a) forgets which side owns which prime power. The two ownership coordinates recover the limiting geometry; the lifting analogy is not a group action on radices.
