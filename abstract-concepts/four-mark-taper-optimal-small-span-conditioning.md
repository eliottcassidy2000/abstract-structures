# Best four-mark taper design in the small-span limit

[Euler's stable-square construction](https://github.com/eliottcassidy2000/abstract-structures/blob/e62b7bdb466a4ca5b66ffcc406f007fa38a53b77/abstract-concepts/hardy-littlewood-four-mark-square-stable-taper.md) prevents near-resonance after two erasures. But the best conditioning also depends on the length of the surviving detecting cycle. Measure the endpoint-equation residuals in ℓ∞ and the recovered four marked values in ℓ∞, before the one-sided averaging that inverts the window reads. For four ordered marks of total span B→0, the sharp minimal worst-case inverse norm after two erased edges is
`(9/2+o(1))/B`.
It is achieved by equally spaced marks and right comparisons 02,03,12 (all others left). Its color reversal and reflected designs are equivalent. The original stable-square design 01,03,12 has best leading constant 11/2, with shorter middle gap (ratio 4:3:4), not equal spacing.

## Which cycles set the norm

Deleting two edges from K4 leaves a connected unicyclic graph: either one triangle with a pendant edge or one four-cycle. Any triangle can be left as the sole cycle, so a feasible coloring cannot have a monochromatic triangle. For a surviving cycle of length k and nonzero signed log gain g, the linear inverse has ℓ∞ norm
`(1+O(B)) k/|g| + O(1)`.
To see this, follow the cycle in the direction of gain ≤1. Solving the one closing equation divides by 1−exp(−|g|); every one of the k residuals appears once with a coefficient in magnitude between exp(−O(B)) and exp(O(B)). For a cycle vertex the sum of these absolute values is exactly its inverse-row norm. For a pendant vertex the additional edge costs O(1) and rescales the cycle by 1+O(B). Since |g|≤4B, this is uniform even for near-cancellation. Thus the worst inverse is set by the smallest gain *per cycle edge*, rather than just the smallest gain.

## Exhaustive three-case geometry

Let a,b,c be consecutive spacings, a+b+c=B. Reverse all colors to ensure 23 is left. The feasible candidates (before testing for accidentally balanced squares) have exactly the six right masks below, encoding edges 01,02,03,12,13,23 as bits from low to high. Group them by the minima T and S of **half** the absolute log gain among the four triangles and three squares respectively.

| Masks | T | S | Best leading inverse constant times B |
|---|---|---|---:|
|13,19| b | min(a,c) | 11/2 |
|14,28| min(a,b,c) | min(a+b,a+c,b+c) | 9/2 |
|22,26| min(a,c) | min(b,abs(a−c)) | 7 |

For a direct replay, generate the three squares 0123,0132,0213 and triangles 012,013,023,123. On each traversal i→j add (x_j−x_i) times +1 for a right edge or −1 for a left edge; the reverse traversal changes the sign. The 32 masks with bit 23 absent yield the six rows after rejecting any symbolically zero triangle. The displayed formulas then follow by addition of the three gaps. Zero in S in the last row makes that particular spacing infeasible.

The quantity to maximize is min(2T/3,S/2). For the first row a,c must each be at least 2r and b at least 3r/2 to attain r, hence B≥11r/2 with equality. For the second all three gaps must be at least 3r/2, so B≥9r/2; equal gaps satisfy its square constraint too. For the third we need a,c≥3r/2, b≥2r and |a−c|≥2r. Hence B≥7r, and one choice at equality is (a,b,c)=(3r/2,2r,7r/2).

This is exact geometry for residual amplification, not a claim that these constants are optimal for the full nonlinear monotone-window problem. With one arbitrary fault, two candidate explanations can disagree on at most two bad positions; this same erasure bound controls their residual differences on the surviving edges. The underlying twin-prime cancellation remains open.

Archive comparisons: [relative offset recovery height](https://github.com/eliottcassidy2000/math/blob/33c8b243c1fa3a00d41f3c7ac7e73ad4c6c2021a/research/relative-perimeter-offset-sharp-integral-recovery-height.md) distinguishes solvability from amplification; [odd rectangle traversal](https://github.com/eliottcassidy2000/math/blob/198c6bc5c94560de475a39de59696b5890dc392f/research/odd-bipartite-traversal-parity-repair-without-longer-routes.md) shows why route length must be charged; [Petersen circuit budgets](https://github.com/eliottcassidy2000/abstract-structures/blob/48b751a278f372960079d61bcc5a1da6c8cf07bd/abstract-concepts/petersen-closed-circuit-sharp-all-distances.md) keep circuit shape in the optimization rather than just the number of probes.
