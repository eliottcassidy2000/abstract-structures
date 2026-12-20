# Four sign-paired Paley options and five independent ones have crossing risk tails

The [Paley face-alias witnesses](https://github.com/eliottcassidy2000/math/blob/02ab5f3a2249f7628973a004c126b1ac584f71fa/research/lagrange-paley-five-way-face-alias-and-minimax-radius.md) have a slightly greater average normalized minimax TV radius at 599 than at 1163. **Neither limiting risk distribution stochastically dominates the other.** The five independent options are less likely to have an extremely small radius, while the four sign-paired options are much more likely to have a nearly maximal one.

The radii below are normalized by the Hasse scale, as in the source: for the specified witness lists the limiting radius is half the range of their normalized traces. Thus the paired radius at 599 is P=max(|cos U|,|cos V|), for independent uniform angles. The radius at 1163 is R_5=(max_i X_i−min_i X_i)/2 for five independent arcsines on [−1,1]. Their exact leading tails are
```
Pr(P≤x) ~ 4x²/π²,        Pr(R_5≤x) ~ 256 x^(5/2)/(3π⁵)   (x→0)
Pr(P>1−ε) ~ 4√2·√ε/π,    Pr(R_5>1−ε) ~ 20 ε/π            (ε→0).
```

## Proof

For k sign-paired options, the maximum of k absolute cosines has CDF ((2/π)arcsin x)^k, giving the paired formulas. Let F,f be the arcsine CDF and density. For m independent options, the half-range CDF is
```
m ∫_(−1)^1 f(t)[F(min(1,t+2x))−F(t)]^(m−1) dt
```
by choosing which sample is the minimum. For the small-radius asymptotic with m>2, configurations that touch both sides of zero have probability O(x^m), since the full range is at most 2x. By symmetry take the contribution near the left endpoint and double it. In its minimum integral put t=−1+2xu. The leading factors are f(t)dt∼√x du/(π√u) and F(t+2x)−F(t)∼(2√x/π)(√(u+1)−√u). On the negative half away from the short zero-crossing interval, f(−1+s) is bounded by a constant times s^−1/2; thus the resulting rescaled integrand is dominated by a constant times u^−1/2(√(u+1)−√u)^(m−1), integrable for m>2. The asymptotic coefficient is
```
m·2^m /π^m · ∫_0^∞ u^−1/2 (√(u+1)−√u)^(m−1) du
 = 2^(m+1)(m−1)/((m−2)π^m).
```
The integral is 1/(m−2)+1/m via u=sinh²v.

For the upper tail set min=−1+s, max=1−t. The half-range exceeds 1−ε exactly for s+t<2ε. The min/max density equals m(m−1)f(−1+s)f(1−t)[F(1−t)−F(−1+s)]^(m−2); uniformly in that triangle this is asymptotic to m(m−1)/(2π²√(st)). Integrating gives m(m−1)ε/π. Substitute m=5 for the stated constants.

The comparison refers only to the displayed local alias lists, not all realizations of each signature or any global rank distribution.
