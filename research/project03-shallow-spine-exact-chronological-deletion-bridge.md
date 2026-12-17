# An exact chronological sampler for the shallow spine bridge

Use the [finite partition at shrinking depth](https://github.com/eliottcassidy2000/abstract-structures/blob/ac62a3dffb4e24b20913eaa1a03c24c640706495/research/project03-shallow-mark-finite-mass-partition-crossover.md), with 2π² absorbed into time. Suppose mass r>0 and time v>0 remain. Write C(z)=2z+z². Then:

- The next wait W satisfies P(W>w)=exp(−rw) C(r(v−w))/C(rv), for 0≤w≤v.
- With h=v−W, the next piece exhausts the remaining mass with probability 1/(1+2rh+(rh)²/2).
- Otherwise the absolute size a, 0<a<r, has density proportional to 2+h(r−a). After removal the same rules apply at mass r−a and horizon h.

The instantaneous density of smaller removals is 2[2+v(r−a)]/[2+vr] da. Exhaustion has rate 2/[v(2+vr)]. Omitting the exhaustion atom gives the wrong bridge.

## Proof

The insertion intensity of a size-a piece with time mark s is 2 exp(−sa) da ds. Integration to v gives k_v(a)=2(1−exp(−va))/a. The convolution exponential of k_v assigns a unit atom at total zero and has positive-total density H_v(r)=2v+v²r=C(rv)/r. The series converges locally uniformly.

Excluding arrivals up to w replaces each remaining jump weight by exp(−wa) times its shifted weight, paying exp(−wr) on total r. This proves the waiting law. At an arrival w, insertion gives a joint density in w and a proportional to 2 exp(−rw) H_(v−w)(r−a) for a<r. The atom for a=r comes instead from the unit atom at zero and gives density proportional to 2 exp(−rw) in w. Relative to the latter the smaller-piece weight is ∫_0^r H_h(r−a) da=2rh+(rh)²/2. After the insertion the rest has the same bridge law by displacement of the time origin. Finiteness is inherited from the convolution series.

This complements the [exact conditional split at radius d](https://github.com/eliottcassidy2000/math/blob/ed61814400d9009bc887a07ecc94aaabbf73e3a7/research/project03-marked-pd-exact-finite-radius-residual.md): as the residual decreases to zero in that split, the normalized early cloud tends to the finite bridge at total one, by local uniform convergence of the convolution series. Sending v to infinity in the sampler at fixed r instead gives Exp(r) waiting, Beta(1,2) removed fraction, and vanishing terminal atom, recovering the [fixed-depth PD deletion rule](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8dc5634b07b10853a3b124502d5c066788680fa0/sources/project03-marked-spine-exact-residual-semigroup-and-variation.md). A proof for limiting bank models only.
