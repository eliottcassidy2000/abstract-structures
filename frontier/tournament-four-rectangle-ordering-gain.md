# The n^(3/2) tournament ordering gain is unavoidable

Every n-vertex tournament has an order with at least binom(n,2)/2 + c n^(3/2) forward arcs for an absolute c>0 (n>=2). Together with the dyadic random example, this pins the correction to the worst-case distance to transitivity to order n^(3/2), with no logarithm. This is an elementary proof of the order of magnitude, not a claim of a new extremal theorem or sharp constant.

Split vertices into disjoint fixed shores A,B of sizes floor(n/2), ceil(n/2). Let M_ab=+1 if a points to b and -1 otherwise. Draw independent fair signs y_b. For each a, the sum S_a=sum_b M_ab y_b has second moment m=|B| and fourth moment 3m^2-2m. Paley-Zygmund applied to S_a^2 shows Pr(|S_a|>=sqrt(m/2))>=1/12. Therefore some y satisfies sum_a |S_a|>=|A| sqrt(m/2)/12. Choose row signs x_a as signs of those sums. Splitting by the two signs on each shore writes x^T M y as a signed sum of four rectangle sums; one has magnitude at least |A| sqrt(m/2)/48.

Put that rectangle's shores in two adjacent blocks, then exchange those two blocks without changing the internal orders. The difference of forward-minus-backward scores is twice the rectangle sum. Thus one score has absolute value at least the magnitude of that sum; reversing the whole order changes the sign if needed. Converting score to forward count divides the gain by two.

The proof uses a named four-rectangle witness; row sums can all vanish globally without preventing the gain. It does not control the exact Hamilton-path spectrum or constrained addresses.
