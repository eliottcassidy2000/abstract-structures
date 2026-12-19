# Every late Rule 90 fixed-column shell is a Stern padding catalog

Start Rule 90 from one public cell at the origin. For a fixed positive distance x, and each integer n with 2^(n−1)≥x, its 1s in the time shell [2^(n−1),2^n) are exactly at times 2^n−d, where

    d = x−2i,   i≥0,   d≥1,   i & (d−1) = 0.

Consequently every sufficiently late shell contains exactly s(x) ones, where s is Stern's diatomic sequence. The entire joint pattern on columns 1 through M repeats in the coordinate d measured back from the right endpoint of every shell with 2^(n−1)≥M. It is supported on only the last M ticks of each shell. In particular a noncentral fixed column is not eventually periodic, despite having time density zero. Its count through time T is s(x)log₂ T+O_x(1). Column zero has just the initial 1.

## Exact identity

The public singleton array is Pascal modulo two, with the usual parity and light cone. A 1 at time t and positive distance x is equivalent to t=2s+x with s≥0 and s & (s+x)=0, by the binary no-carry criterion for the coefficient. This elementary Pascal view is used in the [existing Rule 90 strip work](https://github.com/eliottcassidy2000/abstract-structures/blob/52c25f9d7e7cc3953490da1ef99fb62d59ab3b29/abstract-concepts/rule90-two-sided-clipped-core-ruler-classification.md).

In the indicated shell, the highest bit of t must lie in s+x since the summands s and s+x are disjoint and s+x is larger. So write s+x=2^(n−1)+i and s=2^(n−1)−j. Then j=x−i≥1 and t=2^n+i−j. The lower bits of s are the (n−1)-bit complement of j−1; thus the no-carry condition says i is a submask of j−1. With d=j−i, this is equivalent to i & (d−1)=0, since j−1=i+(d−1). Conversely these bounds keep both low pieces in range when x≤2^(n−1), and reconstruct an admissible coefficient. The shell claim follows.

The lit offsets therefore correspond bijectively to hyperbinary representations of x−1: use digit 2 where i has a 1 and digit 1 where d−1 has a 1. These bit supports are disjoint and x−1=2i+(d−1). The [classical Stern–hyperbinary identity](https://cs.uwaterloo.ca/journals/JIS/VOL21/Dilcher/dilcher7.pdf) counts these representations by s(x). This is the same digit restriction as the [Stern padding quotient of the marked tower](https://github.com/eliottcassidy2000/math/blob/867795ac771af018383ae3ea8b098fcb2fa22cfe/research/heraclitus-marked-tower-stern-padding-quotient.md), not merely the same count. For example x=3 has offsets 1 and 3, x=5 has offsets 1,3,5, and x=8 has only offset 8. Every column x>0 includes d=x, hence has infinitely many ones; the zero gaps between shells grow without bound.

This distinguishes eventual periodicity from vanishing density in an affine control. It is not a claim about Rule 30 or the actual prime gaps in Gilbreath's conjecture. A direct parity replay checked 326,996 time/column cells in shells through 2^12, with columns through distance 80 where admitted by the shell bound.

## Every finite seed: a classification of eventually periodic columns

An arbitrary finite binary support A evolves by XOR of translated singleton diagrams. For a site y, form the odd-distance set

    D_y = {x≥1 : exactly one of y−x and y+x belongs to A}.

At time t>0 an initial cell at y itself makes no contribution to the same column; equal positive distances cancel in pairs. For each x in D_y write E(x) for the lit-offset set above. In every shell with 2^(n−1)≥max D_y, the new lit-offset set is exactly the symmetric difference of the E(x) over x∈D_y.

If D_y is nonempty, r=max D_y is the largest lit offset, with no possible cancellation: r∈E(r), while E(x)⊂[1,x] for all x<r. Thus every sufficiently late shell's first 1 is exactly at 2^n−r, and the column has infinitely many ones separated by arbitrarily long zero gaps. If D_y is empty, every positive-time entry at y is zero. Equivalently, the column is eventually periodic iff the original support is invariant under reflection about y; in that case the eventual period is one. A nonempty finite support has at most one such lattice site, because two distinct reflection symmetries would give a nontrivial translation symmetry. A half-integer reflection center does not give an exceptional lattice column.

This is a deterministic statement for finite initial data in the additive Rule 90 model; it separates true vanishing from the sparse behavior at every other column. For example, the seed at 0 and 2 is dark forever after time zero at site 1, but at site 0 its first hit in each large shell is exactly two ticks before the next power of two.
