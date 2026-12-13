# Sharp near-maximum rigidity in a Gilbreath cone

The [maximum-height Pascal gate](https://github.com/eliottcassidy2000/math/blob/0c970d77f5d4afa5a2bda0e004c170a2c0baeaa3/research/gauss_gilbreath_maximum_cap_and_two_prime_gap_automaton_20261213.md) forbids an exact maximum if one ancestor is intermediate. The [off-grid figurate pulse](https://github.com/eliottcassidy2000/abstract-structures/blob/dc62a0ff70e4975477cf556fa63dda02e9e01287/abstract-concepts/half-speed-diagonal-grids-figurate-defects-and-gilbreath.md) suggests testing how much an intermediate mark reduces a nearly maximal apex. The exact factor is the central binomial coefficient.

**Theorem.** Let the $d+1$ input heights $x_i$ lie in $[0,H]$, $H>0$, and let $Y$ be the apex after $d\ge1$ absolute differences. Put $\epsilon=H-Y$, $b(n)=\binom{n}{\lfloor n/2\rfloor}$. Then
$$
\max_i\min(x_i,H-x_i)\le b(d-1)\epsilon.
$$
No smaller universal factor works (even for integer input with $\epsilon=1$). At depth 5 the sharp factor is 6; at depth 9 it is 70. Pointwise one has the possibly stronger upper factor $b(\max(i,d-i)-1)$ at leaf $i$. The case $\epsilon=0$ recovers the extreme-ancestor necessity; the established Lucas test still decides the precise output in the all-extreme case.

## Proof: follow a high parent and budget its lost height

The assertion is automatic if $\epsilon\ge H/2$. Otherwise, starting at the apex and descending toward the leaves, always choose the higher parent. At descent time $t$, let the high index be $h_t$, the high value $H-e_t$, so $e_0=\epsilon$ and $0\le e_{t+1}\le e_t$. In the next row the adjacent parents of the high site are a high parent with distance $e_{t+1}$ from $H$, and a low parent with distance $e_t-e_{t+1}$ from zero. Its high index either holds or increases by one.

Let $a_j$ denote the distance of a site in the current row from $H\mathbb Z$. For the previous (wider) row write the distances as $c_j$. Circular distance gives
$$d_H(x_j,x_{j+1})=d_H(|x_{j+1}-x_j|,0)=a_j.$$
Starting from the left parent at index $h_t$, the triangle inequality bounds $c_j$ for $j<h_t$ by $c_{h_t}+\sum_{q=j}^{h_t-1}a_q$. Thus the segment strictly left of the high site updates by suffix sums: if the high index holds, a common source $e_{t+1}$ is added to its old coordinates; if it increases, a common source $e_t-e_{t+1}$ is added and is also the value of the newly opened inner coordinate. Future suffix summations only move a contribution left, so newly opened coordinates can never receive older contributions. Reflection gives the same rule for the other side.

**Endpoint budget.** Fix a high path, and divide the total margin into units, each kept until a single drop of $e_t$ (or kept all the way). Formally the linear upper recurrence decomposes into these step-function budgets with nonnegative weights summing to $\epsilon$. For one unit, write $k=h_t$ and $\ell=t-k$ for the number of holds so far. A hold before the drop adds a unit at indices $0,\ldots,k-1$. Its contribution to the final left endpoint, with $d-t-1$ suffix sums still to apply, is $\binom{d-\ell-2}{k-1}$ by weak-composition counting. When $k=0$ this source is empty; ignore it. If the unit drops at an increase of the high index, it is added at $0,\ldots,k$ and contributes $\binom{d-\ell-1}{k}$. If it drops at a hold, there is no source on this side at that step. These counts include the case of zero remaining sums. A tape whose high path never leaves the endpoint needs no sum: the endpoint distance is at most the remaining margin itself.

Put $n=d-\ell-1$ and $B(n,k)=\max_{u\ge k}\binom n u$, taking impossible binomial coefficients as zero. A move increasing $k$ does not increase this potential. A hold changes $n$ to $n-1$ and can spend $\binom{n-1}{k-1}$, since
$$B(n,k)\ge B(n-1,k)+\binom{n-1}{k-1}.$$
To see the inequality choose $u=\max(k,\lfloor(n-1)/2\rfloor)$ for the first term on the right and apply Pascal at $u$: its second term is at least the displayed reward by unimodality (or equals it if $u=k$). Empty-source steps may be discarded. An increase where the unit drops costs at most the remaining $B(n,k)$, by its displayed binomial weight. So the entire endpoint contribution per unit is at most $B(d-1,0)=b(d-1)$.

For an interior leaf $i$, if the traced high path reaches position $i$ from the left, the first such high node is an endpoint of its subcone at $i$; its subcone has depth at most $d-i$, since reaching $i$ took at least $i$ descents. Apply the endpoint argument there with residual margin at most $\epsilon$. If the high path ends to the left of $i$, reflect and use depth at most $i$. If the leaf itself is high, the elementary bound suffices. This proves both upper bounds.

## Sharpness and use

Let $k=\lfloor(d-1)/2\rfloor$ and use the input
$$\bigl(H,\ \epsilon\binom0k,\ \epsilon\binom1k,\ldots,\epsilon\binom{d-1}k\bigr),\qquad H\ge2\epsilon\binom{d-1}k.$$
The nonnegative binomial tail differences to the row of the next lower degree, without a sign fold. Its left edge is zero until step $k$, is exactly $\epsilon$ at step $k$, and is zero thereafter. So the marked high endpoint loses exactly $\epsilon$ and the far leaf is at distance $b(d-1)\epsilon$ from the extremes. At depth 5 one may take the integer tape $(12,0,0,1,3,6)$, whose apex is 11.

This is a sharp obstruction to a depth-independent approximate-extreme gate. It also supplies a finite pruning inequality: a certified ancestor at distance $\rho$ from the extreme heights forces a loss of at least $\rho/b(d-1)$ on that cone (round up for integer rows). It concerns **actual** heights. It does not itself find such interior marks in primes, solve the shallow trap problem in [Chase–Hunter–Tao](https://arxiv.org/html/2607.08712v1#S5), or decide the all-depth Gilbreath conjecture.
