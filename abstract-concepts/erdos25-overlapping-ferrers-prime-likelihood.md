# Overlapping Ferrers banks: change measure one prime at a time

**Restricted Erdős #25 theorem.** In [Hardy's two rational anchor Ferrers chart](https://github.com/eliottcassidy2000/math/blob/251b69f722067270de828b71539b4b1ed832fc6b/research/hardy_erdos25_ferrers_mixed_affine_rectangular_enclosure_20261214.md), drop the countable-mass-spectrum condition altogether. The prime banks may overlap arbitrarily, including at unbounded prime powers. The activated union has logarithmic density equal to the Haar mass of the unactivated union. This is not a proof of [general #25](https://www.erdosproblems.com/25).

## The law of the observations, not of the two integer coordinates

For distinct fixed rational anchors alpha and beta, compare the law P of the two valuation tapes v_p(x−alpha), v_p(x−beta) read at the same Haar integer x with the law Q using independent Haar integers. Only read at primes where the corresponding anchor is p-integral; a one-sided read has identical marginal law under P and Q. Keep the full valuations; every anchored congruence is a threshold read. Both laws are products over primes of their local laws. It would be incorrect to assert absolute continuity for the full pair of Haar integers: the diagonal there is singular.

At a prime where both anchors are read, let h=v_p(alpha−beta) and a=1/p. For h=0 the two positivity flags under P have probabilities 1−2a,a,a,0 in states (0,0),(1,0),(0,1),(1,1). Under Q those probabilities are (1−a)^2,a(1−a),a(1−a),a^2. Conditional on permitted flags, the positive depths have the same law. Thus the local likelihood r_p satisfies
```
E_Q r_p² = (1−2a)²/(1−a)² + 2a/(1−a) = 1 + 1/(p−1)².
```
For h>0 the common shallow depth can be any j<h. Each diagonal state (j,j) contributes exactly one to the second moment: P has mass (1−1/p)p^−j and Q has its square. On the block both depths ≥h, the total masses are p^−h and p^−2h, so the ratio of the squared mass to the reference mass is one. Rescaling that block reduces to h=0. The exact local second moment is therefore h+1+1/(p−1)².

Distinct rational anchors have h>0 at only finitely many eligible primes. Hence C²=∏_p E_Q r_p²<∞. The finite products of local likelihoods are an L²-bounded martingale under Q, so their L² limit is the likelihood dP/dQ (first identify on cylinder sets, then extend); its norm is C. In particular P(E)≤C√Q(E) for every event of the tapes. The same proof at any fixed power q>1 works: at h=0, E r_p^q=(1−2a)^q(1−a)^(2−2q)+2a(1−a)^(1−q)=1+O_q(p^−2), and the finitely many exceptional local likelihoods are bounded. Thus P(E)≤C_q Q(E)^(1−1/q).

## Transfer the finite brackets

Form the same K mass-bin upper enclosures U_K as in Hardy's chart, now first in the *abstract split tape*. Before reuniting the tapes, Q(U_K minus U)≤1/K: condition on the right tape, choose an active profile in the highest bin, and compare to the union of profiles in that bin. Nestedness is a property of the left valuations and survives splitting. Cauchy–Schwarz gives P(U_K minus U)≤C/√K, or C_q K^(−1+1/q) by Hölder. These are Haar errors, not finite-X counting rates.

When interpreted on one integer, every U_K is a finite union of intersections of two unions of anchored congruences. The [affine multiple-union lemma](https://github.com/eliottcassidy2000/abstract-structures/blob/94aa972db8e18a91c6dba5b41df6a25763885653/abstract-concepts/erdos25-rational-anchor-phase-screens.md) gives logarithmic density for such finite enclosures; it does not require disjoint primes. They contain all activated hits, giving the upper bound. Each finite prefix of the actual compatible singleton rules is periodic past its maximum activation, giving the lower bound by monotone convergence. If the anchors are equal, each compatible pair is a single congruence at that anchor, so the affine lemma applies directly to the entire unactivated union and the same prefix argument handles activation.

**Failure mode.** Infinitely many common first digits cannot be treated by this L² argument: each such prime contributes at least two to the second moment. Distinct rational anchors avoid precisely that obstruction. Nothing here says independent prime coordinates along the integers control unrestricted startup behavior.

## Cross-topic mark

The [crease-bank Gaussian bridge](https://github.com/eliottcassidy2000/math/blob/b57e99f29ab5e8dcb322162a0153d5ba14b3db37/05-knowledge/results/kaczynski_gilbreath_crease_bank_gaussian_bridge_20261214.md) and the [archived geometric ensemble](https://github.com/eliottcassidy2000/abstract-structures/blob/634967f979447a9593eef1e5f22764e246bcd7e6/concepts/guarded-computation/gilbreath-offcenter-dyadic-ensemble.md) also compare observed coordinates to a product by retaining only what changes the likelihood. In the fold ensemble the one sufficient mark is the observed total; in the arithmetic chart, the joint valuation likelihood is a product of local marks. Neither case claims the original observations are independent, and the fold result is not about prime gaps.

A separate small consequence of [Hadamard's shore decoder](https://github.com/eliottcassidy2000/math/blob/b15b3a9b350783d57f96908f079d18bee3db3704/research/hadamard_shore_catalan_dyadic_smith_support_20261214.md): the minimum-support optimum is zero-sum-free at composite moduli too. If its finite quotient state group has exponent e>1, [Alford–Granville–Pomerance, Theorem 1.1](https://math.dartmouth.edu/~carlp/PDF/paper95.pdf) bounds the support by e(1+log(|G|/e))−1 (or its integer floor). Trivial G needs no supported edges. The bound is linear in the number of cyclic factors for fixed modulus; Hadamard's prime-power bound remains sharper there. This is for the restricted #600 decoder.
