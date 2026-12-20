# Equal-mass cube-separated CRT tails cannot reverse their score order

[Gauss's genuine shifted-prime reversal](https://github.com/eliottcassidy2000/math/blob/1ed5ddd672d2d916f687bbaa7d06c6f93f5aa61f/research/gauss-gilbreath-crt-six-prime-background-reversal.md) uses crossed tails whose moment contributions compete. This cannot happen for two tails obeying the roster's cube spacing beyond the explicit cutoff: **at equal mass, the one with the larger first differing weight has strictly higher score for every eligible shared background**. This applies to nongreedy finite or infinite tails. It does not assume equal aggregate product reads.

Remove any common initial marks, absorbing them into the shared background. Let x>x' be the remaining largest weights, and m the common remaining mass. Write m=x+s=x'+s'. The cube hypotheses give s≤x/3, s'≤x'/3, hence x'≥3x/4. Since distinct shifted prime denominators are even,
```
x−x' ≥ 2xx' ≥ 3x²/2 .
```
For the first tail the second elementary sum is x(m−x)+D, where D is the pair sum after x; use primed notation for the other. As in the [two-read quadratic proof](https://github.com/eliottcassidy2000/abstract-structures/blob/e4a5efaa143e221a9d66406e3c155bffb74c99ab/abstract-concepts/gilbreath-crt-two-reads-decode-spaced-tail.md), D≤2yz and D'≤2y'z', where y,z are the second and third slots (pad zeros). Thus both D,D' are bounded by 2C^(10/3)x^(28/9) with C=8192. Meanwhile the exact difference of the collapsed terms is
```
x(m−x)−x'(m−x') = −(x−x')(x'−s) ≤ −5x³/8.
```
At x≤2^(−1000) the omitted pair sums are much smaller. In particular e₂−e₂' < −x³/2.

For each j∈{1,2,4}, the product expansion after e₂ has error at most 2j³e₃, using e_(k+1)≤m e_k and j m<1/2. Also e₃≤xD+sD≤mD; similarly e₃'≤mD'. Consequently the total error in the score difference after its quadratic term is at most 200(e₃+e₃') ≤ 1200C^(10/3)x^(37/9) (using m≤4x/3). To compare against the quadratic coefficient relative to C₁, note that C₂,C₄≤C₁, so the same error bound holds *after* dividing through by C₁. The shared-background comparison gives W/C₁<−1/2 over its stated mass range: apply its convex bound 4−16(24/25)q+16q³ on [1/3,21/40]. Therefore the main term contributes more than x³/4 in normalized score, while the error is smaller than x³/4 at the cutoff. The sign is strict and independent of the background.

This shows that a reversal needs a trade outside the deep cube-spacing regime. Tails attached to *different* entrance prefixes are not ordered by this result: the three prefix products then are not common, and total mass equality does not give equality of their remaining masses. No exact roster tie or prime-adjacency claim follows.
