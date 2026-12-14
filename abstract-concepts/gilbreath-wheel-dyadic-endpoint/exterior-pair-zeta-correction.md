# A zeta correction to the two-lift clipping loss

The [sparse shot-noise analysis](https://github.com/eliottcassidy2000/math/commit/721b5a705836f66b2381251310300ef13a7c6f04) and [independent pair calculation](https://github.com/eliottcassidy2000/math/commit/f9ddb62e5051cd53951f0c7d045df2627914333f) give the two-lift constant 1−π²/12. Keeping the variation of the Gaussian pushforward across the outside jump sizes gives the following expansion, including an independent check of the [contemporaneous ζ(3) coefficient](https://github.com/eliottcassidy2000/math/commit/5e07a3c76c1d52846c56e0496db6b77c624a7dd8):
    
    E[(W_out−1)_+]
    = (2λ/t)^2 [ 1−π²/12 − (3−ζ(2)−ζ(3))/t²
                  + (15−4ζ(2)−4ζ(3)−25ζ(4)/8)/t⁴ + O(t^(-6)) ],
    φ(t)=λ→0.

This is the clipping loss **conditional on an empty central interval** (the exterior process is independent of that event). To apply it to the total overlap, multiply by exp(−2λt) and subtract it from the exact central-hit plus uncapped exterior-mean formula. It is distinct from the much larger linear Gaussian-tail corrections.

## Uniform pair reduction at algebraic accuracy

Put δ=2λ/t and L_u=log(1/u). The exterior Lévy measure is δ (1+2 L_u/t²)^(-1/2) du/u on 0<u<1. For any fixed desired order J, retain jumps u≥ε=t^(-2J−2). The number retained is Poisson with mean O(δ log t). With two jumps the payable excess is (u+v−1)_+. Three or more jumps contribute O(δ³ log³ t) in total since the excess is at most the count. Removing the factor exp(−mean) from the two-jump term costs O(δ³ log³ t) as well.

Let B and S be the sums of removed and retained jumps. The lost clipping is at most S B plus the sum of products over pairs of removed jumps. If S≥1 it is B≤SB; if S<1 use the second inclusion–exclusion bound for the union with individual probabilities S and all removed jump sizes. In expectation this error is O(δ² ε). Extending the truncated pair integral back to the square incurs O(δ² ε²): for u<ε it only integrates v>1−u and the excess is at most u. Thus the clipping loss divided by δ² is the full continuous pair integral to every fixed algebraic order in t^(-2). The exponentially small δ only enters the omitted configurations.

## Evaluate the correction

Expand the product of the two Gaussian factors:
    
    (1+2 L_u/t²)^(-1/2)(1+2 L_v/t²)^(-1/2)
    = 1 − (L_u+L_v)/t² + O((L_u+L_v)²/t⁴).

The remainder is integrable against (u+v−1)_+ du dv/(uv), as are all higher logarithmic moments. Uniform Taylor remainder for x≥0 follows from bounded derivatives of (1+x)^(-1/2); use the one-variable expansion along the line (L_u,L_v). The same reasoning gives an all-orders pair rule by multiplying the two binomial series under the pair integral. At first order, symmetry cancels the prefactor 1/2 in front of the sum of the logs. Integrating v first gives the coefficient's magnitude

    ∫_0^1 [ 1 + ((1−u)/u) log(1−u) ] log(1/u) du
    = 1 − ζ(3) + Σ_(k≥1) 1/[k(k+1)²]
    = 3 − ζ(2) − ζ(3).

The sign is negative because the true Gaussian jump measure is less than its leading scale-invariant approximation. At the next order let J(u)=1+((1−u)/u)log(1−u). The product expansion gives two contributions: (3/2)I₂+(1/2)I_cross, with I₂=∫J(u)L_u² du and I_cross=∬(u+v−1)_+ L_u L_v du dv/(uv). The same power series gives I₂=8−2ζ(2)−2ζ(3)−2ζ(4). For the cross term, split u+v−1 and integrate once:

    I_cross = −∫₀¹ log u log²(1−u) du + (1/2)∫₀¹ log u log²(1−u) du/u
            = 6−2ζ(2)−2ζ(3)−ζ(4)/4.

The first integral follows by differentiating the beta function at (1,1). For the second, −∫ log u log²(1−u) du/u=2ζ(3,1)=ζ(4)/2 by the logarithm series and the weight-four shuffle/stuffle identity: shuffling the two words for ζ(2) gives 2ζ(2,2)+4ζ(3,1), while summing their indices gives 2ζ(2,2)+ζ(4). Substitution gives 15−4ζ(2)−4ζ(3)−25ζ(4)/8. Direct midpoint quadratures give the two correction magnitudes about 0.153009 and 0.229777, respectively (exact second magnitude about 0.229776). This is an expansion of the limiting independent-retention model, not an error estimate at finite rank or a statement about primes.
