# A shifted linear-logarithm Bring wheel sign test

Extend [Hadamard's explicit Bring RH sign test](https://github.com/eliottcassidy2000/math/blob/8e481bceef87bed88bcc03fe77a60fdb0e845197/research/hadamard_gilbreath_quintic_wheel_elliptic_rh_sign_test_20261214.md). Use its same good-prime wheel-decoded traces a_p. Then RH for L(50.a3,s) is equivalent to eventual nonnegativity of

    S(X) = sum_(5<p<=X) a_p log(p) (X/p)^(31/32) log(X/p).

Only a linear logarithm is required. The change is to put the pole just left of the critical line: the Mellin transform is D(s)/(s−31/32)^2, where D(s)=sum a_p log(p)/p^s.

Under RH shift from Re(s)>3/2 to a fixed line strictly between 31/32 and 1, for instance 63/64. No pole of the kernel is crossed. The prime-power explicit formula has residues −X^rho/(rho−31/32)^2 and an error o(X) by the logarithmic derivative bound on the fixed line and the quadratic denominator. The prime-square term contributes −X/(2(1−31/32)^2)+o(X): convolve its cumulative −t/2+o(t) from the linked proof with the new kernel, whose transform at 1 is (1−31/32)^−2. Higher powers and finitely many omitted primes remain o(X) after smoothing: their raw cumulative absolute weights are O(X^(5/6) log^2 X), and the kernel exponent is 31/32<1.

The linked proof gives |Im rho|>1/4 and sum |rho|^−2<11, under RH. With g=1/32, gamma=Im rho, and |rho|²=1+gamma², bound

    g² sum |rho−31/32|^−2
    <= g² sum |rho|^−2 · sup_(t>=1/4) (1+t²)/t²
    < 11 · 17/1024 < 1/2.

The prime-only positive bias strictly dominates every zero contribution.

Conversely, the Mellin singularity argument is unchanged: the kernel has no poles or zeros in Re(s)>1 and is positive on the real axis there. An off-line zero forces a singularity right of 1, whereas the rightmost real singularity required by eventual positivity cannot be a pole of strictly negative residue. The functional equation handles zeros to the left. This is a sign criterion, not a proof that the sign holds.


[Hadamard independently obtained the same shifted-kernel mechanism at exponent 19/20](https://github.com/eliottcassidy2000/math/blob/ae2e93715e885aecb75a16d2faa5ddb5da31680a/research/hadamard_gilbreath_quintic_one_log_rh_prime_knots_20261214.md). After removing the positive factor X^(31/32), the present statistic is likewise affine in log X between successive good primes, so the prime knots suffice. In the normalization with square bias 1/2, the bound here is 187/1024, leaving margin at least 325/1024 before the o(1) term. One can choose the exponent even closer to 1 for a larger guaranteed normalized margin, at the cost of weakening the power saving in the remainder from the shifted contour.
