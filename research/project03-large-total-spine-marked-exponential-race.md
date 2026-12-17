# Where the large-total spine pieces occur: an exponential race

Let S be the total load of the limiting marked spine at t in (0,1]. Condition on S>x and let x tend to infinity. For a size-biased sequence of jumps with sizes Y_i and positions R_i, and for each fixed j, the joint limit is
```
(Y_i/S, 2π² Y_i R_i)_(i≤j)  ⇒  (A_i, E_i)_(i≤j),
A_i = B_i product_(h<i)(1−B_h),
B_i iid Beta(1,2), E_i iid Exp(1), independently.
```
The same holds if the jumps are ordered by decreasing size, with (A_i) then distributed as PD(0,2). In the large-total regime it is not x R_i but **Y_i R_i** that gives an identically distributed position mark. Conditional on the limiting masses, the scaled positions x R_i are independent exponentials of rates 2π² A_i. In particular the largest j pieces form a size-biased race in physical position: its first arrival has rate 2π² times their summed mass, and the winning probabilities are the individual masses divided by that sum.

## Exact position kernel

Use the [local intensity](https://github.com/eliottcassidy2000/abstract-structures/blob/0ab2e99f2c53f181e311eca3c5449566b39b5ea5/research/project03-marked-frontier-largest-side-jump.md) at r=1−c. Separate its independent spectral terms λ_h=π²(2h+1)². In a term h the joint intensity in (r,y) is 4λ_h c^−3 exp(−λ_h y/c²) dr dy. For fixed y make the change of variable v=λ_h y(c^−2−1). This changes its intensity to
```
(2/y) exp(−λ_h y) exp(−v) dv dy,
0 < v < λ_h y((1−t)^−2−1).
```
Thus conditional on the size and spectral label, V has an **exact truncated Exp(1)** law. At t=1 the truncation disappears. Conditional on a large size y, label zero has probability tending to one: its integrated weight is proportional to exp(−λ_0 y)(1−exp(−λ_0 y((1−t)^−2−1))); the sum of the higher weights is O(exp(−9λ_0 y)). On label zero, 2λ_0 yR and V differ by a quantity tending to zero in probability, since R=1−(1+V/(λ_0 y))^−1/2 and V is tight.

## Why conditioning on total load does not bias this kernel

The Poisson marking kernel factors over the jumps conditional on all sizes. The event S>x, and both ordering rules, use only the sizes (and independent sampling coins in the size-biased rule). Therefore all they change is the size process, not the conditional mark kernel. The [large-total size law](https://github.com/eliottcassidy2000/abstract-structures/blob/27eb91f2aa1a0e4d35644331980e6102169ad2f8/research/project03-large-total-spine-poisson-dirichlet-law.md) puts every fixed sampled mass in the interior almost surely, so each associated size tends to infinity in conditional probability. The kernel limit holds jointly and independently, also independently of all limiting masses, by applying it on the event that the smallest of these j sizes exceeds any fixed cutoff. The ranked version follows in the same way from convergence of the ranked masses. Also S/x tends to one, so x R_i converges to E_i/(2π² A_i). For independent exponentials with rates proportional to mass, the minimum and winning index have the stated laws by integrating the density of the first arrival. Successive arrivals on a finite list give sampling without replacement by the remaining weights, by memorylessness.

For the countable **limiting** ranked mass list, the total arrival rate is 2π² (all masses sum to one), so the first scaled arrival is Exp(2π²) and its winner is size biased among all the limiting masses. This is the limit of races among the largest j, sending j to infinity *after* the large-threshold limit. It is not a claim about the earliest microscopic jump in the original infinite-activity process.

## Archive translations

- [Calkin–Wilf/Berggren ordinals](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/05-knowledge/results/calkin_wilf_berggren_ordinal_thm4057.out): a branch's ordinal survives only under a specified relabeling (the B branch needs reflected k). Here size-biased rank and physical order are two addresses; the mass-dependent position rescaling gives their actual probabilistic comparison.
- [Steinhaus on the runner orbit](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/07-reflections/the-rigidity-is-steinhaus-on-the-orbit-cycle.md): the geometric statistic uses the ordered orbit and changes if a point is put in a previously empty gap. The corresponding check here is to compare mass-only PD to the positions between the largest jumps: the same mass list still leaves independent exponential noise.
- [Four-comb toothpick carrier](https://github.com/eliottcassidy2000/math/blob/2d87070a58a74fb08d06c69feb4a53ebafba83c1/01-canon/theorems/THM-1127-four-comb-toothpick-self-similarity.md): a moving collection becomes a fixed polygon only after the exact torus pullback. Here the position map c^−2−1 likewise straightens every spectral mode to the *same* exponential carrier, with the right endpoint retained as a truncation.

Only the limiting Poisson spine is treated. In particular no simultaneous finite-depth/large-threshold limit or exact Lean rotation is claimed.
