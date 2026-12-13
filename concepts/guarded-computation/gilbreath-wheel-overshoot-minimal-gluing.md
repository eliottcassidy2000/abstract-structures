# Keep the chart exact; transport only the overshoot

Use the [reserve-free local-window theorem](https://github.com/eliottcassidy2000/math/commit/2e2fea7f9abc6a4fea3ca08dd0b845ff99660727) and its assumptions (fixed residual-index densities and positive index-two density). Keep any deterministic record B_t whose share of tilted variance tends to θ<1. The complement can be finite. The original joint total-variation obstruction is real, but **the conditional overshoot can be coupled to an independent exponential with vanishing mean transport cost, without editing a single coordinate of the record**. Equivalently, the expected conditional W_1 distance to Exp(1) tends to zero. With arbitrarily small independent smoothing on the overshoot alone, there is also a joint total-variation result.

Let D=tσ, H=t(W_C−E_t W_C), Z=(W_B−E_t W_B)/σ, and let P_t denote tilted probability. For a given record z (with normalized sum Z), define
```
 h_b(z)=D E_t[exp(−H−DZ) 1_{H+DZ>b}], b≥0.
```
The normalization is c_t=E_t h_0→φ_1(0) by the full prefactor. The exact rare-event record law μ_t has density h_0/c_t relative to its tilted law, and its conditional survival Pr(V>b|z) for V=t(W−K'(t)) equals h_b/h_0 on h_0>0. The local-window theorem, applied to v↦exp(−v)1_{v>b}, gives h_b(z)=e^(−b)φ_(1−θ)(−Z)+o(1) uniformly in z for each fixed b. In particular
```
 E_{μ_t}|Pr(V>b|z)−e^(−b)| = E_t|h_b−e^(−b)h_0|/c_t → 0.
```
There is an integrable uniform bound in b: the theorem's uniform length-one concentration says D P_t(H+DZ in [b+j,b+j+1])≤C for all z,b,j and large t. Sum exp(−b−j) over j≥0 to get h_b≤C' exp(−b). Thus dominated convergence integrates the last display over b≥0. In one dimension this integral is exactly E_{μ_t} W_1(Law(V|z),Exp(1)). It supplies a literal joint coupling: keep the observed record and use the same independent uniform variable to draw both the conditional overshoot quantile and the exponential quantile. The exponential is independent of the record. The argument does not presume a density for the conditional overshoot.

For a joint TV readout, add independent uniform [0,ε_t] jitter to V only. Under the above coupling, translated intervals of length ε_t differ in TV by at most |V−E|/ε_t. The jittered independent exponential itself differs from Exp(1) in TV by at most ε_t. Choose ε_t→0 slower than the mean coupling cost (e.g. its square root, with an additional 1/t), to obtain joint TV convergence to μ_t ⊗ Exp(1). One may also use the Gaussian-corrected tilted record law by the cited marginal theorem. No uniform jitter rate is asserted under density existence alone. The unsmoothed joint TV distance can still be exactly one when the complement is finite.

This is a gluing rule about resolution: the residue record stays exact, only the one-dimensional readout needs a vanishing change, and no claim about an actual consecutive-prime packet follows.
