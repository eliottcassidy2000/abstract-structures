# More paired summands do not make one Pollock center universal

Take an integer-valued cubic F with leading coefficient c>0, and fix s≥1 symmetric pairs and t≥0 slots pinned at the same integer center m. Write b=2s+t. This is the fixed-center slice of the [archived adaptive Pollock charts](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/pollock_adaptive_centers_20261203/README.md), not their entire two-center or independent-singleton construction.

The upper asymptotic density of *all targets* represented by this model, varying m and the pair deviations, is at most
```
log((b+6s)/b)/(18c).
```
This is an upper bound; the rep counts may be still sparser and different centers may overlap. Because b≥2s, it never exceeds log(4)/(18c), even when the fixed number of pairs is made arbitrarily large.

Proof. Every height at center m equals bF(m)+F''(m)k, with k a sum of s squares in the interval [0,s m²]. For large m, F''(m)>0, and each integer k gives at most one height, regardless of how many decompositions it has. Up to X the number at one center is at most one plus min(s m²,(X−bF(m))/F''(m)), if the numerator is nonnegative. Put h=X^(1/3). For m=hu and u bounded away from zero, divide by h² and pass to the Riemann sum, obtaining the integral of min(su²,(1−bc u³)/(6cu)) up to u₁=(bc)^(-1/3). An arbitrarily small neighborhood of zero is controlled by the su² bound. Finitely many initial centers have bounded output; shifts by one at the positive boundary only shrink the set. The crossing is u₀=(c(b+6s))^(-1/3). The integral of su² below u₀ cancels the negative cubic contribution on [u₀,u₁], leaving log(u₁/u₀)/(6c), as claimed.

- The five-tetrahedral stencil (two pairs plus one copy of the center) has upper density log(17/5)/3 ≈ 0.40793.
- The seven-octahedral stencil (three pairs plus one copy of the center) has upper density log(25/7)/12 ≈ 0.10608.

This explains why the [sharp centered square-cap improvement](./pollock-octahedral-moore-residue-and-even-square-cap.md) does not in itself close Pollock, even if it removed all local holes inside each quadratic band. To change coverage one needs a genuine new register, such as an unpaired index independent of the center, or independent controlled pair centers. The [two-pentagon Fibonacci read](./pollock-petersen-two-pentagon-fibonacci-transport.md) is a different restriction: it limits a fixed bank of orbit seeds rather than all symmetric pairs at one center.
