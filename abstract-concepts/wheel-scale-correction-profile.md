# Wheel normal form: slope, lift, and correction profile

**Object:** a finite family of signed gap shapes z with scaled half-gaps m+s z_i. The observable is the smallest wheel-admissible span, not primality.

**Operation:** with wheel product W remove g=gcd(s,W), since each wheel prime dividing s forces it to divide m. In a normalized scale residue class, every word has a fixed least lift. Its cost is affine along that class; comparing each ray separately gives a finite certificate even for an infinite domain. The divisibility mask determines which words are feasible and can decide the least slope. Full CRT masks still matter for the additive cost.

**What is lost:** a slope is not a correction distribution. In the mod-seven example, the 170-slope case has the largest average additive correction (15,750), even though it is neither the lowest nor the highest slope. The 176-slope branch has largest minimum lift 165,308, attained at exactly one residue of scale mod 255,255. Neither statistic is a prime-frequency estimate.

**Repair and next test:** keep the correction profile conditional on the divisor state, and for a specified prime entrance keep the start residue as an additional mark. Then compare lift distributions only within matching phase constraints; use CRT composite guards or an actual sieve separately for consecutiveness.

[Mod-seven proof, exact moments and thirteen-word dictionary](https://github.com/eliottcassidy2000/math/blob/7efc581d5b125d145f37324b854c240c5a786aff/research/gilbreath-mod-seven-sharp-tent-exact-onset-and-thirteen-word-dictionary.md) · [Mod-five minimal shape basis](wheel-scale-lower-envelope-shape-basis.md) · [Consecutive-prime lift guards](dickson-consecutive-prime-packet-crt-guards.md).
