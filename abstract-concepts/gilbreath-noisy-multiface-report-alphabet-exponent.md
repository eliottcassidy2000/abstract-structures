# Fault protection splits the multiface alphabet by an exact exponent

Combine [the sparse moment encoding](https://github.com/eliottcassidy2000/abstract-structures/blob/eba477b6687058b5d929f70781daae59fb35ca9b/abstract-concepts/gilbreath-multiface-threshold-sparse-moment-exponent.md), [Littlewood’s independent exponent and finite collision test](https://github.com/eliottcassidy2000/math/blob/a21a0c085507a72c5b02dbe49e14daed80378b0b/research/littlewood-gilbreath-all-face-threshold-report-exponents.md), and error/erasure distance. Fix d pins, cap w·x≤T with nonnegative integral x, and the bit support(x)≤s for 0≤s<d. Put b=min(d,2s+1). A fixed bank has n physical reports, each with a finite homomorphic alphabet of size M_i, and may suffer t arbitrary wrong reports and f flagged erasures. Suppose n≥2t+f+1, and put k=n−2t−f.

The optimal **maximum individual alphabet** has order Θ(T^(b/k)); the optimal **product of physical alphabet sizes** has order Θ(T^(bn/k)). These are sharp for fixed n,t,f,d,s and weights. The product is the product of the per-report alphabet sizes, not the cardinality of the possibly much smaller noiseless joint image. One independently selected auxiliary prime per report attains both orders.

## Every surviving k-set pays the same geometric bill

Opposite bit fibers must be at Hamming distance at least 2t+f+1; otherwise they admit a common transcript after erasing up to f differences and assigning at most t disagreements to each. Equivalently, every k-subset of report positions must separate opposite fibers on its own. Its product alphabet is a finite homomorphic report that solves the noiseless problem, hence each such product is ≥cT^b by the smaller-simplex lower bound. This forces max_i M_i≥(cT^b)^(1/k). Multiplying the inequalities for all k-subsets, each M_i appears in exactly binom(n−1,k−1) of them, giving ∏ M_i≥(cT^b)^(n/k).

If n≤2t+f, both fibers occur for large T and no bank can have enough distance.

## A CRT bank meets both bounds

Use the noiseless proof’s integer sketch z(x), the no-wrap mixed-radix code of either b moments or d coordinates as appropriate. Its coefficients are integers and its legal outputs lie in [0,CT^b] for a fixed C. Choose n distinct fixed odd primes as CRT bases, and at each base choose the first power m_i exceeding (CT^b+1)^(1/k). These periods are pairwise coprime, each of order T^(b/k). At position i read z(x) mod m_i. Any k congruences determine z(x) uniquely among legal outputs because their modulus product is larger than the width. So opposing fibers differ in at least n−k+1 positions. Odd-order Kummer selection realizes each coefficient vector independently while killing unpinned coordinates. Requiring separate auxiliary primes needs only discarding finitely many earlier choices. This does not bound the size of those primes.

For four pins with at most one excess, b=3. A four-report bank correcting one wrong report has k=2, so each alphabet need only grow like T^(3/2), and the optimal product grows like T^6. Repeating the entire cubic sketch at three primes would instead cost T^9 in physical alphabet product. The saved information comes from splitting the radix sketch into overlapping CRT certificates, not from weaker bit protection. These are wheel-phase reports, not counts of actual primes.
