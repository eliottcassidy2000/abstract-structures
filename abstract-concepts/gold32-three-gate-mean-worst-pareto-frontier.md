# Three comparison gates: exact mean and worst-detour frontier

In the [independent marked gate model](https://github.com/eliottcassidy2000/math/blob/60e533e23088578306b8d60b6a09bb7a48dac7a3/research/hadamard-gold32-three-gate-stochastic-order-break.md), the two endpoints have independent fair comparison bits. A coordinate is unfixed on their shortest-bridge face if the endpoints differ, and fixed to their common bit otherwise. A bank of three distinct gates incurs twice its smallest Hamming distance to that face as extra swaps. The no-detour probability and worst-detour cap do not share a universal optimum. **Nevertheless the entire mean-versus-worst frontier has a closed form.**

For m coordinates and a prescribed worst detour of at most 2R swaps, a feasible bank exists iff R≥floor(m/2), for m≥2. The mean-optimal bank has no constant columns. Its minority-type counts, up to permutation, are
```
a = min(floor(m/3), 2R−m+1),
b = floor((m−a)/2),
c = ceil((m−a)/2).
```
Each type counts the coordinates where the corresponding gate is the sole minority. Without a cap, the counts are as balanced as possible. For the best worst cap, the smallest type count is 0 on odd dimensions and 1 on even dimensions (for m≥4 even). This chooses the strongest possible expected performance under that cap, even though it need not optimize each intermediate detour tail.

## Exact mean: three symmetric clocks reduce to pair differences

With m₀ constant columns and n₁,n₂,n₃ split columns of each type, let M=m−m₀. Take the all-majority mask as origin. Its expected distance to the random face is m/4. Gate i's difference from its distance is a sum S_i of n_i independent variables, each equal to +1 and −1 with probability 1/4 apiece and 0 with probability 1/2. The three S_i are independent and sign-symmetric jointly. Hence the expected extra swap count is
```
m/2 − (g(M−n₁)+g(M−n₂)+g(M−n₃))/2,
g(j) = j binom(2j,j)/4^j.
```
Indeed E min S_i=−E max S_i, and twice E max S_i is the expected range. For three numbers the range is half the sum of the three absolute pair differences. Each pair difference of these independent symmetric sums is another lazy walk of the summed length. A walk of length j has the law Bin(2j,1/2)−j; multiplying the binomial mass by its deviation and telescoping gives the displayed g(j).

The increments g(j+1)−g(j)=binom(2j,j)/(2·4^j) strictly decrease, so the mean is strictly optimized by balancing the minority-type counts subject to a cap. Turning a constant column into any minority type strictly improves the mean: two of the three arguments of g increase by one and the other is unchanged. Unconstrained, the optimal mean is m/2−sqrt(3m/(2π))+O(m^(−1/2)).

## Exact worst case: complement a smallest enclosing ball

Fully fixed faces suffice for the worst case: fixing an extra free bit cannot decrease distance to any gate. On the full cube, complementing a test vertex converts its minimum distance to the gates into m minus its maximum distance. Thus the worst half-detour is m minus the minimum enclosing radius of the three gates.

The latter radius is ceil((M−min n_i)/2). The largest pair distance gives that lower bound. For the upper bound, start at the coordinatewise median (the all-majority mask), where the gate distances are n_i. Say n₁≥n₂≥n₃. Flip floor((n₁−n₂)/2) of the coordinates of type 1. This balances the two largest distances to within one and cannot make the third larger than the second. Hence the cap R is equivalent to m₀+min n_i≤2R−m+1. Replacing a constant column by a split column decreases m₀ by one and increases min n_i by at most one, so it never violates the cap. With no constants, strict concavity first gives the most balanced possible two larger counts, and then pushes the smallest count as high as allowed, proving the formula.

For m=3, the balanced counts (1,1,1) have mean extra 3/8 swaps and worst four. The hard-cap winner (0,1,2) has mean 13/32 and worst two, agreeing with the exact 64-face example. The all-dimensional proof is about the abstract three-gate model, not the existence of additional elliptic charts.
