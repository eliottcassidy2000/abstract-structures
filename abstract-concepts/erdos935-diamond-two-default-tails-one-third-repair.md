# Default as a genuine assignment: two tails and a one-third cut

[Finite-bank proof](https://github.com/eliottcassidy2000/math/blob/501195a242f4f7a2ea74f996a8c05866fbb53ba4/research/shannon-erdos935-diamond-finite-bank-two-default-tails.md). For the limiting diamond entropy, a finite maximizing selector bank exists. Retain one normalized positive profile per name and compare its linear log-score with the default score zero. A constant-response endpoint gives strictly negative score for every nonconstant profile. Both endpoints of this response curve approach constants (not necessarily the same constant), hence both tails are default. Analyticity then gives a deterministic finite interval bank, with no assertion that each name is connected.

**Quantitative first-cell repair.** In [Euler's dyadic register](https://github.com/eliottcassidy2000/math/blob/a61a9947eb0c5daed3033d0d88eeb8b30881cf8b/research/euler-erdos935-diamond-nested-dyadic-register.md), keep all cuts except split the first cell \([0,\Delta]\) by sending \([0,a\Delta]\) to the existing default, \(0\le a\le1\). Writing \(r=R(0),s=R'(0)\), its new mean response is \(r+s(1+a)\Delta t/2+O(\Delta^2)\), uniformly. The coefficient contributed by the new named part is
\[
 2J\left(\int_{a\Delta}^\Delta R_v\,dv\right)
 = A(0)\Delta^3(1-a)(1+a)^2/4+O(\Delta^4),
 \qquad A(0)=s^2\operatorname{Var}_\mu(t)/r.
\]
The factor is uniquely maximal at \(a=1/3\). Thus the gain over leaving the first interval intact is \(5A(0)\Delta^3/108+O(\Delta^4)\). At binary depth \(B\), \(\Delta\sim S A(0)^{-1/3}2^{-B}\), so the gain is asymptotic to \(5S^3/(108\cdot8^B)\), with the same number of names. This is a local improvement with every other cut fixed, not the full third-order expansion or an optimal nested design.

The construction is specific to the convention that the outside/default label contributes zero. For an ordinary finite-horizon channel with a scored default its objective must be retained.
