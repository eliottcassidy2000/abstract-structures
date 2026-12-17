# The negative-parity switch is unique for large blocks

[The two-configuration theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/0d384e9509a8022d876592251d0802d70736702c/abstract-concepts/negative-parity-block-exact-fixed-energy-two-configurations.md) reduces the negative parity envelope to equal weights versus one zero. For all sufficiently large block lengths m, there is exactly one positive switch. In the equal-weight tilt x=√(S/m), it lies at

    x_m = (2/3) log m + O(m^(-1/3)).

Thus the total tilted energy at the switch is asymptotic to (4/9)m(log m)^2. No uniqueness claim for the remaining finite block lengths is made here.

Put c=√(m/(m−1)) and compare the logarithms by writing their difference (equal minus one-zero) as A−B, where

    A=m log cosh x − (m−1) log cosh(cx),
    B=−log(1−tanh(x)^m).

Let G=log cosh x. Concavity in the squared argument and convexity in the unsquared argument give respectively

    G−x tanh x/2 ≤ A ≤ G−x tanh x/(1+c).

The lower bound is strictly positive for x>0 by strict concavity and G(0)=0, behaves like x^4/12 at zero, and diverges like x/2. For 0<x≤1, B≪x^4 tanh(1)^(m−4), so there is no switch in that range for large m. For 1≤x≤(1/2)log m, monotonicity bounds B by an absolute constant, and the lower bound for A diverges. On the leftover compact interval 1≤x≤C, B→0 uniformly, so A−B stays positive on this whole middle range.

For x≥(1/2)log m set t=e^(−2x)≤1/m. Since z=tanh x=(1−t)/(1+t), the exact identity 1−z^m=(1−z)Σ_(j<m) z^j gives

    B=2x−log(2m)+O(mt).

Indeed the geometric sum divided by m lies between z^(m−1) and 1, whose logarithms differ by O(mt). The bounds on A give

    A−B = log m − (3/2)x + O(x/m + (1+x)t + mt).

In this range the last two terms are bounded. Thus any zero must satisfy |x−(2/3)log m|=O(1), since the x/m term can be absorbed in the linear coefficient. A zero exists by the sign difference at small x and as x tends to infinity.

On that bounded-width window, t=O(m^(-4/3)). Direct differentiation gives A'=m(tanh x−c^(-1)tanh(cx))=1/2+O(1/m+mt). Also B'=m z^(m−1)(1−z²)/(1−z^m)=2+O(mt), by the same geometric sum and 1+z=2+O(t). Hence A−B is strictly decreasing throughout the entire window for large m; no other zeros are possible. At the root the error in the previous display is O(m^(-1/3)), proving the claimed location.

This is an exact envelope result for random sign blocks with known negative effective parity. It does not transfer their signs to deterministic arithmetic.
