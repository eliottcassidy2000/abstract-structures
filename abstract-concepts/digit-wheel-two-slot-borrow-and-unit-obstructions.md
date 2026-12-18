# Two-slot digit wheel: an exact borrow screen and a full one-spike classification

[Ramanujan's two-slot formula](https://github.com/eliottcassidy2000/math/blob/5d23e795aa132ccfab1b861cd2965fc9aac0cb6d/research/ramanujan-hardy-littlewood-prime-wheel-incomplete-block-five-exception.md) exhibits the exceptional five-color histogram (3,1,1,1,1) at length seven. Two extensions: a cheap p-adic screen at every length pR+2, and a classification for the family with one abundant color and each other color present exactly once. A fixed suffix only translates the lift labels, so the analysis is unchanged.

Write a_i=pA_i+r_i, 0≤r_i<p, for the color counts. Let T=Σ i a_i mod p and t=T/2 in F_p. Assume all colors are present. For the coefficient associated to the choice j in the first paper, consume one copy at j and one at T−j (two at t when j=t). If a_t=1, this gives a zero coefficient while an off-midpoint pair gives a nonzero one, so balance is impossible. Otherwise all coefficients are nonzero.

## Exact borrow screen

Let J₀=(Σr_i−2)/p and B=J₀+v_p(R!)−Σ_i v_p(A_i!). Define ω_i=1+v_p(A_i) when r_i=0, and ω_i=0 otherwise. Define Ω=1+v_p(A_t) when r_t=0 or 1, and Ω=0 otherwise. Then the exact valuations of the p coefficients in the two-slot Fourier polynomial are:

    B+ω_j+ω_(T−j)   if j≠t,
    B+Ω              if j=t.

Indeed every residue digit that borrows adds one to the quotient of the remaining residue sum by p, and every removed whole p-packet adds v_p(A_i) to the denominator exponent in the [complete-bank valuation theorem](https://github.com/eliottcassidy2000/math/blob/3a5f64118f9adc91e5629b4196bcedc5d4fc070d/research/ramanujan-hardy-littlewood-prime-color-second-wheel-exact-valuation.md). The midpoint consumes two slots in a single color and can borrow at most once. Unequal valuations rule out balance even if every pairing is allowed.

If no pair borrows, the reduced units give a second necessary condition:

    r_j r_(T−j) ≡ r_t(r_t−1) mod p    for every j≠t.

In this case all coefficients share the same base p-power and the same whole-packet factorial factors. Divide their leading units by the common factor (-1)^J₀/∏r_i!; deleting two residues multiplies by the displayed falling-factorial products. This is a screen, not in general a sufficient condition because higher digits can differ.

For example if all off-midpoint counts have the same nonzero residue c with c+2 neither 0 nor 1 mod p, the length identity gives r_t=c+2, and the necessary condition reduces to 3c+2≡0 mod p. At p=3 this is impossible; at p≥5 it leaves just one unborrowed residue profile.

## Complete one-spike family

Let one color have a_0=pR−p+3 copies (rotate to color zero), and every other color have one copy. Then T=0. For p=3 the midpoint has residue zero and its coefficient borrows, while the off-midpoint coefficients do not; hence no balance. For p≥5 all pairings are unborrowed with r_0=3 and other residues 1. The unit test forces 6=1 mod p, hence p=5. For p=5 compute the coefficients exactly:

    C_0=(5R)^2−6·5R,     C_j=−5R for all j≠0.

Here C_j multiplies ζ^j in the two-slot Fourier polynomial. To see the identities, divide the complete-bank group determinant P by x_0^5 and take the formal logarithm in the nonzero color variables. Its degree-l squarefree coefficient on a set of nonzero colors is 5(−1)^(l−1)(l−1)! if the color sum is zero mod 5, and zero otherwise (cyclic-shift trace). In P^R the factor 5 becomes 5R. At j=0 the four distinct colors 1,2,3,4 contribute the four-color logarithm (−6·5R) and the unique split into two opposite pairs ((5R)^2). At j≠0 only the remaining opposite pair contributes. Therefore equality of the coefficients is equivalent to R=1. So the 168-per-lift exception does not recur at any later incomplete block in this whole natural family.

The [mixed Smith-axis comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/4b3240ec1a6aca4187eeec1921104de99018adf6/abstract-concepts/witt-central-jet-double-satellites-exact-cyclic-saving.md) supplies the distinction between matching valuation and matching the higher digits. The [prime-dilation Smith archive](https://github.com/eliottcassidy2000/math/blob/596f0d4397f13815d9c75d7d4996e3d7c6a989fd/05-knowledge/results/prime_dilation_response_20261030/README.md) similarly keeps track of which axes pay the valuation, and the [Lucas47 triad](https://github.com/eliottcassidy2000/math/blob/3301499925c5f0d7aeedc6fd83195d21c68c2cc4/05-knowledge/results/session127_gsma_norm_collapse_20261031/lucas47/README.md) separately motivates testing all subsequent rungs rather than extrapolating from one intersection. These are analogies of method only. This counts integer carriers, not twins.
