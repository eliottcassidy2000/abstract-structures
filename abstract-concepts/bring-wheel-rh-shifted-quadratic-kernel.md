# Shift the Bring wheel kernel rather than raising its degree

Extend [Hadamard's explicit Bring RH sign test](https://github.com/eliottcassidy2000/math/blob/8e481bceef87bed88bcc03fe77a60fdb0e845197/research/hadamard_gilbreath_quintic_wheel_elliptic_rh_sign_test_20261214.md). Use its same good-prime wheel-decoded traces a_p. Then RH for L(50.a3,s) is equivalent to eventual nonnegativity of

    S(X) = sum_(5<p<=X) a_p log(p) (X/p)^(15/16) (log(X/p))²/2.

Only a quadratic logarithm is required. The change is to put the pole just left of the critical line: the Mellin transform is D(s)/(s−15/16)^3, where D(s)=sum a_p log(p)/p^s.

Under RH shift from Re(s)>3/2 to a fixed line strictly between 15/16 and 1, for instance 31/32. No pole of the kernel is crossed. The prime-power explicit formula has residues −X^rho/(rho−15/16)^3 and an error o(X) by the logarithmic derivative bound on the fixed line and the cubic denominator. The prime-square term contributes −X/(2(1−15/16)^3)+o(X): convolve its cumulative −t/2+o(t) from the linked proof with the new kernel, whose transform at 1 is (1−15/16)^−3. Higher powers and finitely many omitted primes remain o(X) after smoothing: their raw cumulative absolute weights are O(X^(5/6) log^2 X), and the kernel exponent is 15/16<1.

The linked proof gives |Im rho|>1/4 and sum |rho|^−2<11, under RH. With g=1/16, gamma=Im rho, and |rho|²=1+gamma², bound

    g³ sum |rho−15/16|^−3
    <= g³ sum |rho|^−2 · sup_(t>=1/4) (1+t²)/t³
    < 11 · 68/4096 < 1/2.

The prime-only positive bias strictly dominates every zero contribution.

Conversely, the Mellin singularity argument is unchanged: the kernel has no poles or zeros in Re(s)>1 and is positive on the real axis there. An off-line zero forces a singularity right of 1, whereas the rightmost real singularity required by eventual positivity cannot be a pole of strictly negative residue. The functional equation handles zeros to the left. This is a sign criterion, not a proof that the sign holds.
