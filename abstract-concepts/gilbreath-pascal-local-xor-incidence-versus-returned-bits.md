# Pascal pooling: price source incidences separately from returned parity bits

Start with the [two actual prime-prefix masks and exact local pooling](https://github.com/eliottcassidy2000/math/blob/f18e06f348b7a9b4768fc90a4f09ac226ec4d0a6/research/fermat_gilbreath_boolean_ideals_and_xor_pooling_20261214.md). Keep those exact named 35 payments, the 40- and 47-cell ideals, and one lane at a time. A query row costs its Hamming weight (the number of source-bit appearances in that XOR). Summing these weights is not the number of distinct source bits, nor a statement about physically reusing previously fetched inputs. An independent set of XOR rows is required; redundant replies do not count as useful extra dimensions.

On the 38,891 prefix, the complete exact per-lane costs are

| Independent returned bits | Minimum total appearances | Minimum possible largest XOR arity | Appearances if arity is at most two |
|---:|---:|---:|---:|
| 35 | 78 | 4 | impossible |
| 36 | 64 | 3 | impossible |
| 37 | 56 | 2 | 74 |
| 38 | 48 | 2 | 51 |
| 39 | 42 | 2 | 42 |
| 40 | 40 | 1 | 40 |

The minimum largest arity and the minimum total do not necessarily occur on the same bank. In particular 37 returned bits can use only pairwise XORs, but their 74 appearances exceed the 64 appearances of the best 36-bit bank with ternary XORs. On the 84,047 prefix, the first two ranks cost 104 and 89 appearances respectively. Both still need arity at least four; adding a 36th returned bit there cannot buy the move to ternary XORs.

**Subspace method.** Let P be the paid row space with rank 35. Use the source's unpaid-column cone basis to define the syndrome map sigma from input row vectors onto F₂^z (z=5 or 12), with kernel exactly P. A bank of 35+d independent rows recovers P iff its span U contains P. Such U are exactly sigma^(-1)(S) for d-dimensional subspaces S of F₂^z. In that U the rank R_i of all allowed rows of weights ≤i determines the cheapest basis by linear-matroid greedy: take R_i−R_(i−1) new rows of weight i. If the entire U is not spanned by rows of weight ≤4, replacing every missing basis member by weight five gives a lower bound for unrestricted incidence cost. Minimizing over S retains the fact that all extra rows must use the *same* d-dimensional space of syndromes.

**Exact replay recipe.** Use I and sorted U (the unpaid addresses, not query span) from each source audit. Assign each input v its bitmask of unpaid submasks, sigma(e_v). Enumerate all distinct coordinate subsets of size at most four and group their query rows by syndrome (XOR of those masks). Within each syndrome list, keep an incremental binary linear basis in order of weight; discarding a row spanned by earlier rows in its group cannot affect any later weight rank. In the smaller example, start at subspace {0}, repeatedly adjoin one vector outside the subspace using S∪(v+S), and deduplicate by sorted members. The numbers of subspaces by dimension are 1,31,155,155,31,1. Every preimage at each dimension has attained full rank by weight four, so the greedy costs are unrestricted optima. Optimal first three syndrome subspaces for total cost are {0}, span{1}, and span{1,4}; for the two-input 37-row optimum use span{2,8}. At the larger example check all 4095 nonzero lines and {0}. At d=1 exactly 3120 lines have enough rank by arity four. The unique optimum uses span{1}, with cumulative ranks (7,19,29,36), giving 89 appearances. Incomplete lines have lower bound at least 109 even if every missing row is charged only five. For d=0 cumulative ranks (0,18,18,35) give 104.

These are fixed finite named masks on two consecutive-prime prefixes. Changing the payment mask, mixing or reusing physical wires, or asking for an arbitrary prime prefix can change the optimization; none of these savings bounds the Gilbreath wall.
