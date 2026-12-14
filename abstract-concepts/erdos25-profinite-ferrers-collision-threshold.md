# Profinite Ferrers banks: the reciprocal collision threshold

Extends the [two-rational-anchor likelihood proof](https://github.com/eliottcassidy2000/abstract-structures/blob/fbff47c159b988479838739dcaf68e68f45c7640/abstract-concepts/erdos25-overlapping-ferrers-prime-likelihood.md) in a different direction from the [sharp rational-anchor modulus of continuity](https://github.com/eliottcassidy2000/abstract-structures/blob/bfe9068c2926fc279780883a34a91c67a046ad88/abstract-concepts/erdos25-overlapping-anchor-sharp-likelihood.md). This concerns valuation-tape absolute continuity, not independence of entire profinite coordinates.

## Exact tape theorem

Fix finitely many profinite anchors, each read on its own subset of primes. At each eligible p read v_p(x−alpha_p). Let P use the same Haar x for every tape and Q use independent Haar points for different tapes. Both are products over p. Call p a collision if two anchors read there have equal mod-p residues. Then
```
P is absolutely continuous with respect to Q  iff  Σ_(collision p) 1/p < ∞.
```
In the divergent case P and Q are mutually singular.

**Upper direction.** If j≤k anchors are read at p and all first residues are distinct, at most one tape is positive under P. The one-positive mass for each tape is 1/p under P and p⁻¹(1−p⁻¹)^(j−1) under Q, and conditional on this event its full positive depth has the same law. The Q mass of two or more positive flags is O_k(p⁻²), and the change of the all-zero mass is O_k(p⁻²) as well. Thus local TV is O_k(p⁻²). At a collision prime, both laws put all but at most k/p of their mass at the common all-zero state, so local TV is at most k/p. At every prime the local law P_p is absolutely continuous with respect to Q_p, since depth is almost surely finite and every tuple of nonnegative depths has positive Q_p mass. This includes identical p-adic anchors and unbounded coincident depths.

If the reciprocal collision sum is finite, maximal coupling independently beyond a finite set F implies that the TV distance from P to P_F⊗Q_outside-F is at most the sum of local TV outside F, tending to zero. Each such hybrid law is absolutely continuous with respect to Q, hence so is P. In particular this proves vanishing bracket errors without requiring an L² likelihood.

**Lower direction.** Some fixed pair has divergent reciprocal sum over the primes where it collides. Under P the forbidden flag (positive, zero) never appears there. Under Q these independent flags occur at those primes with probability p⁻¹(1−p⁻¹), whose sum diverges. Almost surely at least one occurs, proving singularity. This does not produce an arithmetic density counterexample.

## Apply without losing startup

For two profinite anchored Ferrers banks, assume the reciprocal collision condition and that each marginal bank satisfies the [rational-anchor phase-screen hypotheses](https://github.com/eliottcassidy2000/abstract-structures/blob/94aa972db8e18a91c6dba5b41df6a25763885653/abstract-concepts/erdos25-rational-anchor-phase-screens.md) for its anchored cylinders. It is enough that each marginal subunion, **with its own factor activation**, has logarithmic density equal to Haar. The activated union of compatible physical singleton rules therefore has logarithmic density equal to Haar, with no countable-spectrum restriction.

Indeed, bin by Haar profile masses as in the rational proof, which gives Q upper error at most 1/K for the unactivated abstract Ferrers bracket. Absolute continuity transfers this to P error o(1). Implement the finite bracket on the integers using factor-activated left and right marginal unions. A physical rule starts at its lcm, so both factor conditions are then activated. The integer bracket therefore contains every actual hit. Each activated marginal admits approximation from within by a finite periodic family with arbitrarily small limiting harmonic error: subtract the finite prefix density from the full marginal density. Hence their finite intersections and unions, in particular the integer bracket, have logarithmic density equal to the Haar mass of their unactivated counterparts. Activated physical prefixes give the opposite bound. This argument would not be justified by replacing the marginal density theorem with a claim about their unactivated sets of integers.

**Infinite-collision example.** Read both tapes at all primes. Take alpha=0 and beta=1 except on an infinite sparse prime set S of convergent reciprocal sum, where beta_p=0. Both sides meet the phase-screen test (on S, use the class 0 modulo p, and for fixed p use deeper 0 classes). The transfer works even though the squared-likelihood norm is infinite: at each p in S equal positive depths have joint mass equal to their marginal rather than its square, and summing their local second-moment contributions diverges. If S instead has divergent reciprocal sum, the exact tape obstruction is singularity, not a deduction about #25.
