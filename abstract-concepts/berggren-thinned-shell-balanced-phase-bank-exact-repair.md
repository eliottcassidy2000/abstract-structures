# Exactly which phase banks repair thinned Berggren shell counts?

In [the rank-one shell code](https://github.com/eliottcassidy2000/math/blob/e6342efa92fee2bba357147f17c5f2640ad6dbd5/research/ramanujan_berggren_rank_one_shell_rotation_bounded_discrepancy.md), a one-parent shell is a visit to a fixed interval of length λ; the shell advances by irrational α. For −3, λ is the fractional part of kα for a nonzero **odd** integer k. [Single-phase thinning](https://github.com/eliottcassidy2000/math/blob/044845a780115bd52f21985b181f55795b0c9b35/research/berggren-shell-discrepancy-thinning-and-mean-square.md) retains bounded discrepancy iff q divides k. Here is the exact repair when several residue classes are retained, with arbitrary weights, and a mean-square converse. This is a shell-index result, not a height-cutoff or rational tree-edge result.

## Exact bank rule on the −3 twist

Fix a positive integer stride q and real weights w_j for 0≤j<q (a phase subset is the 0/1 case). In block n query phase j at x+(nq+j)α and sum the weights of one-parent results. Subtract λ times the total queried weight in each block. The discrepancy over arbitrarily many blocks, uniformly over initial phases, is bounded **if and only if**
\[
w_j=w_{j+k}\quad\text{in }\mathbb Z/q.
\]
Consequently a nonempty unweighted bank must be a union of entire +k cycles. Its minimum size is q/gcd(q,|k|); the cheapest repair with some mandatory phases is their closure under +k. In particular **no proper bank repairs a dyadic stride** on −3, because k is odd. As a toy example if q=6 and k=3, phases 0 and 3 suffice, whereas 0 and 1 fail. This example does not assert k=3 for the actual twist.

### Bounded side: cancellation on the marked phase circle

Translate the interval to [0,λ) and let B(x) be the fractional part. Then its mean-subtracted indicator is B(x−kα)−B(x). Write β=qα. For each j reduce j−k to its representative i in 0,…,q−1, so j−k=i+q m_j. With phase-cycle weights invariant, the bank function is
\[
\sum_j w_j[B(x+iα+m_jβ)-B(x+iα)].
\]
Each term telescopes on summing blocks, with magnitude at most |m_j| since B is bounded between zero and one. All m_j have the same weak sign and their weighted sum is \(-k\sum w_j/q\). For nonnegative weights this bounds the block discrepancy by \(|k|\sum w_j/q\), or \(|k|/\gcd(q,|k|)\) for a single unweighted phase cycle. Open/closed endpoint choices affect at most the two shell visits to interval endpoints. The calculation amounts to division of the finite Laurent polynomial \((z^{-k}-1)\sum_j w_j z^j\) by \(z^q-1\).

### Unbounded side: a finite missed phase causes infinitely many Fourier obstructions

If the cycle condition fails, the numerator polynomial does not vanish at some q-th root \(\zeta=\exp(2\pi i h/q)\), necessarily \(\zeta\ne1\). Put \(F(x)=\sum_j w_j(1_I(x+jα)-λ)\). At Fourier index l≠0 its coefficient is, up to an irrelevant common phase, \((1-z^{-k})\sum_j w_jz^j/(2\pi i l)\), with \(z=\exp(2\pi i lα)\).

There are infinitely many positive indices l for which z tends to ζ and \(l\|lβ\|\) stays bounded. For a direct construction take two consecutive convergents \(p_r/d_r,p_{r-1}/d_{r-1}\) of β. Their numerator gcd is one. Choose 0≤a,b<q with \(a p_r+b p_{r-1}\equiv h\pmod q\). Set \(l=a d_r+b d_{r-1}\) and \(m=a p_r+b p_{r-1}\). Then \(lβ-m=O_q(1/d_r)\) and \(l=O_q(d_r)\). At least one coefficient is nonzero, and both denominators tend to infinity, so l tends to infinity; take distinct l. Because m has the required congruence, \(z\to ζ\).

Along these indices \(|\widehat F(l)/(1-\exp(2\pi i lβ))|\) is bounded away from zero: the finite numerator tends to a nonzero value and \(l|1-\exp(2\pi i lβ)|\) is bounded above. Hence the squared transfer coefficients have divergent sum. Parseval on block sums, followed first by Cesàro averaging in length for each finite frequency list, shows that the length-averaged starting-phase mean square tends to infinity. It is not just one unlucky starting phase. In fact no fixed initial phase can have bounded partial sums: translating to another point on its dense positive β-orbit bounds sums there by twice that bound; right continuity of each finite block sum then extends it to the full circle.

## Other twists: no positive-mass repair by periodic phases

Suppose a weighted phase bank of nonzero total weight has bounded block discrepancy for a different soluble rank-one twist. Sum its translates by \(jα\) for all j mod q. In each translate, reducing a shifted phase back to 0,…,q−1 only moves it by whole β-blocks, producing bounded endpoint terms. The combined bank therefore equals the full shell bank times the original total weight, up to bounded end corrections. It would force bounded discrepancy of the *unthinned* sequence (a final incomplete block is bounded). The [twist converse](https://github.com/eliottcassidy2000/math/blob/d66efaf05af02ecaadf748b521fb2effae47b77e/research/ramanujan_berggren_rank_one_shell_rotation_bounded_discrepancy.md) excludes this. This part applies to all nonempty nonnegative banks and does not classify zero-total signed weights on other twists.

## Three separate older checks

- [Rule 30 time-necklace half correction](https://github.com/eliottcassidy2000/math/blob/4c8a9bfae1131faf915647363f02a9cd2d0d812b/05-knowledge/results/shannon_rule30_third_image_time_necklace_half_correction_20261211.md): a recorded return shift j lifts a quotient orbit to cycles governed by gcd(d,j); here the endpoint shift k gives the exact finite cycles of phases that must be kept together.
- [Danielewski one-arm determinantal control](https://github.com/eliottcassidy2000/math/blob/4c8a9bfae1131faf915647363f02a9cd2d0d812b/04-computation/jc2_danielewski_one_arm_cubic_control_thm3975.py): the saturated minor is a joint compatibility check rather than a separate coordinate test. Our exact division by \(z^q-1\) is the compatibility check; a matching total number of phases is not enough.
- [Covering-min Farey rung](https://github.com/eliottcassidy2000/math/blob/4c8a9bfae1131faf915647363f02a9cd2d0d812b/05-knowledge/hypotheses/HYP-3732-covering-min-farey-rung-geometry-invariant.md): the clean finite determinant identity marks adjacent convergents. Here adjacent convergents supply the exact numerator congruence which a generic unmarked good approximation would not guarantee. No covering-min hypothesis is needed.
