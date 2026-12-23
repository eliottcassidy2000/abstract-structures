# Rare extra reversers in a tournament conditioned on one marked reverser

Fix an involution s with at most one fixed vertex and choose a labelled tournament uniformly conditional on s being a reverser. Let Y count the other involutory reversers. Then as n tends to infinity,

- odd n: E Y ~ (n-1) 2^(-(n-2));
- even n: E Y ~ 8 binom(n/2,3) 2^(-(2n-7)).

These are expectations, not asserted probabilities of non-uniqueness.

For eligible t let r=st and let R be the number of unordered-pair orbits of <r>. The dihedral count gives conditional probability 2^(-(binom(n,2)-R)/2), since all reflections have the same fixed-pair count as s. If r moves k vertices, the only pairs fixed by r are pairs of its fixed points, and every nontrivial pair orbit has length at least 3. Thus the exponent loss is at least (binom(n,2)-binom(n-k,2))/3.

In odd order the overlay with smallest nontrivial moved support is the open path comprising the s-fixed point and one s-pair. There are n-1 completions, and each r is a single 3-cycle, moving exactly 3(n-2) unordered pairs, all in orbits of length 3. The loss is n-2. The next possible support is at least five. In even order the smallest nontrivial component is an alternating cycle of six points on three s-pairs. The number of completions is 8 binom(n/2,3); r is a product of two 3-cycles, moving exactly 6n-21 pairs, all in orbits of length 3. The loss is 2n-7. The next possible support is at least ten.

For each k, there are at most n^k possible permutations r on k moved vertices. For bounded k below 12, the loss lower bound is kn/3-O(1), so all nonleading k are exponentially smaller than the leading terms. For 12<=k<=n/2 the loss is at least k(n/4-1/6), and summing n^k times this exponential costs at most 2^(-3n+O(log n)). For k>n/2 the loss is Omega(n^2), dominating even n! candidates. This proves the two leading terms by linearity of expectation.

The candidate-pair census alone had only a polynomial suppression. This calculation shows how many candidates survive the requirement that one actual orientation realize both marks. In the odd case the leading witness is just a cyclic-three module through the named fixed vertex, in contrast with the paired witness in even order.
