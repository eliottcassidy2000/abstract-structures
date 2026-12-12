# Reflected error carry in a reciprocal polynomial quotient

- **Carrier:** Laurent polynomials modulo an invertible-constant, conjugate-reciprocal polynomial of degree n.
- **Mark:** The choice of origin and the start M of a consecutive coefficient window in the reciprocal series.
- **Local move:** Truncate the series, pad and reflect the product, then eliminate the shifted quotient. The remaining left side lies below degree n, so its coefficients are controlled by reducing only the known error.
- **Invariant:** On the unit circle the reflected product reads a squared magnitude. In the quotient, a power z^k has norm at most a fixed polynomial in |k| times the largest root radius to |k|, with no root-separation factor.
- **Worked test:** A half-window of size ε yields radius growth R^M−R^(-M) bounded by C(M+n)^(n−1) ε(1+ε). The power at a smallest-modulus root is squared before dividing through by the carry bound. The uniform consequence is log R=O(ε^(1/(n−1))).
- **Obstruction:** Reducing a large power before identifying the squared evaluation loses the factor needed to cancel its growth. This test cannot supply the desired small coefficients for an actual cuspidal representation, and the noise exponent is not asserted sharp.
- **Exact versus analogy:** [Kaprekar's reflected digit-gap image](https://github.com/eliottcassidy2000/math/blob/a8f5a48e65e110d4d945a3d750687c37d18a3d17/05-knowledge/results/chanpak_kaprekar_decimal_20261123/KAPREKAR-IMAGES.md) likewise uses reflection and a low-half window, but uses reduction modulo a radix power to *erase* the high positions rather than bounding their return in a Laurent quotient. There is no identified common dynamics.

[Proof of the noisy test](https://github.com/eliottcassidy2000/math/blob/27fcffa9e17a9595c8698bfd48afe948c23bd7a1/05-knowledge/results/riemann_ramanujan_small_half_windows_without_onset_20261212.md) · [Exact zero-window antecedent](https://github.com/eliottcassidy2000/math/blob/150cf7be0a0939d770d43f8e0d45d30a18397a59/05-knowledge/results/littlewood_ramanujan_half_window_exact_no_onset_20261212.md)
