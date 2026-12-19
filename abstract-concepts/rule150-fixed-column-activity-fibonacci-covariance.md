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
