# Marked tree-count visibility: parity versus higher precision

**Carrier.** A weighted spanning tree with a named subset of edges, or independent tree choices in the connected quotient blocks of a Kruskal filtration. Keep the number of times the subset is hit, not merely whether it is hit.

**Exact dictionary.** The count's probability polynomial is the reduced Laplacian determinant with the marked edge conductances scaled by z, divided by its value at 1. Conjugating by the inverse square root of the full reduced Laplacian gives a product of Bernoulli factors. The eigenvalues governing those factors lie in [0,1], even for overlapping or parallel physical edits.

**What survives pooling.** Adding a hidden unit to this count is invisible in the parity law exactly when there is a fair Bernoulli factor. At every modulus m ≥ 3 the two shifted laws differ: a primitive mth root is nonreal, and no Bernoulli factor vanishes there. Statistical visibility need not improve the optimal decision for unequal priors, and does not imply exact recovery.

**Worked case.** [The span-200 fence replay](https://github.com/eliottcassidy2000/math/blob/9f907f60ad74f6df46743582f64f2694c2d8014b/research/littlewood-gilbreath-fence-mixed-precision-hidden-join.md) adds one digit at prime 61 to a fully known parity ledger. Total variation is about 0.176%, and the optimal success in detecting the three-edit branch is still its larger prior, 2/3. [The original binary read](https://github.com/eliottcassidy2000/abstract-structures/blob/d35ff6213a2b0b434793d48574076430dffba964/abstract-concepts/gilbreath-optimal-fence-exact-joint-edit-parity.md) has a full affine support and loses that branch. To compute the mixed law, feed Gaussian-integer phases into the marked Laplacian and invert on a product of cyclic groups; do not infer a joint law from individual marginals.

**Boundary.** The real-rooted argument is single-count and does not assert that different marked counts factor jointly. A finite uniform repair tree is not a model of consecutive primes.
