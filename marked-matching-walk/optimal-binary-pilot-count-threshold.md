# When one pilot bit should ask for two hits

Start with the [pilot collision reports](https://github.com/eliottcassidy2000/math/blob/db359598395d419ca276085b3ad16ee748211f42/research/reconnection-stateful-collision-reports-and-pilot-information.md) and the [critical seen-set TV theorem](https://github.com/eliottcassidy2000/math/blob/4cef09ddc5fa4893b0e0b4e3af4287a530514a91/research/reconnection-adaptive-seen-set-critical-tv_20261215.md). In the uniform q-label urn, keep an exact pilot of n∼αq draws, with 0<α<1. For the remaining draws reuse one binary partition selected using only the pilot. Which two bins preserve the most pilot signal?

**Result.** The optimal count threshold changes exactly once. Below α*=0.77358070118... ask “did the label occur at least once in the pilot?” Above α* ask “did it occur at least twice?” At α* the two questions tie. This optimizes the limiting pilot-to-tail score variance over frozen binary partitions, not general feedback that changes its question during the tail. The selected threshold also has the stated whole-report Gaussian TV limit.

## Reduce to a Poisson two-bin problem

Given pilot label occupancies C_i, take a label subset S for the yes bank. Set p=|S|/q and u=q^(-1) sum_(i∈S)(C_i−n/q). The iid yes probability is p. The calibrated urn tail begins with probability p+qu/(A+n), where A is the initial total urn mass; grouping preserves the two-color urn. Thus the conditional independent-tail signal is proportional to u²/[p(1−p)]. For a fixed size of S, the largest absolute numerator comes from the top or bottom occupancies. Splitting a tied group cannot improve the maximum: the objective is u²/p+u²/(1−p), convex along the line through the fractions of that group, so an endpoint is at least as good. It suffices to threshold integer occupancies.

The empirical occupancy distribution converges in probability to Poisson(α) for every fixed count. This follows from the individual binomial limit and the joint two-cell multinomial limit, by the variance of empirical counts. Empirical second moments on large counts are uniformly small in probability: use bounded third binomial moments and 1_(C_i≥R)≤C_i/R. Cauchy–Schwarz then makes the objective of all sufficiently high thresholds uniformly small in probability (after selecting the upper-tail rather than lower-tail representative). Hence the optimum converges to the maximum of the Poisson objectives.

Write p_j=Pr(X=j), H_r=Pr(X≥r) for X~Poisson(α). The identity E[X 1_(X≥r)]=α H_(r−1) gives
```
V_r = α² p_(r−1)² / [H_r(1−H_r)].
```
For α≤1 these values strictly decrease from r=2 onwards. Indeed
```
V_(r+1)/V_r ≤ (α/r)^2 H_r/H_(r+1),
H_(r+1)/H_r ≥ α/(r+1) · (1−α/(r+1)).
```
The second inequality uses H_r≤p_r/(1−α/(r+1)) and H_(r+1)≥p_(r+1). For r≥3, r³>(r+1)² makes the lower bound strictly bigger than (α/r)². For r=2, include p_4 in the lower bound for H_3; then H_3/H_2≥(α/3)(1−α/3)(1+α/4)≥5α/18>α²/4.

Thus only V_1=α²/(e^α−1) and V_2=α⁴/[(1+α)(e^α−1−α)] compete. The sign of V_2−V_1 is the sign of
```
F(α)=α+α²−(1+α−α²)(e^α−1).
```
F(α)/α² is −1/2 plus a power series with strictly positive coefficients for every positive power (the coefficient of α^(m−2) is (m²−2m−1)/m! for m≥3). It is strictly increasing, negative near zero, and positive at 1. Bisection gives α* above.

## What the phase change buys

If A/q^(3/2)→a>0 and the whole word has q−2 draws, the threshold experiment has limiting TV
```
2 Φ(√v/2) − 1,     v=[α²/2 + (1−α)max(V_1,V_2)]/a².
```
For a fixed threshold, follow the source's conditional two-color proof: replacing the reinforced tail with the shifted iid tail changes TV by O((q−n)/(A+n)), by the Bernoulli entropy chain bound. The prefix collision log likelihood has variance α²/(2a²). The conditional Bernoulli tail log likelihood has limiting variance (1−α)V_r/a², independently of the prefix term because its conditional characteristic function converges in probability to a deterministic Gaussian characteristic function. The limiting likelihood has mean one, so the same half-L¹ argument gives TV. At the tie, an empirically optimizing threshold may select either, but their tail variances have the same limit and both Bernoulli probabilities remain interior. Off the tie an empirical maximizing threshold selects the stated optimum with probability tending to one.

At a half pilot, the existing seen-set read is optimal among these frozen binary banks: 63.537% of full-word variance against 53.017% for the two-hit read. At a 90% pilot, the two-hit read retains 93.341% versus 92.099% for the seen set. This is an exact model phase change, not a claim about the prevalence of these occupancies in actual prime windows.
