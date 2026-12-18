# Selberg prime-window thinning: disjoint Euler supports and a narrower zero strip

**Conditional transfer from a proposed construction; not an independent verification of the Selberg degree claim.** Source: Bodi Shaibat, [Real degrees in the Selberg class, Hexagon v1, §§3–7](https://hexagonmath.org/pdf/2612.03803v1). Prime counts: Guth–Maynard, [New large value estimates for Dirichlet polynomials](https://arxiv.org/abs/2405.20552). We isolate what the prime-sampling method and its fixed-point norm imply, assuming the source proof as indicated below.

## The sampler only needs a fixed fraction in each short cell

Keep the original continuous and atomic measure, including atoms at all the original primes and at the integer 1. In each short prime cell I, replace the sample set by any subset P_I with at least a fixed fraction δ>0 of its original primes. Use the arithmetic mean over P_I as the extension B_δ. Take the fixed-point variables on the selected primes alone and set all other prime coefficients to zero.

- The mean-difference estimate in §4 depends on cell lengths and masses, not on which points were selected: if two points lie in I, Cauchy–Schwarz bounds their difference by the same derivative norm.
- The other, large-input-scale bound uses the mean operator. Its squared norm on a cell is bounded by m(I)/(N'_I min_{p∈P_I} p^(2α)ν(p)), with N'_I=|P_I|; replacing N_I by N'_I costs at most δ^−1 in this estimate. The bound for the basis vector e_p is sqrt(m(I))/N'_I and costs at most δ^−1 before squaring. These are fixed constants, so the strict dyadic exponents are unaffected.
- The cutoff below the first sampling cell, the marked evaluation at 1, and the trace of the transform at integers are unchanged. On the weighted Hilbert space E_δ is still small for sufficiently large M (now allowed to depend on δ); B_δ is still zero at 1, so evaluation there after inverse correction is small.
- The composite estimate in §5 remains valid: extend c by zero off the selected primes and use the unchanged norm and multiplicative weights. No conditional distribution estimate for composites built from the selected set is needed, because the original cell mass is an upper bound.

Thus the §4–6 construction, **if valid**, also constructs a function supported on any such selected prime sampler. In particular color primes in increasing order cyclically in k colors. A contiguous cell contains N_I/k+O(1) primes of each color; for fixed k and M large enough the fraction is at least 1/(2k), simultaneously. This would yield k functions of the same prescribed degree with pairwise disjoint prime supports. Alternatively the v2 of prime rank partitions all primes into countably many positive-frequency classes; for every fixed class the same bounded-discrepancy argument applies, allowing M to depend on the class.

These functions would be algebraically independent over C, not merely pairwise distinct. Each is nonconstant: otherwise its specified gamma completion has a pole at zero. Choose one active prime p_i from each color. In a putative polynomial relation use uniqueness of absolutely convergent Dirichlet coefficients, then formally put all prime variables except the chosen p_i equal to zero. Disjoint support makes F_i specialize to (1−c_i X_i)^−1 with c_i≠0 and separate variables X_i. These rational functions are algebraically independent (an invertible rational change of variables), so the original polynomial was zero. Specialization is coefficientwise in the multiplicative prime-monomial ring; no analytic limit in s is taken.

## The norm retains more than individual coefficient decay

At the §5 fixed point, write the squared dual norm as ∑_{p>Y} |c_p|²/(p^(2α)ν(p)), where ν(p)=ℓ(p)^−3 and ℓ(x)=1+max(0,log x). Cauchy–Schwarz gives

$$
\sum_{p>Y}|c_p|p^{-\sigma}\le \|c\|_*
\left(\sum_{p>Y}\nu(p)p^{-2(\sigma-\alpha)}\right)^{1/2}.
$$

This is finite even on σ=1/2+α, since the inner sum is bounded by ∑_{n≥2}1/(nℓ(n)^3). With the coefficient bound |c_p|≤1, the prime-power logarithm converges uniformly on that closed half-plane by the geometric majorant. Its exponential is nonzero there, and equality with the proposed entire F extends to the boundary by continuity from the domain of absolute convergence. The gamma factor is regular and nonzero there. The functional equation reflects the same bound to the left. Consequently the zeros of the proposed **completion** are strictly inside 1/2−α < Re(s) < 1/2+α. At the paper's worked α=1/10 this is the open strip (2/5,3/5), stronger than the strip from the separate pointwise prime coefficient estimate. Trivial zeros of F from reciprocal gamma are not included. With α arbitrarily close to 1/(2d) from above and M sufficiently large for those choices, this gives half-width arbitrarily close to 1/(2d). It does not prove a critical-line assertion.

The paper is labeled a proposed proof. These are consequences and robustness checks for its stated estimates and construction, not a claim that the existence argument or Selberg degree conjecture has been settled.
