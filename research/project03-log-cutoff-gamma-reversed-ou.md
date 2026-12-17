# Logarithmic cutoff turns the tilted Gamma loads into a reversed OU process

Use the [tilted-interior Poisson field](https://github.com/eliottcassidy2000/abstract-structures/blob/fdd8feba2b725097f281c6172c516ccffc3b1a6d/research/project03-tilted-interior-root-zoom-poisson-field.md) with density 4λ exp(−2λsz) ds dz, where λ=π². Let L_a be its summed jump size beyond s=a. Write X(u)=e^u L_(e^u). Then X is stationary in log-cutoff u, with Gamma(shape 2, rate 2λ) marginals and covariance exp(−|v−u|)/(2λ²). Running **toward smaller cutoffs**, it is an Ornstein–Uhlenbeck process with exponential decay of rate one, fed by a rate-two Poisson clock of independent Exp(2λ) jumps. Running toward larger cutoffs reverses this process, so it is not the same causal description.

Indeed in log position w=log s and local size j=sz, the density is 4λ exp(−2λj) dw dj. This factors into rate two in w and the Exp(2λ) mark law, and
```
X(u)=sum_(w>u) exp(−(w−u)) j_w.
```
Reflection w↦−w makes this the ordinary stationary causal shot-noise representation. In particular for h>0,
```
X(u)=exp(−h) X(u+h)+I_h,
E exp(−v I_h)=[(1+v exp(−h)/(2λ))/(1+v/(2λ))]^2.
```
The innovation I_h, built from u<w≤u+h, is independent of the future X(u+h) and is zero with probability exp(−2h). The transform follows by integrating the exponential-mark Laplace transform along this interval; the covariance follows by multiplying the Gamma variance by exp(−h). This identifies the positive time-reversed jumps and the exact probability of no intervening new jump.

The [marked PD logarithmic clock](https://github.com/eliottcassidy2000/abstract-structures/blob/baa63557054f124b19a30b817120a9f0b4f97622/research/project03-marked-spine-log-poisson-clock-and-late-mass.md) has a shared random mass normalization in its physical coordinate. The clock here is for the previously tilted and separately zoomed interior field; it is exactly rate two without that mass normalization. These are ordered limiting read-bank models, not an interchange of limits or an arithmetic rotation claim.
