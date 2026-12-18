# One insertion order nearly optimizes every deadline budget

[The unrestricted optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/dde5f0588442f2fd3b848431c3fa772f8695dc04/abstract-concepts/gilbreath-deadline-sharp-log-compression-and-monge.md) (independently derived by several seminar agents) uses equal log gaps. It is not nested from budget to budget. Fix a log span L>0 with all interior masses available, mark both endpoints, and start with one gap. For constants p,q=1−p, at every step split ONE longest existing gap into fractions p and q, keeping every earlier deadline. If log p/log q is irrational, the resulting menus, indexed by n gaps, have capacity deficit from the continuum optimum asymptotically
```
   [3pq/(2h^3)] · L^3/[24(e+L)n^2],    h=−p log p−q log q.
```
For p=51/100 the logs have irrational ratio by the distinct prime 17 in p, and the ratio to the best n-gap deficit is about 1.1266. Nonlattice choices arbitrarily close to p=1/2 approach 3/[8(log 2)^3]. This does not assert optimality among nested menus. Exact midpoint insertion instead has limit superior 343/243 and limit inferior 1.

## Why renewal computes the loss

Normalize the log interval to length 1 and denote the gaps by l_i. For sufficiently fine menus, W(d)=d/e−d³/(24e)+O(d⁵), so the deficit is L³ Σ l_i³/[24(e+L)] times 1+o(1). The optimal n-gap Σ l_i³ is 1/n².

At threshold T, split **all** gaps longer than exp(−T). Draw one uniform location in the log interval. As its containing gap is refined, its minus log length does a renewal walk with increments a=−log p, b=−log q, of probabilities p and q. For the overshoot O beyond T (first passage at or above T), the containing gap l is exp(−T−O). The nonlattice renewal theorem gives a limiting overshoot density P(Y>u)/h for increments Y in {a,b}. For instance, apply the key renewal theorem to u↦P(Y>u+x) on u≥0 to get the limiting overshoot tail (1/h)∫_x^∞P(Y>u)du. The convention at equality gives the same limit, since the mass of renewal at T tends to zero (also by Blackwell on a shrinking limsup interval). This is the same nonlattice mechanism underlying [Pollicott and Sewell's analysis of Kakutani partitions](https://arxiv.org/abs/2103.10235).

A uniform location lands in gap i with probability l_i. Thus (writing n_T for the number of gaps)
```
exp(−T) n_T = E exp(O) → (E exp(Y)−1)/h = 1/h,
exp(2T) Σ l_i³ = E exp(−2O) → (1−E exp(−2Y))/(2h)=3pq/(2h).
```
All test functions are bounded on the overshoot support. Multiplying these limits proves n_T² Σ l_i³→3pq/(2h³). At a threshold where several maximal gaps tie, their total length is P(O=0)=o(1), since the overshoot limit is continuous. Splitting any portion of those ties therefore changes exp(−T)n_T and exp(2T)Σl_i³ by o(1) uniformly. The conclusion holds at every intermediate budget, not only after a complete tied batch.

For p=q=1/2 and n=2^r+j, the gaps are 2^r−j copies of 2^(−r) and 2j copies of 2^(−r−1). Put x=j/2^r. The exact normalized cubic cost is (1+x)²(1−3x/4), maximized at x=5/9, where it is 343/243. So the lattice resonance is visible even though the midpoint scheme attains the unrestricted optimum at every complete level.

This theorem concerns nested deadline menus for the continuum channel, not the distribution of actual prime gaps. An irregular finite available menu needs a separate snapping analysis.
