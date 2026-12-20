# Marked multiplicative clocks: persistence versus zero covers

**Kind:** exact local action transfer, cover, and explicit obstruction.

**Carrier and marks.** An odd prime p; a named generator c of C_p; a named automorphism a:c↦c²; and a marked element c^k. The order d of a gives an exponent clock. A Riesel hit asks whether a^n(c^k)=c; the additive obstruction asks whether a^n(c)=c^k. The schedules are reflections of each other. A Riesel covering certificate still needs a separate size or residue guard to exclude equality of a positive additive remainder with the covering prime.

**Persistence.** Realize this clock either in AGL_1(p) or in GL_d(F₂) by field multiplication and squaring. As a subgroup C_p⋊C_d it is centerless, so restrictions of subsequent canonical conjugation maps inject it even in an ambient tower with growing centers. All six clocks from the classical period-24 cover fit in the first stage of the linked divergent tower: four affine anchors and the other two in its GL_4(F₂). This does not require the six subgroups to commute, nor does it imply a periodic orbit of the ambient tower.

**Exact obstruction.** For a rational elliptic curve at a good prime, the local symmetric-power trace at Frobenius exponent j is a geometric sum in z^j with z the Frobenius eigenvalue ratio. When z is torsion its order divides 12, and a geometric sum cannot vanish at z^j=1. Consequently exponent multiples of 12 beat *every* such exact-zero filter, simultaneously for all good primes and positive symmetric powers. This is sharp already using good primes 2 and 3. It prevents borrowing Riesel's all-phase covering argument by replacing divisibility with exact trace vanishing. Local trace values remain inputs to weighted cancellation, not replacements for global degree and height inequalities.

**Sources and replay.** [Constructed covering, tower embedding, and elliptic obstruction](https://github.com/eliottcassidy2000/math/blob/7da5e6044a75baed854c2ba5710f1b802e0a73ce/research/weil-riesel-obstinate-marked-tower-and-frobenius-zero-lock.md). Compare [wheel synchronization](finite-wheel-gap-word-position-lock.md) for a situation where named exact reads retain the phase that a coarse positional quotient can lose.

**Next test.** Look for a weight-sensitive statistic on marked Frobenius traces that actually cancels across primes. The support of exact zeros cannot serve that purpose. Keep the finite transport separate from the analytic estimates and from the independent automorphism-tower cycle question.
