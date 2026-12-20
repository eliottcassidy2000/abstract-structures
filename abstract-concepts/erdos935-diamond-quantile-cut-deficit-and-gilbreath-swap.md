# Quantile cuts detect when fine phase is forced; a Gilbreath row does not

Sources: [diamond rigidity](https://github.com/eliottcassidy2000/math/blob/6a55efaaf47ffdf4dee46c5afedaee5d6db20a7f/research/erdos935-diamond-high-resolution-interval-rigidity.md), [nested metric address and phase example](https://github.com/eliottcassidy2000/math/blob/a61a9947eb0c5daed3033d0d88eeb8b30881cf8b/research/euler-erdos935-diamond-nested-dyadic-register.md). This is an exact refinement for the **flat squared-loss model** used in the leading-order comparison, not an error estimate for the original entropy functional or the pointwise Erdős conjecture.

Let g_i be a soft partition of [0,1] with sum one, masses l_i and centroids c_i. Order the labels by c_i, assigning freely chosen centers in [0,1] to zero-mass labels. Put b_i=sum_{j<=i} l_j, J_i=[b_{i-1},b_i], q_i=midpoint(J_i), F_i=sum_{j<=i}g_j. Define the excess E=sum_i integral g_i(y)(y-c_i)^2 dy - 1/(12 M^2). Then
```
E = sum_i (l_i-1/M)^2(l_i+2/M)/12
  + sum_i l_i(c_i-q_i)^2
  + 2 sum_{i<M}(c_{i+1}-c_i)
        integral |y-b_i| |F_i(y)-1[y<b_i]| dy .
```
For the last term subtract the cost of assigning each J_i to c_i. The cost difference across a prefix boundary is the difference of two adjacent squared costs, an affine function of y with slope 2(c_{i+1}-c_i). The constant drops out because both prefixes have mass b_i, and (y-b_i)(F_i-1[y<b_i]) is nonnegative. The interval cost about c_i is l_i^3/12+l_i(c_i-q_i)^2. Summing the tangent-line expansions of the cubes gives the first term exactly.

**Fine-phase threshold.** If E=o(M^-4), after ordering, the total labelwise L1 difference from the *unshifted* equal grid goes to zero. Indeed sum_i (l_i-1/M)^2 <= 6 M E, so every b_i differs from i/M by at most sqrt(6) M sqrt(E), and all l_i=(1+o(1))/M. From the second term max_i |c_i-q_i| <= sqrt(2 M E), so all adjacent centers are separated by at least 1/(2M) eventually. Let eta_i be the misplaced prefix mass to the right of b_i, equal to the missing mass to its left. By packing both sides next to the cut, the integral on that cut is at least eta_i^2. Thus sum eta_i <= M sqrt(E), and sum_i ||g_i-1_{J_i}||_1 <= 4 sum eta_i by subtracting neighboring prefixes. The interval grid costs at most 2 sum_{i<M}|b_i-i/M| more, giving O(M^2 sqrt(E)) in total. The exact result assumes full coverage, including any default label.

**Sharp scale, even without phase jumps.** Fix 0<a<1/4 and use hard cuts b_i=(i+a sin(pi i/M))/M. The first term is the only cost, and M^4 E tends to a^2 pi^2/8 by Riemann sums of squared increments. Yet total labelwise L1 tends to 4a/pi. Each interval intersects its own grid cell by more than (1-a)/M, and any other by at most a/M, so no relabeling improves the distance. Mere O(M^-4) excess therefore does not force fine phase. This also explains why a uniform macroscopic grid need not settle a cell-scale address.

## Gilbreath: the named interior selector is lost at the next row

For a four-gap strip (m,u,v,m), interchanging the interior gaps u and v preserves the next absolute-difference row if and only if u=v or u+v=2m. This follows by comparing the first absolute differences; the middle difference is unchanged under interchange, and the last repeats the first criterion. For the nontrivial case the four shared prime-anchor offsets are 0,m,3m,4m; the extra middle candidate is at 2m plus or minus d, where d=(u-v)/2. Keeping just those anchors and any later difference rows forgets which middle candidate was chosen. The comparison sign at the left outer gap restores it. This agrees with the atlas distinction between [address and survival](gilbreath-staircase-address-survival.md) and differs from the [deletion-mask query](gilbreath-four-point-optimal-deletion-queries.md), which holds on a fixed input pool.

At m=4 and d=2 all four occupancy states occur on actual prime windows with exactly the four anchor primes and the indicated optional sites. The table lists all primes in [x,x+16]:
```
x     optional sites   primes
487   neither          487,491,499,503
67    x+6 only         67,71,73,79,83
1597  x+10 only        1597,1601,1607,1609,1613
7     both             7,11,13,17,19,23
```
These lists can be certified by trial division of every odd integer in the windows by primes up to its square root (at most 37). The two single-occupancy strips have gaps (4,2,6,4) and (4,6,2,4); both fold immediately to (2,4,2). In the both-occupied strip, the true gap tape is (4,2,4,2,4), not either single-occupancy tape. This is an exact failure of a proposed prime adjacency readout, not a failure of Gilbreath's conjecture. The leading wall from the prime 2 is still unaddressed.

## Historical connections (analogies, not transfers)

- [Parking functions and labeled trees, March session](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/04-computation/ramsey_matroid_23.py): ordered parking feasibility depends on prefix occupancy, not on a total count. Here prefix mass balance is the exact reason the constant part of each exchange cost cancels.
- [Apollonian F1 preregistration, November](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/05-knowledge/results/chanpak_waves_20261113/scripts/wave23_prereg.md): its locally matched square-class test keeps a hidden class after controlling the easy invariants. The exact analogue here is to match four anchors before asking which interior slot is occupied; no empirical claim from the preregistration is needed.
- [Closed knight-tour probe audit, December](https://github.com/eliottcassidy2000/math/blob/e34beea229c45dcbdbb549cefda8e460b3b09c12/05-knowledge/results/nim39_fraction_dynamics_20261210/KNIGHT.md): independent flips of unanchored intervals can be invisible to XOR reads; the single optional-site selector here is a concrete ambiguity for one absolute-difference read, broken by one named comparison sign.
