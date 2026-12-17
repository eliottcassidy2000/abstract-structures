# Growing powers convert a near-diagonal budget to a Farey quantizer

**Object.** A fixed positive ratio R>1 and integer roots x,y with xy≤c k², observed through x^k/y^k. Optimize the log aspect. Equal roots are excluded in the 24-tile example by the [reciprocal shape-collision sieve](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/axis-gcd-gap-and-reciprocal-collision-sieve.md).

**Mechanism.** With rho=log R, a competitive pair must have bounded separation h=y−x≤rho sqrt(c)+o(1). The real target is x=h/(exp(rho/k)−1), or h times the common phase k/rho−1/2 plus a small shift. Integer rounding therefore sees distance from that phase to Farey knots with denominator at most floor(rho sqrt(c)). At exact threshold the newly admitted denominator can round only from the allowed side. For rational R the phase is uniformly distributed as integer k varies.

**Preserves and loses.** The limiting law keeps the lengths of all Farey gaps and whether a knot is capped; the mere number of knots is insufficient. This does not compress the fixed-power, varying-budget Pell or Roth problems. See [derivation and boundary law](https://github.com/eliottcassidy2000/math/blob/0cc25a2b85ba220a2f2aa8018937977c21884029/research/ramanujan-mondrian-growing-power-farey-aspect-limit.md).
