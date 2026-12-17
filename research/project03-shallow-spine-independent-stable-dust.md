# Stable dust independent of the finite marked-spine bridge

Take the limiting marked-spine process, let t=t_x with x t→τ in (0,∞), and condition on total load S_t>x. Write λ=π², c=2λ, and split off first spectral mode G from higher-mode load W. The [macroscopic bridge](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9d55a407c687426ac3163cb323efe8967ac44216/sources/project03-marked-spine-root-scale-poisson-bridge-crossover.md) retains a finite number of load-bearing pieces, with positions multiplied by x. At the other end of the size scale:

* The entire higher-mode process in coordinates (v,z)=(x r,x²y) converges to a Poisson process on [0,τ]×(0,∞) with intensity dv dz/(2√π z^(3/2)). It is independent of the macroscopic bridge and its overshoot.
* Retaining the higher-mode **load** as well as its counts, x²W converges to a positive 1/2-stable variable of Laplace transform exp(−τ√s). In scaled depth, the cumulative load converges in finite-dimensional distributions to the corresponding subordinator, jointly with the marked bridge. In particular, its density at w>0 is τ exp(−τ²/(4w))/(2√π w^(3/2)).
* Retain all jumps above size b/x². Let L,R be the limiting first and last retained scaled depths, now including both size scales. For 0≤u<v≤τ, put C(d)=2d+d² and ρ=1/√(πb). Then
```
P(L>u, R≤v) =
    exp(−cu−ρ[τ−(v−u)]) C(c(v−u))/C(cτ).
```
For the first-arrival survival put v=τ. The microscopic clock has rate ρ, whereas the macroscopic clock has instantaneous rate c+c C'(c(τ−u))/C(c(τ−u)); they are not two constant-rate clocks at finite τ.

## Independence under the rare conditioning

G and the higher-mode point configuration are independent before conditioning. The event G>x is included in S_t>x, and their probabilities are asymptotically equal in this shrinking regime. Indeed the exact survival of G is exp(−λu)[1−z_0²+(1−z_0)²λu] at u>0, with z_0=(1−t)². For W≤x the ratio of survivals at x−W and x is at most exp(λW), while P(W≥x)=o(P(G>x)) by the moment bound at 3λ. The higher-mode exponential moment at 3λ is 1+O(t), by the summable inverse spectral rates, as in the linked proof. Therefore the two **conditional configuration laws** have vanishing total-variation difference (bounded by the probability of S_t>x but G≤x given S_t>x). This transfers any joint law proved under G>x, where the full higher-mode configuration is exactly independent and untilted. The overshoot in S differs by W, tending to zero. This is stronger here than first estimating only the fraction of load carried by higher modes.

## From counts to the stable load

In the scaled coordinates, the unconditioned higher-mode intensity is
```
 (4/(x³(1−v/x)³)) Σ_(j≥1) λ_j exp(−λ_j z/(x²(1−v/x)²)) dv dz,
   λ_j=π²(2j+1)².
```
The mesh 2/x gives the limit as in the [fixed-depth microscopic cutoff](https://github.com/eliottcassidy2000/abstract-structures/blob/a1214990f57064f5040274baeb1fe6a5cc5573e3/research/project03-large-total-spine-microscopic-cutoff-race.md). The density is bounded by a constant times z^(-3/2), uniformly for v in a bounded interval and large x: use j² exp(−a j²)≤(const/a)exp(−a j²/2), then bound the latter Gaussian sum by its integral. This bound is integrable against 1−exp(−s z) and ensures no omitted drift at z→0 and no escaping count at z→∞. The Poisson Laplace functional on each disjoint position strip yields the independent increments and the transform above, since ∫_(0,∞) (1−exp(−sz)) dz/(2√π z^(3/2))=√s. The density is the inverse Laplace transform, verified by the Gaussian integral. This is the *microscopic* load, not the Gamma law of the [tilted interior root zoom](https://github.com/eliottcassidy2000/abstract-structures/blob/fdd8feba2b725097f281c6172c516ccffc3b1a6d/research/project03-tilted-interior-root-zoom-poisson-field.md), which uses different size units and conditioning order.

Above the floor b, the higher-mode process has constant rate ρ in position. The zero-mode bridge converges including its number of pieces, and has no extra microscopic arrivals: each of its finite limiting pieces has positive normalized mass, and convergence of the full finite configuration controls the probability of missed pieces. Thus the joint range law multiplies the [macroscopic interval probability](https://github.com/eliottcassidy2000/abstract-structures/blob/4c5c3edfb95b65a30587a5f780f93151be7db915/research/project03-shrinking-mark-spine-finite-jump-bridge.md#exact-first-and-last-attachment-laws) by the independent Poisson void probability on the complementary position interval. No conclusion about a finite-depth bank or the arithmetic rotation follows.
