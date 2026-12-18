# Gilbreath aperture: exact last reflections and sharp fragmentation

Let b_0,...,b_(d−1) be nonnegative integer drivers, S their sum, T_j their sum strictly after j, P_j their sum strictly before j, and D_j=b_j−T_j. Let F_j(x) be the state before gate j on initial half-gap x≥0, and F_d(x) the final even half-height. Keep the historical mixed comparison separate, as in the [reverse-aperture atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/9e2fb4fcec84724f0378da411fd3a315b05fa652/abstract-concepts/gilbreath-reverse-aperture-deficit-witness-and-skipped-prime-rails.md). The [guarded-gap result](https://github.com/eliottcassidy2000/math/blob/278289d29ba4e486466838ae95a4f6ccf051f3f7/research/gilbreath-guarded-gap-protects-early-driver-inequalities.md) keeps a long initial segment safe and quotes the rightmost apex-3 witness. Neither single endpoint nor merge depth describes all unsafe gaps.

## An exact screen for *every* superlevel

On 0≤x≤S+1 and for any integer m≥2,
`F_d(x)≥m` iff some j has `D_j≥m` and `F_j(x)≤D_j−m`. Indeed that inequality guarantees gate j reflects and its output is at least T_j+m. All subsequent gates then subtract. Conversely, a final height at least m cannot come from a wholly subtracting trajectory inside this interval. Use its last strict reflection to get the stated criterion. Above S+1 the final height is x−S without reflection.

Moreover F_j(x)≥x−P_j, so only j with x≤P_j+D_j−m need evaluation. If any qualifying index exists, the rightmost level-m point is P_J+D_J−m=S−2T_J−m where J is the last index with D_J≥m. Starting anywhere in [P_J,P_J+D_J−m] reaches this same last-reflection branch. These statements include the known m=2 rightmost bad point, but also describe membership left of it. For a genuine next prime, the exact missing comparison at m=2 is with the driver threshold D_j−2 *at its actual incoming state*, not a count of how long the diagonal stayed nonbinary.

## Sharp number of bad runs

On the integer aperture [0,S+1], the number of maximal consecutive bad runs (F_d≥2) is at most 2^(d−1) for d≥1. In reverse, the preimage of [0,1] under the final gate is one interval, intersected with the nonnegative integers. Each earlier gate gives at most two intervals per current interval. The safe set thus has at most 2^(d−1) components, and contains S+1. Its complement in the aperture has no more components.

Equality holds at every d with drivers (4·2^(d−1),...,8,4). On [0,4·2^d] the output is the distance to the odd multiples of 4 in that interval: folding at the midpoint reflects the left half onto the right-half coordinates, and induction starts with |x−4| on [0,8]. The safe intervals are the runs of three integers around each odd multiple. There are 2^(d−1) such runs, all inside [0,S+1], and the first begins after 0. Thus a certificate that explicitly lists all bad intervals may need exponentially many, even though the pointwise last-reflection test reads only the drivers. These are integer fold tapes, not genuine leading prime diagonals.

## Three archive comparisons

- [March Buffon–Crofton crossing count](https://github.com/eliottcassidy2000/math/blob/ca1847d1fac8f6b908398b6204a3102285841ae9/04-computation/buffon_deep_s199.py): count actual threshold boundaries, not covered length. The extremal integer tape has exactly 2^d−1 transitions between safe and bad.
- [July tournament Helmholtz/Perron census](https://github.com/eliottcassidy2000/math/blob/b73a42117779e0694ac493c858af7a0ae890714b/04-computation/helmholtz_perron_toothpick_macmini_S115.py): its scalar gradient axis does not preserve the finer Perron read. Here S is an even coarser axis: the tape (S) has one bad run for S≥2, while the displayed dyadic tape with the same S has exponentially many.
- [July sharp smooth-surrogate aliasing](https://github.com/eliottcassidy2000/math/blob/f467f046a7205aaf3863a2db43550651b893e04b/01-canon/theorems/THM-665-sharp-aliasing-bound-smooth-surrogate.md): the dyadic witness is an exact grid-alias obstruction to naïve sampling. One fixed class mod 8 reads a constant height, and the class x≡4 reads only zero even while intervening points cross the threshold in every period. This is a deterministic analogue, not use of a smooth Fourier estimate on primes.
