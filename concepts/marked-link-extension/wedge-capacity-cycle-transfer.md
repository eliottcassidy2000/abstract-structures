# The joint wedge budget synchronizes even cycles

Start from the [square spins and capacitated Hall test](https://github.com/eliottcassidy2000/abstract-structures/blob/f8d490071a0428dd19e83b696f800bea21171b56/concepts/marked-link-extension/wedge-square-spins-and-capacitated-hall.md) on a triangle-free K_(2,3)-free support graph. Subtract the fixed slots spent by square turns. A bare wedge with center a and leaves b,c can be paid either by the pair (representative ab, mate c), or by (representative ac, mate b). Both mate and representative residual capacities are arbitrary integers.

The two capacity systems impose different groupings. Their joint behavior has an exact answer on disjoint cycle components.

## Exact joint unit-capacity law on disjoint odd/even cycles

Suppose each component of H is a cycle of length ℓ other than 3 or 4, and every mate and representative has residual capacity one. Then all joint minimal wedge assignments on a component are exactly the **two constant turns**, for every ℓ≥5. Mate-only choices instead number 2 for odd ℓ and 4 for even ℓ, because the two-step leaf graph follows addition by 2 modulo ℓ and therefore has gcd(2,ℓ) components.

Proof: write x_i=1 when the wedge centered at parent i chooses mate i+1 and hence representative (i−1,i). The alternative uses mate i−1 and representative (i,i+1). Representative (i,i+1) receives (1−x_i)+x_(i+1) slots. Capacity one requires x_(i+1)≤x_i. Going around the cycle forces equality everywhere. The two constant assignments each give one mate slot at each parent, so both satisfy the joint budgets. For the mate-only problem, mate i receives x_(i−1)+(1−x_(i+1)), so capacity one requires x_(i−1)≤x_(i+1). Equality hence holds on each orbit of the successor-by-two map. These are the only constraints. For disjoint components multiply the counts.

This extends the existing six-cycle example to every length and isolates the mechanism: projection pays attention to one-step versus two-step connectivity. In the even case the unresolved relative phase is exactly one bit, and the representative budget synchronizes it. The general simultaneous-capacity problem is not settled here.


## Arbitrary integral capacities: a four-state transfer

On a single ℓ-cycle let R_i be the capacity at representative (i,i+1), M_i at mate i. Define the 4-by-4 transfer T_i with rows and columns indexed by the ordered bit pairs (0,0),(0,1),(1,0),(1,1). From (a,b) to (b,c) put one iff both
```
1-b+c <= R_i,       1+a-c <= M_i .
```
Every other entry is zero. Here (a,b,c)=(x_(i−1),x_i,x_(i+1)); the equations are exactly the two resource reads above. The number of joint assignments is tr(T_0 ... T_(ℓ−1)). A closed walk with its start at index 0 gives one bit word, uniquely, since overlapping pairs agree; conversely every legal word supplies a walk. Over the Boolean semiring this is an existence test; over formal polynomials the same transfer counts fugacities by replacing the one by a monomial for either resource usage. In particular capacities may vary adversarially along the cycle and neither separate Hall computation is needed.

Example of separate feasibility but **joint infeasibility**, rather than merely different counts: on C_6 give all representatives capacity 1 except R_0=0 and R_3=2. Their total equals six, so each inequality is saturated. The resulting unique word is (1,0,0,0,1,1): the representative at 0 demands a descent and that at 3 demands a rise; every other seam is flat. Now give all mates unit capacity. Mate-only feasible words are constant on parity as above, so this unique representative word is illegal. Both sets of marginals have total capacity exactly six, but their feasibility answers do not glue.
