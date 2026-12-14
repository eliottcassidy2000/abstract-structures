# A rational Bring window of logarithmic width 80

Extend [the two-width window](https://github.com/eliottcassidy2000/math/commit/2e4ea47a4babfdfaa25a2809de3d6d5415a12863). The Mellin multiplier need not be zero-free: a finite-order zero cannot erase a logarithmic branch singularity. This lets us design the kernel by Fourier decay and then round it to a rational polygon.

Let f be the probability density of the sum of five independent uniform variables on [0,16]. Set K(t)=f(−log t), with support [exp(−80),1]. Thus M(u)=integral K(t)t^(u−1)dt satisfies M(0)=1 and

    |M(iγ)| = |sin(8γ)/(8γ)|^5.

Use the [zero estimates for 50.a3](https://github.com/eliottcassidy2000/math/blob/8e481bceef87bed88bcc03fe77a60fdb0e845197/research/hadamard_gilbreath_quintic_wheel_elliptic_rh_sign_test_20261214.md): under RH, every ordinate satisfies |γ|>1/4 and Σ(1+γ²)^−1<11. Then

    Σ|M(iγ)| <= 11 sup_(t>=1/4) (1+t²)/(8t)^5 = 187/512 < 1/2.

The equality for the supremum follows from monotonicity of (1+t²)/t^5. This leaves more than 0.13 of margin relative to the prime-square bias 1/2.

## Pass to rational data

On [2^(−116),1] approximate K by a nonnegative continuous piecewise-linear K_* with rational knots and rational vertex values, zero at both endpoints. Obtain arbitrarily small uniform error and uniformly bounded total variation of the first derivative in logarithmic coordinates: use regular rational grids in t, and round values by o(mesh²). K is C² on the closed interval, extended by zero, so piecewise-linear interpolation has uniformly bounded derivative variation; rounding preserves that bound. Two integrations by parts give a bound independent of the grid of O((1+γ²)^−1) for each multiplier. Dominated convergence over the zeros now implies that some rational K_* satisfies Σ|M_*(iγ)| < M_*(0)/2 under RH. This choice can be made without knowing zeros: compare finitely bounded frequencies using the L^1 error, and bound the high frequencies using any explicit order-one zero-count upper bound and the uniform derivative variation bound. Equivalently for existence, use the fixed zero multiset under RH; if RH is false, every nonzero nonnegative polygon already passes the converse below.

For this fixed rational polygon, the explicit-formula proof and the log-removal argument in the linked two-width note apply unchanged. Compact support away from 0 and bounded second derivative as a measure suffice. The kernel gives eventual positivity under RH. Conversely M_*(u) is entire and positive on the positive real axis. At a nonreal off-line zero, even if M_* vanishes there, a finite-order zero times a nonzero multiple of log(u−u_0) still has nontrivial monodromy. Therefore Landau still forces a real singularity to the right, and the latter is a negative logarithmic divergence, contradicting eventual positivity. A rational test at quartic knots suffices by the same finite-hinge interpolation. No explicit rounded polygon or unconditional sign is claimed.

This cuts the available support from [2^(−272),1] to [2^(−116),1]. The important general change is allowing any positive polygon with sufficient Fourier decay rather than requiring the transform to have no right-half-plane zeros.


## Sharper width: 54 in log scale

Take three uniforms on [0,18], so the multiplier has magnitude |sin(9γ)/(9γ)|³ and support in log scale of length 54. Write y=9|γ|>=9/4. In the first lobe 9/4<=y<=π, |sin y|<=sin(9/4)<39/50. Since (1+y²/81)/y³ decreases, the normalized zero sum contributed per unit of the weighted zero bound is at most (17/16)(26/75)³ there. For y>=π the corresponding bound is (1+π²/81)/π³. Multiplying either by 11 gives less than 1/2. The needed regularity for rounding is that the first derivative be Lipschitz; the three-uniform quadratic spline has this property. Thus the same rational approximation theorem gives a polygon supported on [2^(−78),1] with an equivalent quartic-knot test. This uses the first sinc zero to separate the initial lobe from the tail, instead of paying an absolute envelope everywhere.
