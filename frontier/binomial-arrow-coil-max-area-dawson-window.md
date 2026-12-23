# The largest binomial arrow coil is in a shrinking angle window

Give the kth edge of the binomial coil the vector binom(n,k) exp(ikθ) for k=0,…,n, and close by its chord. Let A_n(θ) denote the oriented area, not the summed absolute areas of components. The fixed-angle area law misses the maximizing window. Put C_n=binom(2n,n). Then for α≥0,

    A_n(α/√n)/(C_n√n) → ½ D(α/2),
    D(x)=exp(−x²) ∫_0^x exp(u²) du.

The convergence is locally uniform. Every global maximizer on [0,π] has √n θ_n→2x*, where x*>0 uniquely solves 2x*D(x*)=1. In particular the maximal area is asymptotic to C_n√n/(4x*), also 4^n/(4√π x*). Numerically 2x*≈1.84828, and 1/(4x*)≈0.27052. The maximizing angle is neither a fixed triangular nor a fixed pentagonal turn.

## Proof

Summing the imaginary parts of cross-products of successive directed edges and applying Vandermonde gives 2A_n/C_n=Σ_{h=1}^n w_{n,h} sin(hθ), with

    w_{n,h}=∏_{j=1}^h (n−j+1)/(n+j).

For h/√n in a fixed compact interval, log w_{n,h}=−h²/n+o(1) uniformly, by expanding the logarithm. Globally log w_{n,h}≤−Σ(2j−1)/(n+j)≤−h²/(2n). Dominated Riemann sums give the locally uniform limit ½∫_0^∞ exp(−t²) sin(αt) dt. If I(α) denotes the integral without the half, integration by parts gives I'(α)=½−α I(α)/2 and I(0)=0. Thus I(α)=D(α/2).

Since w_{n,h} decreases, Abel summation and the geometric partial-sum bound give |2A_n/C_n|≤1/sin(θ/2) for 0<θ≤π. Consequently |A_n/(C_n√n)|≤π/(2√n θ). This rules out escape of scaled maximizers to infinity; local uniform convergence and a positive test angle rule out escape to zero. The function D starts with D'=1, is positive for x>0, and tends to zero by integration by parts on the sine integral. Hence it has a critical point. The identity D'=1−2xD gives D''=−2D<0 at every critical point, so there is only one. All limiting maximizers are therefore the same, and evaluating there gives the claimed maximal area.

Numerical checks in the scaled window (n, √nθ, normalized area): (25,1.83396,.269571), (400,1.84737,.270462), (6400,1.84822,.270518). These are numerical illustrations, not used in the proof.

Archive cross-checks: [polygonal antidiagonals](https://github.com/eliottcassidy2000/math/blob/778d26dd6a34172823ecf23507c481896879aa8d/05-knowledge/results/collatz_coincidence_atlas_20260927.md) organize the pairs by lag; the [Petersen pentagon and pentagram](https://github.com/eliottcassidy2000/math/blob/778d26dd6a34172823ecf23507c481896879aa8d/04-computation/double_five_pentagon.py) illustrate the distinction between turn and winding; the [opposite-side chord run](https://github.com/eliottcassidy2000/math/blob/778d26dd6a34172823ecf23507c481896879aa8d/research/chord-palindrome-opposite-side-geometric-doubling-run.md) is a contrasting endpoint statistic. No statement about the Gauss circle problem or Collatz.
