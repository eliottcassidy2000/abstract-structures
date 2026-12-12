# Generalized Ramanujan: excising a Satake factor without dividing by root separation

Status: open globally; an exact local coefficient filter below.

For a cuspidal automorphic representation of GL_n over a number field with unitary central character, the conjecture asks for temperedness at **every** place. At an unramified finite place, use the normalized Satake multiset α₁,…,α_n. The local criterion is R=max |α_i|=1: all |α_i| are then one, since their product has modulus one. Neither archimedean places nor ramified representations reduce to the coefficient test below without additional work.

## Read the proof mechanism

In [Blomer–Brumley, §§1.2–1.3 and Theorem 2](https://annals.math.princeton.edu/wp-content/uploads/annals-v174-n1-p18-p.pdf), the methods do not simply drop unwanted terms from a signed Dirichlet series. Squared ray conditions are chosen so the singled-out coefficient survives every modulus while other terms have few witness moduli. Character detection, the twisted functional equation and hyper-Kloosterman bounds give the opposing bound. The real-place weight comes from inverse Mellin data; over fields with many units, archimedean information prevents a naive residue condition from becoming empty. Symmetric-square convergence is a stated hypothesis of their general Theorem 2. Its explicit bounds are partial, not temperedness.

## Exact local lemma: no root separation needed

Write H(z)=Σ_{m≥0}h_m z^m=∏_i(1−α_i z)^(−1). For any marked index i, multiply by the other n−1 factors. Coefficient comparison, with h_j=0 for negative j, gives

    α_i^m = Σ_{j=0}^{n−1} (−1)^j e_j(α with index i deleted) h_(m−j).

This is valid with repeated Satake parameters. Fix an i of maximal modulus R. The absolute elementary-symmetric coefficients are bounded by binom(n−1,j)R^j, so at least one coefficient of every n-consecutive window satisfies

    max_{0≤j<n} |h_(m−j)| / R^(m−j) ≥ 2^(1−n).

Consequently if a window ending at m≥n−1 satisfies |h_s|≤A(m+1)^D throughout, then

    (m−n+1) log R ≤ (n−1)log 2 + log A + D log(m+1).

The local conductor or root spacing does not enter this inequality. If arbitrarily far n-consecutive windows have a fixed polynomial envelope, R=1. Tempered parameters conversely give |h_m|≤binom(m+n−1,n−1). Exact arithmetic replay checked the identity and boundaries on four root lists, including a repeated parameter.

**Negative control.** Let n=2r and take packets Rζ_r^j and R^(−1)ζ_r^j, with R>1. This reciprocal toy Satake multiset has determinant of modulus one, but h_m=0 unless r divides m. Sparse samples can therefore completely miss an off-circle radius. No global automorphic realization is asserted. For unrestricted products a single off-circle root-of-unity packet already gives n−1 consecutive zeros and shows that n is the smallest universal width in that wider class.

**Archive bridge.** The [S192 fixed-apex tensor flag](https://github.com/eliottcassidy2000/math/blob/e3857ec8eccd142d69ce9a94904c9adf24025fcd/00-navigation/S192.md) distinguishes visible growth from a polynomial Jordan contribution; the [S159 rational transfer and FRACTRAN](https://github.com/eliottcassidy2000/math/blob/e3857ec8eccd142d69ce9a94904c9adf24025fcd/00-navigation/S159.md) keeps the entire denominator, not one scalar sample. The useful shared operation is exact factor excision followed by a bounded readout. The next arithmetic obligation is to produce near-subexponential control uniformly across whole local windows, for example on a signed but amplifiable family of coefficients. The elementary lemma does not supply global analytic estimates or a functorial lift.
