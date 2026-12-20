# Joint A4 surface likelihood: the exact local query budget

**Exact finite palette result.** In the tetrahedral face-count model, let K be the number of faces fixing one color and let J be the product of the three-dimensional character values j(4)=3, j(0)=-1, j(1)=0. The density relative to the independent count law is
     
    1 + 2*o*(-1/2)^K + 3^(χ-F)*J,
     
where o=1 for orientable surfaces and 0 otherwise, χ is Euler characteristic and F is the number of faces. See the [character expansion and characteristic testing rate](https://github.com/eliottcassidy2000/math/blob/28c555e80cb085b81ac533243ad7e377c9ee05b6/research/erdos-gilbreath-a4-euler-characteristic-sample-rate.md). When orientability is known the [Euler-only adaptive query](https://github.com/eliottcassidy2000/math/blob/5a06c1f374f113ec16f47af67889e80390c8d477/research/cauchy-gilbreath-a4-euler-adaptive-likelihood-read.md) stops after the first marked face, at 3/2+o(1) bits. The simultaneous task is different.

**Minimal sufficient report for the full algebraic likelihood family.** Retain K if K>0; otherwise retain the number L of four-color fixes, from which J=(-1)^(F-L)3^L. This uses only 2F+1 possible report values. With two distinct nonorientable characteristic weights and at least one orientable candidate, no two pairs (K,J) can share a report while preserving all likelihood ratios: the two nonorientable densities first recover J from their ratio, then the orientable-to-nonorientable ratio recovers (-1/2)^K. Use a strictly positive nonorientable reference, or the independent reference. This is a statement about a universal bank, not the minimum report between any one pair of surfaces.

**Physical queries.** A query can inspect one face by any binary predicate; the tree must recover the joint score on every count word. Under the independent law, and under every nonorientable law from the family, the exact minimum mean number of queries is
     
    F + F*3^(-F).
     
Ask the K-bit at every face; only on K=0 ask which faces fix four colors. Under independence P(K=0)=3^(-F). Under any nonorientable law the same is true: integrating J over that event gives zero since 3/12-1/4=0. Under an orientable law this same tree costs F+3F*3^(-F); the universal lower bound F shows sharp leading cost there too.

For the exact lower bound, fix one face and condition on all the other actual values as a genie. The algorithm still has to make at least one query at this face because K changes between a marked and unmarked value. If the other values have no mark, all three values at this face give different joint reports, so mean local cost is at least two minus the largest conditional probability. Under independence that largest probability is the mark's 2/3. Under a nonorientable law, write u=3^(χ-F)*J_other; |u|≤1 because χ≤1. The three unnormalized conditional weights for mark, 0 and 4 are (2/3, (1-u)/4, (1+3u)/12), summing to one, so the mark is still largest. The probability that all the other faces are unmarked is 3^(-(F-1)), by the proper marginal law (or integrating the missing j). Sum the lower bound over faces to get F+F*3^(-F), including arbitrary adaptivity or zero-error randomization.

**Worst case 2F.** At each face's first informative query the adversary takes a branch of size two; every such pair contains an unmarked value. Commit the actual word to unmarked values, choosing consistently on follow-up. With all other faces unmarked, the unresolved alternate value would change K or J, so no face can be left with a two-value ambiguity. Thus two queries per face are necessary on some word. This separates final report size O(log F) from F typical and 2F worst-case physical reads. No prime-adjacency assertion follows.
