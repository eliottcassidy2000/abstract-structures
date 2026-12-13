# Airy rejection floor: the first negative lobe controls the sharp tail

Take [Fermat's Airy shoulder scaling function](https://github.com/eliottcassidy2000/math/blob/3ec372cf21df6c4100ae47b08e8c6db64eca94c1/research/fermat_fair_rejection_airy_gaussian_shoulder_20261213.md), which is the normalized rejection limit with signed variance of order N^(2/3):

    L(A)=exp(−A³/3)∫ exp(Ay)|Ai(y)|dy,  A>0.

The signed integral, with Ai instead of |Ai|, gives exactly one. This is a scaling-function statement with N→∞ first.

Let a<0 be the largest zero of Ai and c=Ai'(a)>0; see [DLMF zeros](https://dlmf.nist.gov/9.9) and [Airy's equation](https://dlmf.nist.gov/9.2). Then

    L(A)−1 = 2c A^(−2) exp(−A³/3+aA)
              · [1+a/A²−2/A³+O(A^(−4))],  A→∞.

The exact excess is twice the negative mass. Set z=a−y and factor out exp(−A³/3+aA). The remaining integral is the Laplace transform of 2 max(−Ai(a−z),0) on z≥0. The signs and simple zeros give c>0 and positivity for z just above zero. In particular exp(A³/3−aA)(L(A)−1) is strictly completely monotone (each signed derivative is positive after alternating signs); L itself is strictly decreasing. By Ai''(y)=y Ai(y), near z=0 this density equals 2c[z+a z³/6−z⁴/12+O(z⁵)]. Integrate each term, and bound all z beyond a fixed positive radius exponentially, using boundedness of Ai on the negative axis. This proves the expansion. All subsequent algebraic coefficients follow from J_0=0, J_1=c, J_(j+2)=aJ_j−jJ_(j−1) for the derivatives of −Ai(a−z) at zero.

There is also a sharp localization statement. Under the probability distribution obtained by normalizing the negative Airy mass, A(a−y) tends in total variation to Gamma(shape 2, rate 1), with density s exp(−s) on s>0. After rescaling, the density converges uniformly on compact intervals by the first-order Taylor expansion. The near-zero bound |Ai(a−z)|≤Cz gives domination by C s exp(−s), and the rest of the negative lobes contribute exponentially little after dividing by the leading mass. This identifies the rare sign defect by its first lobe and its distance from the first zero, not just by the size of the original Gaussian window.

The refinement is only for the already established limit L(A). It does not exchange A→∞ with the finite-n limit, and it is unrelated to the original fixed-deadline AMM problem.
