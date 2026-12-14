# Weak-bias Gilbreath precision has different thresholds on the two sides

The [explicit precision bound](https://github.com/eliottcassidy2000/abstract-structures/blob/68f50b86e4d70c6597f1ee58f84cdb1c414e5f95/abstract-concepts/gilbreath-clock-precision-and-asymmetric-bias-endpoints.md) gives a uniform small window of divided-bit bias. In the scaling c=a/r (fixed nonzero real a, lag s=2^r), there is a full limiting singular-value profile. For the s-lag Hankel witness A_c with entries 1−c^K after dividing out the gate, it is

    σ_min(A_(a/r)) / |a/r| = max(0, min(1+a, 1−a/2)) + O_a(1/r).

Thus a bias-sized least singular value survives exactly on the limiting open interval −1<a<2. Outside, this says that the scaled least singular value tends to zero, not that the finite matrix is singular. The statistical gate loss remains separate.

## Doubling-map proof

At nontrivial Mth roots z, M=2s, the relevant Fourier coefficient of c^K is (c+z^s) B(c,z) where B=Σ_(n<s)c^(2^popcount(n)) z^n. The weight-zero term is c and the weight-one terms are c² Σ_(i<r)z^(2^i). Grouping higher weights and using 2^j−1≥j+1 for j≥2 gives, uniformly in z on the unit circle,

    B(c,z)/c = 1 + (a/r) Σ_(i<r) z^(2^i) + O_a(1/r).

Indeed the remainder is bounded by |c|[(1+|c|)^r−1−r|c|]. The extra factor |c+z^s| is 1+O_a(1/r). The trivial Fourier mode is ≥M(1−|c|) and does not enter the minimum for large r.

Write x_i=Re(z^(2^i)), so x_(i+1)=2x_i²−1. The exact identity

    x_i+1/2 + (x_(i+1)−x_i)/3 = (2/3)(x_i+1/2)^2

gives Σ_(i<r)x_i≥−r/2−2/3, while every x_i≤1. Taking real parts proves the desired lower bound inside the interval; outside use zero.

For the upper bound every v∈[−1/2,1] is approximable by the complex average r^(-1)Σ_(i<r)z^(2^i) to O(1/r) on the dyadic grid. Choose the binary expansion of arg(z)/(2π) with h initial zeros and then alternating bits, truncating at r+1 digits. Before the switching point, distance to angle zero has geometrically summable error; after the switch the distance to the alternating orbit of 1/3 and 2/3 also has geometrically summable error (now measured from the terminal truncation). The imaginary parts of that alternating orbit cancel in pairs. The resulting average is (h−(r−h)/2)/r+O(1/r); round h to the nearest suitable integer. At the pure zero endpoint use z=exp(2πi/M), which is nontrivial and has average 1+O(1/r). Choose v to minimize |1+av|. This gives the claimed expression and error.

Direct FFT spot-checks were made at r=8,12,16 against six bias constants. This is a model statement, not a certificate about primes. Conceptual bridge: the extremal positive-side accuracy is set by the period-two doubling orbit, whereas the negative side is set by a near-fixed point. A generic triangle-inequality bound forgets that asymmetry.
