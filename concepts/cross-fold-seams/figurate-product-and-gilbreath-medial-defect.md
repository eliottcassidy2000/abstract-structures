# The four-zero tile and the exact obstruction to exchanging difference axes

Start with the [two figurate axes](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/03-artifacts/drafts/figurate-two-axes-macmini-S109.md), the [Vandermonde truncation](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/07-reflections/the-vandermonde-truncation-law-polygonal-vs-polyhedral-opus-S317.md), and the [perpendicular marked matrix seam](https://github.com/eliottcassidy2000/math/blob/49f8d28d1b500bbc4fe5dd2dac21e3884706ce79/05-knowledge/results/tournament-matrix-perpendicular-seam-multiplication.md).

## Put the four zeros in actual cell coordinates

For integer cell coordinates i,j use
`Q(i,j)=(i+j−1)(i−j)/2 = T_(i−1)−T_(j−1)`, where T_k=k(k+1)/2.
The 2×2 block with i,j in {0,1} gives the four listed factor pairs −1·0, 0·(−1/2), 0·(1/2), 1·0. The rows j=0,1 carry T_(i−1), while columns i=0,1 carry its negative (reverse the difference convention on that rail). All cells are integral, even when the half-step coordinate is not: i+j−1 and i−j have opposite parity. Away from the zeros the factor chart is multiplicative; cancellation by a factor on a zero rail is not a valid continuation. Keeping the ordered pair of factors avoids that loss, just as retaining the input and output marks matters at a matrix seam. This is an affine-grid identity, not an identification with a Riemann-surface invariant.

Let S be prefix summation on sequences indexed from 0 with zero boundary. The step seed e_m=1 for m>=1 and e_0=0 integrates to m, T_m, and the successive simplex columns. Adding one polygon side adds T_(m−1) rather than integrating: P_(s+1)(m)−P_s(m)=T_(m−1). One common lower-dimensional seed, two different operations. The parity of linear adjacent differences is instead acted on by 1+shift; reflection of the alternating signs is invisible over F₂ but not over the integers.

## Exact two-axis Gilbreath defect

For a square of four real heights, evaluate the absolute differences in one pairing of its sites, then take the absolute difference of the two results. There are three pairings. If the sorted heights are u<=v<=w<=x, the three answers are
`|(v−u)−(x−w)|,quad |(w−u)−(x−v)|,quad |(x−u)−(w−v)|`.
The first two both equal `|(v−u)−(x−w)|`; the third equals `(v−u)+(x−w)`. Thus horizontal-then-vertical and vertical-then-horizontal can disagree only when one picks the nesting pairing and the other does not, and then the discrepancy is exactly
`2 min(v−u,x−w)`.

Two consequences:
- If the square has at most two distinct heights, its two scans commute exactly. In fact the criterion for **all three** pairings to agree is precisely u=v or w=x. Three distinct values can therefore commute or fail depending on which order statistic is repeated; (0,1,1,2) is a smallest normalized failure.
- On a nonnegative outer product A(i,j)=f(i)g(j), iterated absolute differences along the two axes really do commute: each step differences only its own nonnegative factor, so the result is D^r f(i) · D^s g(j). The coordinate-level product chart is an exact solvable case, not justification for exchanging scans after arbitrary prime perturbations. The two tails of the sorted square give the exact missing integer cost; mod 2 hides it entirely.

## The prime-3 seed and a reusable automaton test

As pictured, the first raw difference row has marked boundary 1 and even tail 2,2,4,2,4,2,4. On the next row, divide the **tail** by two: its six displayed sites are 0,1,1,1,1,1. Extend only this finite observation to the formal half-line model 0 followed by ones. One more step gives the left impulse (1,0,0,...), fixed under the forward absolute-difference recurrence on that half-line. Thus the pictured staircase is an exact *bounded-alphabet seed calculation*; it says nothing about the actual unseen continuation of the prime gaps.

For a binary ambient tail, a single defect evolves exactly by XOR (Pascal, or Rule 90 after shearing spacetime). In a nonbinary tape a rank-one tensor model ceases to be valid at the seams quantified above. For a nonlinear binary automaton the corresponding test is the mixed Boolean difference: Rule 30 has local rule l XOR c XOR r XOR cr, so the derivative in c and r together is 1. A one-site linear response cannot determine what happens when those two causal cones meet. On the other hand, a curried finite transducer can retain the last k input cells and emit the exact k-step response on each new input; it needs no claims of independent cones. The [joint-cut integer replay](gilbreath-joint-cut-pareto-margin.md) is an example with k=3.

Checked the sorted-square formula on all 2,401 ordered squares with entries 0 through 6. The [Chase–Hunter–Tao paper](https://arxiv.org/html/2607.08712v1#S1.SS4) turns failure into long shallow traps under stated quantitative hypotheses. What is still needed on this route is a prime-specific mechanism forcing their exclusion, not a proof that an isolated impulse stays binary.
