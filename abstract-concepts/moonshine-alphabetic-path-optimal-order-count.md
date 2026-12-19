# How many weight orders attain the best alphabetic path loss?

The [alphabetic path dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/4c09928a89e948e0b7a5bebd47be2b6a54537d62/research/moonshine-pinned-path-alphabetic-search-tree.md) assigns ordered positive edge weights to increasing radix cuts. It gives the best placement for one prescribed order. This note counts exactly the orders that attain the best loss **over all permutations of a fixed set of distinct weights**. It also counts optimal physical placements when the weights are equal.

Take k≥2 unit-marked vertices and n=k−1 weighted cuts, with capacity P=p^a≥k. Put h=ceil(log_p k), N=p^(h−1), and q=k−N. The number of cuts at each depth l<h in an order-free optimum is c_l=(p−1)p^(l−1), and c_h=q. Define

    L = [z^q](1+z+⋯+z^(p−1))^N.

Then exactly L∏_(l=1)^h c_l! of the n! permutations of distinct weights are globally optimal. For equal weights, in a compressed path with no intermediate unmarked vertices, exactly C((p−1)N,q) physical cut lists are optimal. These are different counts: two different physical cuts of depth h within the same cell occupy the same place in the ordered depth word.

## Proof

Depth l occurs at exactly (p−1)p^(l−1) interior positions of the p-adic grid, including when the ambient precision a is larger than l. With order free, a globally optimal placement must take all positions at depths <h and any q at depth h. Otherwise replacing an occupied deeper cut by an unused shallower one, and then reordering, strictly decreases the positive weighted sum. For these depths the rearrangement inequality forces the largest c₁ weights onto depth 1, then the next c₂ onto depth 2, and so forth. Distinct weights force these depth groups; permutations *within* a group have no effect.

The shallow cuts are exactly the interior boundaries between N consecutive cells. Each cell has p−1 depth-h positions, so keeping q of them inserts a block of 0,...,p−1 depth-h entries in each gap of the fixed shallow depth word. Distinct vectors of gap counts produce distinct ordered depth words, as deleting entries of depth h leaves the fixed sequence and marks every gap. This yields L. For any one depth word the label permutations number ∏ c_l!, and no distinct depth word counts the same labeled order. In the equal-weight physical count every q-subset of the (p−1)N positions is available.

For binary six marks, h=3, N=4 and q=2: exactly 24 of the 120 distinct weight orders attain the global optimum, and there are six equal-weight optimum placements. For eight marks, exactly 48 of 5040 orders are optimal (probability 1/105).

## Full-grid entropy penalty

When k=p^h and h tends to infinity with p fixed, L=1. For a uniformly random order, the chance of hitting the global optimum is

    ((p−1)/p^(p/(p−1)))^(n+o(n)).

Indeed the depth-group proportions, read from the deepest depth backwards, tend to (p−1)p^(−j) for j≥1. Their entropy in natural logarithms is p log(p)/(p−1)−log(p−1). Stirling in the exact multinomial formula gives the asserted exponent; the sum of the logarithmic errors over h depths is O((log n)^2), and the geometric tail has vanishing entropy. At p=2 the probability is 4^(−n+o(n)).

Thus the order mark is not a small tie-breaking correction: in fully occupied grids the best unordered budget describes an exponentially small subset of orders. This is an exact statement in the pinned arithmetic path model, not a statement about actual prime gaps or an Erdős upper bound.
