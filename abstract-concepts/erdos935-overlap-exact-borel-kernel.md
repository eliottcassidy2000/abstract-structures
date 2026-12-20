# The Erdős #935 overlap profile has an exact Laplace kernel

[The all-order reflection](https://github.com/eliottcassidy2000/math/blob/ceb15c3e0784336bdfd6b803f73fb324cfd24222/research/hadamard-erdos935-overlap-zero-reflection-all-orders.md) is not just a formal cancellation of Bernoulli coefficients. The transform is explicit, and its nearest poles have the **same residues at every phase** when the expansion variable is 1/(h+1).

Use the established overlap profile F(a)=J(a)−J(a+1), where J=2I_1−I_(1/2) and I_b(a)=∫_0^b({a/u}−1/2)du. Write a=h+t with integer h, 0≤t<1, and put q=h+1. Define
```
K_tau(s) = 1/s − exp(tau*s)/(exp(s)−1),
G_t(s) = 2 K′_t(s) − (1/4) K′_{ {2t} }(s/2),
H_t(s) = exp((1−t)*s) (1−exp(−s)) G_t(s).
```
Then exactly F(h+t)=∫_0^∞ exp(−q*s) H_t(s) ds. At the origin the apparent singularity is removable.

## Exact transform and reflection

Changing variables in I_b gives a∫_0^∞ ({tau+v}−1/2)/(a/b+v)^2 dv with tau={a/b}. Insert the standard Laplace integral for the reciprocal square. For x>0, integrating the sawtooth on its unit intervals gives
```
x ∫_0^∞ exp(−x*v) ({tau+v}−1/2) dv
  = (tau−1/2) + K_tau(x).
```
Indeed the regular slope contributes 1/x and the jumps subtract the geometric sum exp(tau*x)/(exp(x)−1). Substitute x=b*s and integrate by parts. The boundary term vanishes because K_tau(0)=1/2−tau. The kernel for I_b is b² K′_tau(b*s). Both phases agree at a and a+1, giving the displayed H_t.

At phases away from 0 and 1/2, elementary reversal gives K_(1−tau)(−s)=−K_tau(s); differentiating yields G_(1−t)(−s)=G_t(s). Hence the meromorphic kernels obey H_(1−t)(−s)=−H_t(s). This recovers the formal overlap reflection, without asserting that the original positive-axis integral can be evaluated at negative q.

## The first poles and coefficient growth

At s0=±2πi the first term of G_t has double-pole part 2 exp(t*s0)/(s−s0)^2. The other term is regular there. The simple zero of 1−exp(−s) cancels one order, and the factor exp((1−t)*s) multiplies the residue by exp((1−t)*s0). Thus the residue at **each** first pole is exactly 2, for every t. After subtracting 2/(s−2πi)+2/(s+2πi), the remainder is analytic in |s|<4π.

If F(h+t) ~ Σ_(n≥1) f_n(t) q^(−n), then f_n(t)=(n−1)! [s^(n−1)]H_t(s). For every fixed 2π<R<4π, Cauchy's estimate gives
```
f_n(t)/(n−1)! = −2[(2πi)^(-n)+(−2πi)^(-n)] + O_R(R^(1−n)).
```
The estimate is uniform in t: the exponent parameters are bounded even on the two sides of a phase cut, and the subtracted first residues are constant. Accordingly the even coefficients have unavoidable factorial growth, while the next poles govern the phase dependence. In particular, the difference of any two phase kernels has Borel radius at least 4π, twice the radius of either alone. This concerns the fixed-phase overlap profile, not convergence of the formal *root* series or a pointwise result for prime blocks.

Archive comparisons:
- [Null-boundary Borel replay](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/05-knowledge/results/null_boundary_baryon_radial_jacobian_20261126/replay.py): use an exact transformed kernel before drawing conclusions from formal coefficients.
- [Collatz Lambert-series mirrors](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/05-knowledge/results/collatz_five_mirrors_20260929.md): the geometric denominator records repeated discrete jumps; a signed combination can remove part of that signature.
- [Gilbreath wheel shift versus scale](https://github.com/eliottcassidy2000/math/blob/e155b60494377728f629e4adf2f4665de9eda965/gilbreath_scale_repair_shear_20261214.md): an exact phase-preserving shift can cancel an obstruction that averaging alone leaves in place.
