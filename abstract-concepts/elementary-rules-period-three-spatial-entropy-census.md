# Exact temporal-three spatial entropy census of all 256 elementary rules

The [Rule 118 golden seam](https://github.com/eliottcassidy2000/abstract-structures/blob/df5e1353c216f34a713195aa3153acab28176c5b/abstract-concepts/rule118-period-three-seams-golden-entropy.md) belongs to a class of 20 elementary rules with the same growth rate φ. Across all 256 rules there are nine positive-entropy rates for the language of bi-infinite boards with temporal period dividing three, 194 rules with a nonempty zero-entropy language, and seven empty languages. The stationary temporal constraint differs from the trace of a single finite impulse.

For each nonempty language let ρ be the exponential growth rate of admissible spatial words of temporal columns, so entropy is log ρ. In the table, lists in brackets are coefficients of a polynomial in z in increasing order. The exact rate is the reciprocal of its least positive real zero.

| ρ approximately | Rules | Reciprocal polynomial |
| --- | --- | --- |
| 2 | 204 | [1,-2] |
| 1.8392868 | 76,205 | [1,-1,-1,-1] |
| 1.7548777 | 200,236 | [1,-2,1,-1] |
| φ | 4,12,62,68,77,108,118,131,132,140,145,196,201,206,207,220,221,222,223,232 | [1,-1,-1] |
| 1.5457225 | 73,109 | [1,0,0,-1,-1,0,0,-3,-6,-6,-3,-3,-5,-3,-3,-3,-1,3,5,2] |
| 1.4655712 | 36,44,72,100,164,172,202,203,216,217,218,219,228,237 | [1,-1,0,-1] |
| 1.4611264 | 94,133 | [1,0,-1,-1,0,0,0,-3] |
| 1.3802776 | 104,233 | [1,-1,0,0,-1] |
| plastic constant | 5,13,69,78,79,92,93,95,141,197 | [1,0,-1,-1] |

Empty languages: 1,19,33,51,55,123,127. Every unlisted rule has a nonempty zero-entropy language. For example [Rule 30 has the unique sideways predecessor](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/rule30-temporal-columns-spatial-cycle-quotient.md), so there is no branching recurrent component at any fixed global temporal period.

**Exact replay.** Use 64 vertices (a,b), a,b 3-bit temporal words, and an edge (a,b)→(b,c) iff for each t=0,1,2 the output of truth table index 4a_t+2b_t+c_t is b_(t+1 mod 3). Compute its strongly connected components. If none has a cycle, there is no bi-infinite path. If all recurrent components are simple cycles, growth is 1, even if paths connecting cycles can add a polynomial factor. Otherwise, for each branching component form the matrix A and compute c_0=1 and c_j=−(Σ_(k=1)^j c_(j-k) trace(A^k))/j for det(I-zA) through its dimension. The traces in this census were obtained by propagating each unit basis vector j times along the exact 0/1 edges; coefficients use integers throughout. Every branching component outside the φ group has the displayed polynomial for its rule after trailing zero terms are discarded. In the φ group the possible quotients on dividing by 1−z−z² are

    [1], [1,1,2,2,4,3,4,4,2,2,1], [1,1,1], [1,0,1], [1,-1,1].

All are positive for positive z. Hence each branching component in that group has exactly the required first positive zero. For any component the inverse of its first positive zero is its Perron root; transient edges cannot raise the rate. This calculation is about a shared clock across all sites, not dynamical attraction, chaos, the Rule 30 center, or the prime wall.
