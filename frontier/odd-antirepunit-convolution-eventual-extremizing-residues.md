# Where the odd anti-repunit convolution actually peaks

Let B≥4 be even, r≥1 odd, N=B^r+1 and S=Σ_{i<r}B^i. Let μ be the uniform measure on the binary base-B words of length r in Z/N. Write H=S/2 modulo N (2 is invertible). For every sufficiently large odd m the m-fold convolution has:
- a unique minimum at mH;
- exactly two maxima at mH±NB/[2(B+1)].

The offset is integral because r is odd. The sign reversal explains the contrast with [the exact even-multiplicity central maximum](https://github.com/eliottcassidy2000/math/commit/8f432f1cb60d1d80451e2bae47a7d92140a30c63). The proof below does not give the exact first fold where stabilization starts.

## Frequency gap, with the sign preserved

Center the single-word measure at H. It is now the distribution of (1/2)Σ ε_i B^i for independent uniform signs ε_i, with division by two in Z/N. Negacyclic rotation of the bits shows invariance under ×B, and sign reversal gives invariance under ×(−1). At frequency 1 its Fourier value is **negative**, equal to −ρ where ρ=∏ cos(πB^i/N): taking the integral representative H=(S+N)/2 contributes a factor −1 to the usual real-centered product. Thus every frequency ±B^j has value −ρ.

For completeness the modulus separation follows from the integer carry calculation. Take the centered representatives x_i of jB^i/N, with x_r=−x_0, and carries c_i=Bx_i−x_(i+1). The absolute Fourier value is ∏cos(πx_i); all cosines are positive since N is odd. Let E=(B^r−1)/[(B²−1)(B^r+1)], the squared norm of the single-unit carry response. The norm bound ||c||≤(B+1)||x|| gives cost −log|μ̂(j)|≥3π²/[2(B+1)²] when ||c||²≥3. For two unit carries the single-response anti-shift inner product at distance d is (B^(r−d)−B^d)/[(B²−1)(B^r+1)], from splitting the geometric sum at the seam. Its modulus is <E/B, so cost is at least π²(1−1/B)E. Nonzero single carries are exactly the named leading frequency orbit; zero carries give the trivial frequency. The single cost is ≤9log(2)E since −log cos(πt)/t² increases for 0<t≤1/3. Consequently the remaining moduli are ≤ρ exp(−κE), where κ=π²(1−1/B)−9log2>0; the ≥3 carry bound also exceeds (κ+9log2)E. The elementary monotonicity follows, for example, by differentiating: tan x/x increases on [0,π/2), so integrating x·tan(x)/x gives −log cos(x)≤x tan(x)/2.

By finite-group Fourier inversion, the leading nonconstant term for odd m at centered displacement x is −2ρ^m W(x)/N with W(x)=Σ_{i<r}cos(2πB^i x/N). The remaining terms give pairwise comparison error at most 2ρ^m exp(−mκE).

## Exact leading locations and effective onset

W has a unique maximum at x=0, since the first cosine is one only there. It has exactly two minima:
    x=±NB/[2(B+1)].

Indeed write y_i=1/2−|x_i| for the centered orbit of x/N. Because B is even, the distance of the next iterate to an integer is at most B y_i, so B y_i+y_(i+1)≥1/2. Anti-periodicity closes the y-cycle, giving mean y≥t=1/[2(B+1)]. Now W=−r+Σ f(y_i), with f(y)=1−cos(2πy). The tangent to f at t is a global strict support on [0,1/2], although f is not globally convex. More quantitatively its residual R(y)=f(y)−f(t)−f′(t)(y−t) is ≥π²(y−t)² on [0,1/6], by f″≥2π². On [1/6,1/2] its minimum is at an endpoint (the derivative starts positive or zero and can only cross back once). The first endpoint has residual ≥π²/225 as t≤1/10; the second has residual ≥2−2π²t(1−t)>π²/225, by the standard cosine and sine bounds. Thus equality in the sum holds only if all y_i=t. Since B is even, those two starting phases alternate signs under ×B; odd r makes them legitimate anti-periodic points.

Moreover y_i−t is an integral multiple of 1/N because t is the distance to 1/2 of an actual residue point. The leading value gap off the minimizing pair is ≥1/N², by the tangent residual (N≥5). Its leading gap off the origin in the opposite comparison is at least 1−cos(2π/N)≥8/N². Therefore the stated max/min sets hold whenever m is odd and m>3 log N/(κE). This threshold is explicit, not sharp. For even r the required alternating orbit cannot close; an odd sign defect must be treated separately.

Exact integer convolution controls for B=4,6,8 and r=3 through m=41 first had both announced extremal sets at m=7,11,15 respectively, with no reversion through the tested range. These are finite first-entry observations, not the theorem for every m.

Background: [finite-group Fourier inversion and convolution](https://www.math.stonybrook.edu/~rdhough/my-thesis.pdf#page=46). Archive comparisons: [Hodge projection versus lost tournament labels](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/05-knowledge/results/rank_geometry_metagraph_20261026/information/RESULT.md), [unit-path ring fixed-prime audit](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/04-computation/experiments/unit_path_ring_20261018/audit_G1/REPORT.md), [small Heronian inradius equality cases](https://github.com/eliottcassidy2000/math/blob/7563fdcecdff0dbaca5624ea5be048310314e602/05-knowledge/results/fib_tri_square_prime_heron_mac-mini-2026-06-16-S1.out). This is an extremizer statement for finite digit-mask convolutions, not an occurrence theorem for π. AI-assisted.
