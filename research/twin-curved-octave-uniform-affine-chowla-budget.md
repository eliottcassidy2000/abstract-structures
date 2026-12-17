# A uniform affine Chowla estimate on long determinant-two rays suffices

The [curved full-octave reader](https://github.com/eliottcassidy2000/math/blob/de86bad4759eebcfd08c6d03a0ac9f5f29a88199/research/gauss-twin-curved-full-octave-mobius-root-reader.md) makes the residual one signed weighted Möbius sum per complementary product q=uv. Here is a sufficient input in the classical affine-form language, which makes explicit the shortest orbit length where cancellation is needed.

Assume Dirichlet GRH and choose θ with 37/38<θ<1. The reader can be supported on q≤X^θ; the curved support and two short factors can be retained. Every ordered coprime odd pair (u,v) in that support determines a single residue class of odd n modulo 2uv, with at least X^(1−θ)/2−1 points on (X,2X]. Parametrize this progression as n=n_*+2uv j starting from its first hit in the octave. The two Möbius arguments are then the marked affine forms

    ℓ_0(j)=n_*/u + 2v j,   ℓ_2(j)=(n_*+2)/v + 2u j.

Their cross determinant is −4 in the convention 2uℓ_0−2vℓ_2; nonproportionality is uniform even though the coefficients and offsets are not fixed. The forms are primitive: for example gcd(n_*/u,v)=1 since n_*≡−2 mod v and v is odd, and n_*/u is odd.

A sufficient input is a uniform estimate for just these rays, of the form

    |Σ_(0≤j<T) μ(ℓ_0(j)) μ(ℓ_2(j))|
       ≪_ε T^(1−σ) (uv)^ε

for some fixed σ>0 and every ε>0, with T the number of starts on the octave. This is not the fixed-affine-form or logarithmically averaged Chowla theorem. In fact no power saving is necessary: a uniform o(T/(log T)^4) on the same rays also suffices.

**Proof.** Take absolute values on the individual marked rays, stronger than the pooled hypothesis of the reader. The smooth weights are bounded and fixed over the octave, and T≍X/q uniformly in this range. The total pending weighted determinant sum is bounded in the power-saving case by

    log² X · X^(1−σ) Σ_(q≤X^θ) τ(q) q^(σ+ε−1)
    ≪ log³ X · X^(1−σ(1−θ)+θε).

Choose ε<σ(1−θ)/(2θ), giving o(X). For the logarithmic version, log T≍_θ log X throughout. The harmonic count of ordered pairs is at most Σ_(q≤X^θ) τ(q)/q≪log² X. This costs log² X and the arithmetic weight costs another log² X; uniform little-o therefore suffices without any extra fixed logarithmic saving. An unsigned per-ray estimate need not be optimal, since the original reader permits cancellation across the roots of q. Even so, there are no single-point rays left at this cutoff.

This translates the triangular bound to one explicit open uniform affine correlation, and keeps the determinant, the marked root and the scale of the shortest progression visible. It assumes neither individual prime-tuple asymptotics nor prime Elliott–Halberstam. The needed uniform correlation is not proved here.
