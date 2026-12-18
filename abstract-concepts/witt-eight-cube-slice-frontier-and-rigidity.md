# A sharp eight-block slice bound, and what equality forces

The [unequal-block lift](https://github.com/eliottcassidy2000/math/blob/faa8c7f3d437b8c98b04563988ad8b6002431bc9/research/riemann-split-witt-asymmetric-syndrome-block-lifts.md) prices full fibers. Here is a different bound for arbitrary partial fibers over fixed eight-coordinate slices: it uses no linear-syndrome assumption and does not demand a fixed base packing.

A legal packing has no pair at Hamming distance two. Hence its distance-one edges form a matching, and a center is markable precisely when isolated. Freeze all coordinates outside any given block of eight. Let q be the number of allowed outside keys (empty slices are allowed), S the total number of centers, and H the number of globally isolated centers. Then

    H ≤ min(S, 40q − S, (608q − 19S)/11).

For global equality on the last line, every slice must be either (21 centers,19 local marks) or (32 centers,0 local marks), with no cross-slice contacts. On the middle line, every slice must be (20,20) or (21,19), again with no cross-slice contacts. Moreover on the last line an additive scaled slack D = 608q−19S−11H bounds the number of slices not at either extremal profile by ⌊D/8⌋. Each cross-slice contact itself spends 22 units of D.

## Proof and sharpness

Write s_i for the size and h_i for the isolated count inside slice i alone. The full eight-cube census ([low/middle](https://github.com/eliottcassidy2000/math/blob/d50c30b188c5c04c12248022fdb305deccbb2bd4/research/split-witt-eight-cube-coupled-mark-frontier.md), [high](https://github.com/eliottcassidy2000/math/blob/27034ee395303d7d3ea35781eb4c991c6c31f061/research/split-witt-eight-cube-complete-frontier-and-one-sided-extension.md)) gives these maxima:

    s       0–20  21 22 23 24 25 26 27 28 29 30 31 32
    max h     s   19 16 13 12  9  8  5  4  3  2  1  0

The upper convex hull consists of (0,0), (20,20), (21,19), (32,0). Direct substitution gives equality on 40−s only at (20,20),(21,19); on (608−19s)/11 only at (21,19),(32,0). The minimum positive last-line slack over the 33 top values is 8; at a suboptimal profile with the same size the slack rises by at least 11. If e edges go across slices, they each remove two locally isolated marks because the contact graph is a matching, so H=Σh_i−2e. This gives all claims, including the exact slack identity

    D = Σ_i (608−19s_i−11h_i) + 22e.

If outside keys are at pairwise distance at least three, slices are fully independent. Put any eight-cube witness in any chosen slice. Every point on the two upper segments with integer endpoint multiplicities is achieved, and all finite integer optima for those keys are the max-plus q-fold convolution of the displayed table. The table needs only 33 entries and convolution costs O(q²) arithmetic operations. For instance in 11 dimensions put a 21-center witness over 000 and a saturated 32-center witness over 111. At exactly 53 centers this template gives 19 marks, optimal for any packing supported on at most two outside keys, and any equality case must use the same two sizes.

The finite check evaluates all 33 entries against both affine inequalities and verifies the three exact slack claims (middle equality sizes 20,21; last equality sizes 21,32; least positive top-row slack 8). The local table is a cited input, not a new independent census. If one instead declares fewer than all isolated centers as marked, the inequalities still hold, but their slack additionally charges 11 for each undeclared globally isolated center.

Archive links: [factorial Newton slopes](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/04-computation/factorial_prime_resonance_newton_slopes_thm3131.py) motivate using only exposed profiles; [ternary brackets with preserved integer scores](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/research/cyclic-thirteen-fixed-integer-sign-and-ternary-score-lift.md) distinguish local receipts from the total they certify; [the Mondrian exact-one seam](https://github.com/eliottcassidy2000/math/blob/4f028b779b9f59ce099cb76012559c3c2b099145/research/mondrian-equal-area-loaded-exact-one-stepped-gadget.md) is another setting where independent local feasibility must be distinguished from successful interface gluing. This does not establish an unrestricted higher-dimensional packing optimum.
