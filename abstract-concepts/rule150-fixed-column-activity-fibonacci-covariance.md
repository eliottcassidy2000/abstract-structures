# Fibonacci polynomials give the intrinsic Rule 150 spectral activity

For a finite seed at a fixed site, use the [Rule 90 terminal offsets E](https://github.com/eliottcassidy2000/abstract-structures/blob/ec2b34bf010fa7ea5036200ddc856a3bbcc52389/abstract-concepts/rule90-fixed-column-stern-terminal-shell.md#every-finite-seed-a-classification-of-eventually-periodic-columns), and the [Rule 150 lane law](https://github.com/eliottcassidy2000/abstract-structures/blob/911e29366dc57b59f529cf9ae803ae676867d233/abstract-concepts/rule150-fixed-column-period-doubling-density.md). Let P be a sufficiently large dyadic lane scale. Reflect the activity mask B within its block by putting b=P−1−v. Then its polynomial over F₂ is

    J(z)=Σ_v B_(P−1−v) z^v = XOR_(d∈E) (1+z)^(d−1).

Indeed P−d is a submask of P−1−v iff v is a submask of d−1. In particular the nonconstant-lane count M=wt(J) is independent of the chosen large scale P. It is the intrinsic integer controlling the [high-frequency power](https://github.com/eliottcassidy2000/abstract-structures/blob/08f61e36fec9ee417e7dd52c58feed38d8c4ef70/abstract-concepts/rule150-fixed-column-dyadic-spectrum-energy.md): at every sufficiently high exact denominator 2^D the total power is 2M/(9·2^D).

## A second dictionary for the singleton

At distance x, J(z)=F_x(1+z), where F₀(y)=0, F₁(y)=1 and F_(x+1)(y)=yF_x(y)+F_(x−1)(y) in F₂[y]. The hyperbinary representation of x−1 from a lit offset assigns d−1 the bits with hyperbinary digit exactly one. Thus the same polynomial before substituting y=1+z is the generating polynomial of hyperbinary representations weighted by y raised to that bit mask. The least digit is forced to be one if x−1 is odd; if it is even it can be zero or two (if nonnegative). This gives exactly the doubling identities

    F_(2m)(y)=y F_m(y²),
    F_(2m+1)(y)=F_(m+1)(y²)+F_m(y²),

which also follow inductively from the Fibonacci recurrence in characteristic two and the bases F₀,F₁. Hence for a general finite seed J is the XOR of F_x(1+z) for odd reflected distances x. For example x=2^a gives J=(1+z)^(2^a−1) and M=2^a; x=3·2^a gives J=z^(2^(a+1))(1+z)^(2^a−1) and M=2^a. The Stern count of Rule 90 offsets and the Rule 150 spectral activity are different invariants of the same hyperbinary catalog.

## An exact recurrence-distance law

For any shift m with v₂(m)≥log₂P, the time density on which the trace differs from its shift by m is

    (2M/3)·2^(−v₂(m)).

Indeed the shift preserves every lane. In active lanes the disagreement probability is the same as for g(q) and g(q+m/P). If d=v₂(m/P), the two valuations agree whenever q+1 is not divisible by 2^d. On the remaining event of probability 2^−d, exactly one valuation equals d; the excess J≥1 of the larger valuation is geometric with P(J=j)=2^−j. It is odd with probability 2/3. Averaging across the M active lanes proves the formula. Thus the very same integer M governs the high spectral levels and the mismatch under shifts with a large dyadic valuation. All statements are for the additive public-seed model only.

## Exact activity averaged over a dyadic bank of distances

For the singleton put M_x=wt(F_x(1+z)). If f_j denotes the ordinary integer Fibonacci sequence (f_0=0 and f_1=1), then

    Σ_(0≤x<2^n) M_x = 2^(n−1)(f_(n+2)−1),     n≥0.

Thus the exact average activity of a uniformly chosen distance in the bank is (f_(n+2)−1)/2. At every common high denominator 2^D, the mean column power is (f_(n+2)−1)/(9·2^D). For comparison, the corresponding mean number of Rule 90 lit offsets is (3^n−1)/2^(n+1), by summing Stern's elementary recurrence on this same half-open bank. The two means therefore grow at different rates, φ^n versus (3/2)^n.

The weight computation needs three coordinates, not just the two individual weights. Write (A_x,B_x,C_x) for the weights of F_x(1+z), F_(x+1)(1+z), and their XOR. The doubling identities and disjoint even/odd degrees give the exact updates

    (A_(2x), B_(2x), C_(2x))     = (2A_x, C_x, A_x+B_x),
    (A_(2x+1), B_(2x+1), C_(2x+1)) = (C_x, 2B_x, A_x+B_x).

For example in the first update the XOR of the two polynomials has even part F_(x+1)(1+z²) and odd part zF_x(1+z²). On summing over the bank, the difference of the B and A totals doubles each round from 1. If S_n and T_n are the totals of A+B and C, then (S_(n+1),T_(n+1))=(2S_n+2T_n,2S_n), with S_0=T_0=1. Therefore S_n=2^n f_(n+2); subtracting the difference gives the stated result. This uses the three-coordinate register of polynomial supports, not an identification between the operators in the time and distance directions.

## Second moment: the relative spread grows

The dyadic mean above does not describe the spread of activity across distances. For a uniformly sampled x<2^n,

    E[M_x²] ∼ c (λ/2)^n,  c>0,
    λ = 5.350261741… is the largest root of λ³−6λ²−4λ+40=0.

In particular Var(M_x)/(E M_x)^2 grows like a positive constant times (λ/(2φ²))^n; this base exceeds one. The same relative dispersion holds for the high-level spectral power at a common denominator.

For the exact second moment sum the four quadratic coordinates (A²+B², AB, C(A+B), C²) over the dyadic bank and call the vector (S,U,V,W). The two first-moment updates give the transfer

    (S′,U′,V′,W′) = (4S+2W, 2V, 2S+4U+2V, 2S+4U).

Its initial vector is (1,0,1,1), and the total B²−A² multiplies by four at each step, starting at 1. Hence the exact sum of M_x² is (S_n−4^n)/2. The displayed nonnegative matrix is irreducible with a self-loop and has characteristic polynomial λ(λ³−6λ²−4λ+40); Perron–Frobenius gives positive leading multiplier. Substituting 2φ²=3+√5 into the cubic gives 16−8√5<0, so the Perron root is strictly larger. This constitutes an exact finite transfer and leading asymptotic; it does not identify the typical rather than mean growth of the individual column weights.
