# Brownian parity wall: exact block bias and fluctuations

For the continuous switching score W on a Brownian block of duration T and variance rate v>0, [the diffusive-block transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/96b4e12a5efc056111a55a280c39993fbf1290fd/abstract-concepts/gilbreath-diffusive-block-invariance-transfer.md) required only E W=vT/2+O(1). Its exact finite-block profile is
```
E W = vT/2 + 1/3 − (2/π²) Σ_(j≥1) exp(−vπ²j²T/2)/j².
```
Thus the startup term is positive, increases from zero to 1/3, and converges exponentially. The centered score divided by sqrt(T) converges in law to N(0,v/3). These formulas calibrate the Brownian benchmark; they are not assertions about prime blocks.

## Switching, reflection, and the telescope

Continuous time retains the free initial and terminal sign convention. Pending best scores for final signs + and − are allowed to switch at price two. Their difference divided by two is the input's two-sided Skorokhod reflection Y on [−1,1]; their average increases by exactly the sum K of the two nonnegative boundary regulators. One way to verify this is to begin with a polygonal input. Over a monotone mesh cell the endpoint optimizer places a switch at a mesh boundary (or eliminates coincident switches). The two-score update is then precisely clipping the difference and paying the overflow into the mean. For continuous input use continuity of the switching functional and of the two-sided Skorokhod map under piecewise linear approximation: the clamped state converges uniformly, and its regulator sum converges because the score minus the absolute terminal state does. Hence W=K+|Y_T|.

For Brownian input sqrt(v) B, write dY=sqrt(v)dB+dK_-−dK_+, where the minus-wall regulator increases only at −1 and the plus-wall regulator only at +1. Itô's formula for Y² gives, with Y_0=0,
```
W = vT/2 + sqrt(v) ∫_0^T Y_s dB_s + g(Y_T),  g(y)=|y|−y²/2.
```
The last term lies in [0,1/2]. This is also a finite-time tail estimate: since the martingale's quadratic variation is at most vT, the exponential martingale gives
`P(|W−vT/2| ≥ 1/2+t) ≤ 2 exp(−t²/(2vT))`.
Its ergodic quadratic variation divided by T tends to v/3, since the invariant law for reflecting Brownian motion is uniform and the mean of y² there is 1/3. The continuous martingale CLT yields the stated variance. In particular fluctuations of the normalized block reward are order T^(−1/2), while the exact mean bias is order T^(−1).

## Recover the exact finite mean by harmonic analysis

For reflecting Brownian motion use the [Neumann heat semigroup or the folded-line construction](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/0BBF5D88EE8E91E408CA420B4CAAA73E/S0027763000014872a.pdf/boundary_conditions_for_the_heat_equation_in_a_severaldimensional_region.pdf). The continuous even function g has an absolutely convergent cosine expansion on [−1,1], with constant coefficient 1/3 and coefficient −2/(π²j²) on cos(jπy). This follows by two integrations by parts on [0,1]: g'(1)=0, g'(0+)=1, and g''=−1 away from zero. Each mode is a Neumann eigenfunction with decay exp(−vπ²j²T/2) and initial value 1. Taking expectations in the telescope gives the displayed series.

In the earlier block comparison, weak convergence alone allows rare slabs carrying extra reward. This exact profile specifies what the reference distribution contributes; it does not rule out the rare slab excess in a deterministic tape.
