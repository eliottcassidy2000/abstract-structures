# Exact cusp and second-order decay of the macroscopic overlap profile

[Shannon's Erdős #935 overlap profile](https://github.com/eliottcassidy2000/math/blob/375b2702ff04e75cdcd442d091ba7db49e4d9a6d/research/shannon-erdos935-overlap-sublinear-and-macroscopic-profile.md) is
     
    F(a) = (2I₁(a)−I₁/₂(a))−(2I₁(a+1)−I₁/₂(a+1)),
    I_b(a) = ∫₀^b ({a/u}−1/2) du.

On [1,2], its maximum is uniquely at a=3/2 and is **positive**:

    F(3/2) = γ−37/24+(3/2)log(4/3)+(5/2)log(5/4)
           = 0.02493098519…

The half-integer start therefore has more overlap than the separate-residue mean, despite the negative corrections at both endpoints. The limiting phase correction at k=X is not monotone in the start. This is a phase statement for the overlap budget, not a resolution of #935.

## Exact floor formula

For r=a/b and N=floor r, integrate from r to N+1 on the first unit cell after substituting t=a/u, and sum integer cells afterward. This yields

    I_b(a) = a(H_N−log r−γ+1)−b(N+1/2).

Integer boundaries give the same value by continuity. Away from the half-integers,

    F'(a) = log(1+1/a) − 2/(floor a+1)
            + 1/(floor(2a)+1) + 1/(floor(2a)+2),
    F''(a) = −1/(a(a+1)).

On (1,3/2), the derivative is log(1+1/a)−5/12 and stays positive. On (3/2,2), it is log(1+1/a)−11/20 and stays negative. For example 2(x−1)/(x+1)<log x<(x−1/x)/2 at x=5/3 gives 5/12<log(5/3)<11/20. Evaluating the floor formula at 3/2 gives the claimed maximum. This is the continuous analogue of keeping the marked k-boundary rather than averaging it away in the [Gilbreath grid-lock archive](https://github.com/eliottcassidy2000/math/blob/9c1a9d5c2d556bcd8bda5ed34f0da5d6f512d93f/research/gilbreath-marked-starts-universal-grid-lock.md); no claim about prime adjacency follows from the analogy.

## Sublinear tail: the phase cancels to one higher order

With periodic Bernoulli polynomials B_j, integrating by parts using their successive bounded primitives gives, uniformly in phase for fixed b,

    I_b(a) = −b² B₂({a/b})/(2a) − b³ B₃({a/b})/(3a²) + O(a⁻³).

In the difference a versus a+1, both b=1 and b=1/2 preserve the phase exactly, because 1/b is integer. Consequently

    F(a) = [−B₂({a})+(1/8) B₂({2a})]/a² + O(a⁻³).

Thus the deterministic profile is O(a⁻²), not merely O(a⁻¹), and the new exponent is sharp. Along integers the scaled coefficient tends to −7/48; along half-integers it tends to 5/48. The expansion is for the profile function. Applying it to finite k when a diverges needs a remainder estimate of matching size in the prime-number-theorem comparison.
