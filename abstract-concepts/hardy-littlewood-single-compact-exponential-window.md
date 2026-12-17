# One compact exponential window detects the twin deficit

A single flat log window has [blind frequencies](https://github.com/eliottcassidy2000/math/blob/d85ab97d08f86b4c85351f5dfd9cce938c984d8a/research/heraclitus-twin-triangle-deficit-two-log-windows-pell-recovery.md), while the [single overflow kernel](https://github.com/eliottcassidy2000/math/blob/f3072703f7c073a53ee9483a035d0b96d57361fa/research/gilbreath-overflow-optimal-noisy-inverse-and-single-twin-window.md) has no blind frequency but uses an infinite future and two derivatives. An exponential taper removes both of those costs. It gives one **finite backward window** and square-root, rather than cube-root, recovery.

Let A(X) count twins and V(X)=2C₂∫₂ˣ du/log²u. Set f(t)=A(eᵗ)/V(eᵗ)−1 for t≥t₀. Fix H>0 and test just
```
G(t) = ∫_(t−H)^t exp(s−t) f(s) ds.
```
This is a weighted twin-count test on [e^(-H)X,X], and G(t)→0 is equivalent to the Hardy–Littlewood triangle-deficit bound. Its multiplier at frequency ω is (1−exp(−H−iωH))/(1+iω); the numerator has modulus at least 1−e^(−H), so there is no blind log harmonic.

## Quantitative recovery from a finite history

Choose an integer J≥1 such that t−JH−1≥t₀. Let ε=sup |G(u)| for t−JH−1≤u≤t+1, and let B bound |f| on [t−JH−1,t−JH+1]. If ε and e^(−JH)B are small, then
```
|f(t)| ≪_H sqrt(ε) + e^(−JH)B .
```
For the actual count a trivial bound gives B≪1+t², enough to make the last term vanish with J of order log t. The board's normalized deficit is consequently O_H(ε+e^(−2JH)B²+1/V(eᵗ)²) in this small-error regime.

To prove the recovery, differentiate in distributions:
`(D+1)G(t)=f(t)−e^(−H)f(t−H)`.
Iterate the delay identity J times. For either interval of length δ≤1 adjoining t, integrate this identity. Each shifted (D+1)G contributes at most (2+δ)ε, and the geometric weights sum to a constant depending only on H. The final delay contributes at most δe^(−JH)B. Thus the absolute mean of f on each short interval is at most O_H(ε/δ)+e^(−JH)B. Since A is nondecreasing and log V(eᵗ) has bounded derivative eventually, the forward mean of 1+f is at least e^(−O(δ))(1+f(t)), while the backward mean is at most e^(O(δ))(1+f(t)). These sandwich f(t) to O_H(δ+ε/δ+e^(−JH)B). Take δ=√ε, with a limit as δ→0 if ε=0. The normalized board estimate follows by squaring the normalized discrepancy and absorbing the floor error. For the asymptotic implication choose J≈3 log(t)/H, so the whole required history still tends to infinity; f→0 implies G→0 by the finite integration range.

The derivative loss of one, and hence the square-root modulus over monotone count models, is sharp for this observable. For f(t)=(c/ω)cos(ωt) with c>0 small, V(eᵗ)(1+f(t)) is eventually an increasing count model with derivative with respect to X below one, uniformly for ω≥1. The observations have size O_H(ω⁻²) while the discrepancy has peaks of size c/ω. Rounding the count down at integer X and making it a step function changes the normalized values on a late fixed or finite marked history by O(1/V) and does not affect the example when the history is taken sufficiently late. This concerns synthetic counts, not a counterexample among primes.

The exponential window is an equivalent open arithmetic estimate, not a proof that the weighted twin discrepancy tends to zero. Its gain is to retain a single compact observation shape with an explicitly invertible delay and a better stability exponent.
