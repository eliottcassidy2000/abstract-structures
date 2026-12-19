# Moving a Pollock anchor forces every normalized FCC denominator to grow

The [fixed-ratio pinned chart](https://github.com/eliottcassidy2000/math/blob/5a4e5eb033d9122e40ebb0a8c8206771b3167f5b/research/pollock-fixed-ratio-fcc-cubes-density-zero-local.md) can have infinite Pell families. This is not true after either nonzero anchor repair below: a residual congruence at the center itself forces every coordinate ratio to have denominator linear in the root. This is about exact integer packets, not about rational rotations between two supplied square-norm offsets.

## Five tetrahedra, total index 5m, singleton m+d

Use [the exact shifted chart](https://github.com/eliottcassidy2000/abstract-structures/blob/d4e0bc3929efd3b70cbd562de11bc41bebd1f9ab/abstract-concepts/pollock-fcc-normalized-shell-unit-repair-and-octahedral.md) with d=±1, a=4m−d, and doubled Hadamard coordinates x,y,z. Their equation is a(x²+y²+z²)+2xyz=b, with 3b=16m³+80m−60md²−15d³. Replacing 4m by a+d gives

    12b = a³+3da²+(80−57d²)a+80d−119d³
        = a³+3da²+23a−39d.

Consequently a divides 24xyz+39d. In particular **each** of gcd(a,x), gcd(a,y), gcd(a,z) divides 39. The reduced denominator q of X/A=2x/a (and likewise Y/A, Z/A) satisfies a | 39q and q≥a/39 because a is odd. Thus a fixed finite bank of ratios q≤Q cannot give this unit-shift representation beyond m>(39Q+1)/4. The absence holds even without positivity or distinctness.

For Shannon's choice d≡m mod 3, this is more informative as a/3 | 8xyz+13d. If 9|a, each of x,y,z is prime to 3; if 13²|a, precisely one coordinate has a factor 13, and at exactly the first power. In all 15 positive packets from the earlier scan, 43 of the 45 doubled coordinates have gcd 1 with a, the other two have gcd 13. No assertion is made about their limiting frequencies.

## Seven octahedra, reserve m−s,m+2,m+s

[Shannon's octahedral repair](https://github.com/eliottcassidy2000/math/blob/04645da93797ef9c008937e9b16bf793fd563277/research/shannon-pollock-octahedral-minimal-index-sum-repair.md) uses the displacement +2 when 4∤m; the symmetric radius s may vary. Let X,Y,Z be the ordinary integral FCC coordinates of the quartet averaging m, and G=m(X²+Y²+Z²)+XYZ. For target 5m³, its equation is

    6G = m(m²−7−12s²)−3[O(m+2)−O(m)]
       = m(m²−7−12s²)−(12m²+24m+18).

Thus m | 6XYZ+18; each gcd(m,X), gcd(m,Y), gcd(m,Z) divides 18. Every reduced normalized denominator q satisfies m | 18q, irrespective of how the symmetric radius is chosen. In particular the same barrier applies if the radius is chosen from [the outer three radii to improve the height bound](https://github.com/eliottcassidy2000/math/blob/eb4a29d538d91a8e4a17be67fb622acd5d608303/research/pollock-octahedral-moving-anchor-sharp-height-fence.md). In either construction, the congruence vanishes in the corresponding pinned case d=0. So bounded denominators are a viable tool for some pinned Pell families but cannot establish an infinite family for a fixed nonzero repair. A possible next route is an affine offset with nonzero intercept, not a multiplicative fixed ratio.
