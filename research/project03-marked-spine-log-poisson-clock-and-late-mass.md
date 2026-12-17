# A Poisson log clock and the mass remaining beyond a deep cut

Work **in** the [marked large-total limiting process](https://github.com/eliottcassidy2000/abstract-structures/blob/2c070dffef1070866898b886c93441c1d6dbf8c2/research/project03-large-total-spine-jump-location-marks.md), not in the original process where the threshold and observation depth might tend to infinity jointly. Let (P_i) have law PD(0,θ) and conditionally let positions R_i be independent exponentials of rates cP_i. The spine application has θ=2 and c=2π².

Let N(t)=#{i:R_i≤t} and M(t)=Σ_(R_i>t)P_i. Then
```
N(t)/log t → θ a.s.,
(N(t)−θ log t)/sqrt(θ log t) ⇒ Normal(0,1),
c t M(t) ⇒ Gamma(θ, rate 1).
```
The logarithmic law counts *all* limiting marked pieces, not just a fixed number of ranked pieces. The late remaining mass has a nondegenerate scale rather than a deterministic cutoff.

## Exact marked coordinate

Use [Kingman's gamma representation in Pitman–Yor](https://www.stat.berkeley.edu/~pitman/433.pdf): the jumps J_i have Poisson intensity θ j^(-1)e^(-j) dj, G=ΣJ_i is positive finite, and P_i=J_i/G. Independently attach E_i∼Exp(1) to each jump. Put s_i=E_i/J_i; then R_i=(G/c)s_i. The joint intensity in (s,j) simplifies to
```
θ exp[−(1+s)j] ds dj.
```
Consequently the s-clock has intensity θ/(1+s); after passing to u=log(1+s) and W=(1+s)j the joint intensity is θ du · exp(−W)dW. The artificial log clock is exactly homogeneous Poisson, with independent exponential jump-size marks W. Physical limiting depth retains the **same random scale G for every point**; this does not claim a Poisson process at deterministic physical depth.

The strong law follows from the Poisson strong law evaluated at u=log(1+ct/G). For the CLT, on a set of arbitrarily high probability G lies in a fixed compact subinterval of (0,∞). There u differs from log t by a bounded constant, so the count difference is bounded by the number of arrivals in a fixed-width deterministic window about log t, which is tight. Divide by sqrt(log t) and apply the elementary Poisson CLT.

## Late mass at random depth

Let G_s=Σ_(s_i>s)J_i. At deterministic s its jump intensity is θ j^(-1)e^(-(1+s)j)dj, and (1+s)G_s is exactly Gamma(θ,1), independent of all arrivals through s by disjoint Poisson regions. Write H=G−G_(s_0) for the mass already observed through fixed s_0. As s_0 increases, H rises almost surely to G. In particular for any ε>0, for large s_0 the event H>0 and H≤G≤(1+ε)H has probability at least 1−ε.

For fixed s_0 and t→∞, the random comparison cuts ct/H and ct/[(1+ε)H] exceed s_0 on H>0. Conditional on the early configuration, each can be treated as a deterministic cut, so the exact gamma laws above apply. Using monotonicity of G_s gives on the stated event
```
(ct/[(1+ε)H]) G_(ct/H) ≤ c t M(t)
 ≤ (ct/H) G_(ct/[(1+ε)H]).
```
Conditionally on H>0 the comparison variables converge in law to Gamma(θ,1) scaled by 1/(1+ε) and 1+ε, respectively. The exceptional event contributes at most ε to distribution-function inequalities. Let ε↓0. This removes the random-time dependence without pretending G and the arrival process were independent.

For an additional exact finite-rank read, sum P_i R_i over the first k ranked pieces (ranked by mass, not time). This equals c^(-1)Σ_(i≤k)E_i, with law Gamma(k, rate c), independent of the ranked masses. In particular the full center of mass diverges almost surely even though the late mass tends to zero.

The gamma-jump coordinate converts a size-biased projective read into independently marked arrivals before a common normalization. None of these statements identifies the original arithmetic rotation or exchanges the two limits used to obtain the marked spine.
