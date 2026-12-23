# Reflected tetrahedral palettes: exact rainbow veto and residue count

For a finite set of r positive centers m≤H set C_m=4T(m)=2(m³−m)/3. The unrestricted offset sheet at center m is the set of C_m+m(a²+b²) residues. Consider modulus Q=∏_p p² over s distinct primes p≡3 mod4 with p>3H. The graph on the r centers has an edge of color p when p divides m²+mn+n²−1 for distinct m,n. Put ν equal to the largest matching with distinct colors.

The maximum number of centers a single target residue can veto is exactly min(r,s+ν). Consequently the sheets cover every residue iff s+ν<r. There is also a complete counting formula below.

Indeed, m is a unit. A target fails center m modulo p² iff it agrees with C_m modulo p but not modulo p². This follows by simple lifting of unit sums of squares, and anisotropy of the norm mod p when a²+b²≡0. By factoring C_m−C_n and p>3H, two different centers have equal first digits precisely on an edge of color p. Three cannot collide: the three distinct roots of the cubic would sum to zero mod p but their sum is strictly between 0 and p. The two center constants on any edge are distinct mod p², because m−n is a unit and 0<m²+mn+n²−1<3H²<p². Thus any edge can be jointly vetoed; any nominated singleton can also be vetoed, regardless of whether another vertex is included.

For an upper bound, assign each actually vetoed center to a single prime that vetoes it. The primes assigned two vertices give a rainbow matching; every other used prime accounts for at most one vertex. For the lower bound, use the primes of a largest rainbow matching to veto its endpoints, and use each remaining prime on one fresh singleton until finished. Choose the local targets together by CRT.

**Exact number of covered residues.** For S a set of centers, let e_p(S) count color-p edges inside S. The number of local target residues allowed by every sheet in S is

    p² − |S|(p−1) + e_p(S)(p−2).

Each veto has size p−1, two vetoes intersect only on a color-p edge, where the intersection has size p−2, and triple intersections are empty. Therefore the number of residues covered by at least one center simultaneously at all primes is

    Σ_(∅≠S) (−1)^(|S|+1) ∏_p [p² − |S|(p−1) + e_p(S)(p−2)].

**Small overlap witness.** The palette {1,3,6,12} at primes 47 and 251 has color edges {3,12} and {6,12}. Their quadratic differences are respectively 188 and 251. Both colors have two-veto capacity, but the two edges meet, so ν=1. Thus at most three centers are ever vetoed, and these four centers jointly cover all of Z/(47²·251²). This disproves counting separate two-veto capacities without their named endpoints. The claim here is about unrestricted offset residues of a fixed palette, not positive equalities at those small centers.
