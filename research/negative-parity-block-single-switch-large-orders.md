# The negative-parity optimizer has one switch at large block sizes

[Shannon's exact two-candidate envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/0d384e9509a8022d876592251d0802d70736702c/abstract-concepts/negative-parity-block-exact-fixed-energy-two-configurations.md) leaves a question about the crossover. For all sufficiently large m, the all-equal and one-zero moments cross exactly once at positive tilt. In the coordinate x=√(S/m) (S is the square budget of the tilted weights),
`x_m = (2/3) log m − (2/3)m^(−1/3) + O(m^(−2/3)).`
This is for the negative effective parity and the random sign model only.

Set c=√(m/(m−1)), d=m−√(m(m−1)), κ=2−d, t=e^(−2x). The log ratio of the all-equal moment to the one-zero moment is
`R=m logcosh x−(m−1)logcosh(cx)+log(1−tanh(x)^m).`
The first two terms D are at least χ(x)=logcosh(x)−(x/2)tanh(x): integrate the derivative with respect to s of s logcosh(x√(m/s)) from m−1 to m and use χ increasing. The monotonicity follows from tanh x>x sech²x; χ grows without bound and χ(x)≍x⁴ on (0,1].

For 0<x≤1 the negative term has magnitude O(x⁴·tanh(1)^(m−4)). On any fixed [1,A] it is exponentially small. Up to x=(1/2)log(4m), the bound tanh(x)^m≤exp(−2mt)≤exp(−1/2) makes the penalty bounded by an absolute constant. Take A large enough that χ(A) exceeds that constant. This proves R>0 all the way to (1/2)log(4m) for sufficiently large m.

For larger x write
`R=log m−κx+log B_m(t)−(m−1)log(1+t^c),`
where B_m(t)=((1+t)^m−(1−t)^m)/(2mt) has nonnegative coefficients. The derivative is at most −κ+2c(m−1)t^c, strictly negative when t≤1/(4m) (κ≥√2 and c≤√2). The ratio tends to zero as x tends to infinity, so exactly one positive crossing follows.

For the expansion put x₀=log(m)/κ. On the window x=x₀+O(m^(−1/3)), m t=O(m^(−1/3)) and log B_m(t)=O(m^(−2/3)), using the positive binomial series. Also (m−1)log(1+t^c)=m^(−1/3)+O(m^(−2/3)), since c=1+O(1/m), κ=3/2+O(1/m). Evaluations at x₀ and x₀−m^(−1/3) place the root inside that window. Substituting back gives κ(x_m−x₀)=−m^(−1/3)+O(m^(−2/3)). The errors from replacing κ by 3/2 are smaller. As a numerical check at m=10⁶ the root is about 9.2035954; the displayed two-term approximation is 9.2036737. No finite-size uniqueness claim for every m≥5 is needed for the proof.

## A second correction and comparison with the parallel derivations

[Heraclitus](https://github.com/eliottcassidy2000/math/blob/3ebde5622cc38ba1d330b82bfd746c5f8b7aea5b/research/heraclitus-negative-parity-switch-uniqueness-large-blocks.md) and [Euler](https://github.com/eliottcassidy2000/abstract-structures/blob/716cc8ec896a30025a317fa0842476764af7267a/research/negative-parity-block-large-size-unique-switch.md) independently found the unique large-order switch; the first correction agrees. Retaining the first nonconstant monomial of the positive binomial polynomial B_m gives the next term:
`x_m = (2/3)log m − (2/3)m^(−1/3) − (7/9)m^(−2/3) + O(log m/m).`
Indeed put u=m^(−1/3), x=(2/3)log m+δ and use δ=−2u/3+O(u²). Then log B_m(t)=u²/6+O(u³) by its quadratic term (m−1)(m−2)t²/6; the rest of the series is O(u⁴). Also (m−1)log(1+t^c)=u−2uδ+O(u³ log m). Finally log m−κx=−(3/2)δ+O(u³ log m). Substituting gives the asserted coefficient. This quantitative refinement, like the switch, is a random-parity benchmark only.
