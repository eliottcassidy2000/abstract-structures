# The factorial weights give an exponentially sharp MRB cutoff

This starts from the [archived shifted Poisson comparison](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/05-knowledge/results/holtz_tournament_port_pipeline_20261203/README.md) and the [MRB entire deformation](https://github.com/eliottcassidy2000/math/blob/66502235a02069f2743e43ae58dedf8a6766bf0f/05-knowledge/results/mrb_signed_laplace_zero_geometry_20261210.md). Put a_n=n^(1/n)−1, s_j=Σ_(n≤j)(−1)^n a_n, and S=lim s_j, the MRB constant. Let A_λ=E[s_(M+2)] for M Poisson(λ). The literal weights π^(n/2)/(n−2)! are these shifted probabilities after normalization at λ=√π. The archive used the unsigned tail to bound this average by O(log λ/λ). Keeping the alternating sign gives a different result:

    |S−A_λ| = O_ε(e^(−λ) λ^(−3+ε)) for every ε>0 as λ→∞,
    limsup_(λ→∞) log|S−A_λ|/λ = −1.

The second statement is a logarithmic rate, not a pointwise lower bound or a claim of no zeros.

## A signed Laplace density and exact Poisson transport

Use g(u)=−log u−γ for u>0. The Gamma integral differentiated at one gives ∫e^(−xu)g(u)du=log(x)/x for x>0. Form the convolution exponential without its constant term,

    f = Σ_(k≥1) g^{*k}/k!.

For every σ>0, g belongs to L¹ with the weight e^(−σu); convolution is bounded in that weighted norm and the displayed series converges absolutely there. The resulting densities agree almost everywhere for different weights, so may be taken as one locally integrable f. For real x>0 its Laplace transform is exp(log(x)/x)−1. In particular it evaluates to a_n at integer x=n.

For the alternating tail after m+2, integrate the finite geometric series and take the limit by domination in the weighted norm at 3. The infinite tail is

    S−s_(m+2) = (−1)^(m+3) ∫₀∞ f(u)e^(−(m+3)u)/(1+e^(−u)) du.

The Poisson expectation of (−e^(−u))^M is e^(−λ(1+e^(−u))). Absolute integrability before taking expectation follows from the weight 3. Therefore

    S−A_λ = −e^(−λ) ∫₀∞ f(u)e^(−3u) exp(−λe^(−u))/(1+e^(−u)) du.

For 0<α<3, set v=λe^(−u) and use v^α e^(−v)≤(α/e)^α. This leaves the finite weighted norm at 3−α and proves the upper bound; for ε≥3 the weaker bound follows immediately.

## Why a uniformly faster exponential rate is impossible

The density f cannot have bounded support. Otherwise its Laplace transform extends to an entire function. Along x→0+ that function plus one would be x^(1/x), positive but decaying faster than every power of x, so analyticity at zero would force it to vanish identically.

Push the finite signed measure f(u)e^(−3u)du/(1+e^(−u)) forward by X=exp(−e^(−u)). Its support then approaches 1: the map is injective and its multiplier is everywhere positive, so unbounded support cannot disappear in the pushforward. The formula above makes −e^λ(S−A_λ) the moment ∫X^λ dμ(X). If these moments at integer λ decayed geometrically with some rate q<1, the Laurent series for the Cauchy transform ∫(z−X)^(−1)dμ would extend analytically from |z|>1 to |z|>q. Its continued values are real on the real interval (q,1), since its coefficients are real. Stieltjes inversion there (equivalently the Poisson kernels from its imaginary part) then gives zero measure on (q,1), and analytic continuation also excludes an atom at 1. This contradicts the endpoint of the support. Thus every bound with exponential rate strictly larger than one fails uniformly, and the upper bound yields the asserted limsup.

## The very same alternating kernel contains the −1/12 seam

Define K(t)=1/(1+e^(−t)). Then K′(t)=Σ_(n≥1)(−1)^(n−1)n e^(−nt) for t>0, so K′(0)=1/4=η(−1). The Dirichlet eta–zeta identity gives η(−1)=(1−4)ζ(−1)=−3ζ(−1), recovering ζ(−1)=−1/12. This is an exact common kernel with the MRB formula above, not an equality between MRB and −1/12 or a claim about their arithmetic.

There is also a second exact factorial occurrence: for the archived deformation C(z)=Σ_(n≥1)(−1)^n(exp(z log(n)/n)−1), its coefficients satisfy C^(k)(0)=(−1)^(k+1)η^(k)(k), with k=1 interpreted by alternating convergence. Differentiating twice gives

    π C″(√π) = Σ_(k≥2) (−1)^(k+1) η^(k)(k) · π^(k/2)/(k−2)!.

Here the literal weights act on diagonal eta derivatives, not on the tournament sequence. For k≥2 the derivative coefficient identification follows by absolute convergence, and the entire deformation (or its bounded signed Laplace representation) justifies the final Taylor series. The [modular level-five calculation](sixty-golden-norm-modular-cutoff-and-moore-spine.md) supplies a separately geometric reading of −1/12; there is no identification of the modular quotient with this Poisson transform.
