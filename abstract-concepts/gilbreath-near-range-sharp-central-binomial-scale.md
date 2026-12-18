# Near-range stability has the sharp central-binomial order

In the [marked high-path proof](https://github.com/eliottcassidy2000/abstract-structures/blob/82b4f533ba029b1f9cde31d3b9dae29e40081b08/abstract-concepts/gilbreath-near-range-stability-exponential-sharp-base.md), the maximum distance of an original entry from the two extrema is at most 2^(d−1) times the apex deficit. This can be strengthened to
```
distance ≤ δ sum_(n=0)^(d−1) binom(n,floor(n/2)).
```
Together with the existing staircase example, the best constant is Theta(2^d/sqrt(d)), with upper/lower asymptotic ratio at most two. If the high path stays on the boundary, the exact universal constant for that subclass is binom(d−1,floor((d−1)/2)) (at depths at least three).

Normalize the inputs to [0,R], write E(x)=min(x,R−x), and mark a path downward from the apex by always choosing the larger parent. Let a_s be its index in row s, h_s=R−(marked value), and l_s be the other parent's value at that transition. Then h_(s+1)=h_s+l_s and h_0+sum_s l_s=δ exactly. Along any row E(u)≤E(v)+E(|u−v|), as in the linked proof.

Track the entries strictly right of the mark, in order starting at index j=1 relative to the mark. From child row s+1 back to parent row s there are two operations on their E-values:
- If a_s=a_(s+1), the right flank gains a slot. Its estimates are l_s plus the strict prefix of the child flank: (Vx)_j=sum_(i<j)x_i. This starts at the low companion.
- If a_s=a_(s+1)+1, the right flank keeps its length. Its estimates are h_s plus the inclusive prefix: (Ux)_j=sum_(i≤j)x_i. This starts at the high parent. 
The inequality in either case follows by telescoping the row edge inequality. All operators and injections are nonnegative. The apex flank is empty. Let N be the number of V steps, the initial right-flank length, and M=d−N the number of U steps.

A constant unit injection at step s reaches right slot j≤N through the s earlier prefix operators. If v of those are strict, the coefficient is binom(s+j−1−v,s), or zero if j−1<v. To see this, count the s successive nonnegative index decrements, subtracting one at each strict operator, and allow an unused terminal remainder. Intermediate flank bounds are automatic: at a strict step the available length falls by one along with the index, and at an inclusive step the length is unchanged.

Let u=s−v. The upper binomial index is at most N+u−1. For V injections this is at most d−1, so their combined contribution is at most δ times the central binomial coefficient of d−1 by the sum of the l_s budget. For U injections the successive values of u are 0,...,M−1. Since each h_s≤δ, their combined contribution is at most δ times the sum of central binomial coefficients with indices N−1 through d−2. If N=0 the right flank is empty. Reflect to handle the left flank, and note E of the marked original entry is at most δ. This establishes the bound. The sum divided by its final term tends to two, by the asymptotic successive-term ratio one half, or Stirling plus a geometric tail bound.

On a boundary path choose the side with a nonempty flank. All its steps are V, and the first part of the argument already gives the exact upper coefficient. The Pascal staircase in the linked proof uses a boundary mark and attains that coefficient.

The archive's [circular Pascal staircase compression](https://github.com/eliottcassidy2000/abstract-structures/blob/23ed525ef131f57b51018e8f6d6cf8ef31462b88/abstract-concepts/circular-pascal-staircase-boundary-smith-compression.md) motivates counting paths by boundary cut; [moving wedge marks](https://github.com/eliottcassidy2000/abstract-structures/blob/23ed525ef131f57b51018e8f6d6cf8ef31462b88/abstract-concepts/moving-diagonal-mark-first-hit-and-late-join.md) retain a named reference across changing rows; [reflected Ferrers gap diagrams](https://github.com/eliottcassidy2000/abstract-structures/blob/23ed525ef131f57b51018e8f6d6cf8ef31462b88/abstract-concepts/ferrers-diagrams-reflected-semigroup-gaps.md) are a separate instance of counting paths by integer remainders. This only tightens a conditional tolerance for clustered prime-gap sieves. It does not show a first failure of the leading wall is near-range.
