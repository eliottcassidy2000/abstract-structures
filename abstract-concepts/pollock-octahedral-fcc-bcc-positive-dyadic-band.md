# Solid parity marks and an exact positive seven-octahedral band

[Brady's seven-octahedral theorem](https://doi.org/10.1112/jlms/jdv061) shows that every integer above exp(10^7) is a sum of seven positive octahedral numbers, with unequal centers and a different ternary form. Here the [cubic FCC/BCC parity dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/5156c303715fd452b5a43dae569e0e06bc1cd296/abstract-concepts/cubic-parity-fcc-bcc-metagraph-leaf-symmetry.md) gives an exact positive-integer chart at each dyadic scale, including which parts it cannot cover. This does not close the conjecture.

Let O(v)=(2v^3+v)/3 and let m be a positive power of two. Consider the seven-summand stencil with three pairs centered at m and one positive singleton u. The reflection identity gives

    N = 6 O(m) + O(u) + 4 m K,     K=x^2+y^2+z^2,

with indices m +/- x, m +/- y, m +/- z, u. Set W=4m(m-1)^2+1 and restrict 1 <= N-6O(m) <= W. In this band the stencil has positive indices exactly under the following test:

1. Take the unique u in [1,4m] with O(u)=N-6O(m) mod 4m.
2. Require O(u)<=N-6O(m). Compute K from the identity.
3. Require that K is not 4^j(8v+7) for nonnegative integers j,v.

Indeed 3(O(u)-O(w))=(u-w)(2(u²+uw+w²)+1), with odd second factor, so O permutes residues modulo 4m. Any admissible singleton has O(u)<=W<O(4m), so the singleton cannot be replaced by a different lift of its residue. The bound on W forces 0<=K<=(m-1)^2; consequently each coordinate of every three-square representation has magnitude at most m-1. Legendre's theorem is therefore enough to give all seven indices strictly positive, without assuming an equidistribution of the ternary representations. Conversely the three-square condition is necessary for this specific stencil.

## The FCC/BCC cut tells us exactly what it forgets

Let the offset parities be x,y,z mod 2. Since three squares mod 4 record their number of odd coordinates, the two solid charts read:

    K mod 4    offset sheets           membership      further test
       0       000                     FCC and BCC     divide K by 4 and repeat
       1       100,010,001             neither         always represented
       2       110,101,011             FCC only        always represented
       3       111                     BCC only        require K=3 mod 8

Thus 3 and 7 occupy the same BCC-only sheet, yet have opposite representability. At K=0 take all offsets zero. This gives the precise recursive scale test rather than expecting membership in a solid to establish representability. For m even and N odd in the K=3 mod 8 class, all seven indices in this chart are odd: six paired indices by the stencil and u by parity.

## Exact width and asymptotic count

Distinct eligible u are in distinct residue classes mod 4m of the target, so there is no overcount. Let A=6^(1/3). The largest eligible singleton is A m+O(1). For each such u the allowed interval 0<=K<=(W-O(u))/(4m) contains a fraction 5/6 of representable integers up to an additive O(log m), by summing the disjoint forbidden progressions of densities 1/(8*4^j). Summing over u, or integrating 1-v³/6 on [0,A], gives exactly

    number certified = (5/8) A m³ + O(m²),
    fraction of the band = 5 A/32 + O(1/m) = 0.283925... + O(1/m).

For example at m=32 the band has 123009 targets, of which this exact chart certifies 33930. Among those with valid singleton size, 6642 more fail the dyadic three-square test; the rest of the band fails even the singleton size bound. Counts are for targets certified by the chart, not exclusions from all seven-term sums.

The missing proof step is finding positive unequal-center charts whose real windows and local corrections jointly cover all remaining targets, or closing them by another route. The solid labels alone cannot bridge the 3 mod 8 / 7 mod 8 distinction, and this one-center family demonstrably leaves most of even its own band uncovered.
