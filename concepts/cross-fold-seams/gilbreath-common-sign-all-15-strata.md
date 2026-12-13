# The depth-three common-sign clock at 15 has four strata

Use the [marked simplex and fifteen-clock atlas](../../abstract-concepts/marked-simplex-rows-ternary-budget-and-fifteen-clock.md) and the [depth-three shared-sign test](https://github.com/eliottcassidy2000/math/commit/1607276d7bd3d5a938d8f38fa3252a8bee9c06e5). In the latter model, a top word of units mod 15 has an increasing integer lift with a zero depth-three strip exactly when all signed second differences belong to a single set {D,−D}. Do not discard the gcd of D with the wheel.

## Complete large-length split

- gcd(D,15)=1: all such branches are equivalent by unit scaling; the published mod-15 growth is 1.408263… .
- gcd(D,15)=3: the word is affine mod 3. A length of at least 3 with all residues units forces that affine word to be constant there. The mod-5 branch is unconstrained except for the signed-step model, since the sign is invisible mod 3. Thus the exact count per fixed D at these lengths is twice the mod-5 unit-branch count, and its rate is 1.699191… .
- gcd(D,15)=5: by the same argument at length at least 5, the mod-5 word is constant while the mod-3 branch is free within the signed-step model. The exact count per fixed D is four times the corresponding mod-3 count; rate phi.
- D=0: for length at least 5 the word is constant mod 15; eight choices, rate one.

Consequently the full language (union over D) has rate **1.699191…**, not the smaller shared-unit rate and not the product of the two separate rates. The strata are disjoint once there is a second difference, since its gcd with 15 identifies the stratum. For a longer strip that already shows a nonzero second difference in both prime clocks, the faster nonunit strata are excluded. This is an exact conditional narrowing, not an entropy claim about the prime sequence.

## A shared-sign rejection on actual consecutive primes

The four consecutive primes 181,191,193,197 give signed second differences −8 and 2, both allowed by one magnitude separately at 3 and at 5. In mod 3 the two signs are **opposite**; in mod 5 they are **equal**. Thus no common magnitude D exists modulo 15. It is a local veto on a hypothetical zero strip with these residues; it does not prove that arbitrary long prime windows have such a veto. An elementary sieve through 197 checks that this is the first such mixed-sign-only rejection on four consecutive primes all exceeding 5.

The marking mechanism is direct CRT: once any nonzero signed second difference is chosen as the common reference, a prime where it is nonzero determines a unique relative sign for every later difference. A prime where it vanishes imposes only another zero, not a sign. Shared acceptance is precisely agreement of all the nonempty sign reports. This explains why the modulus-3 rail can be a sign selector in one stratum and silent in another.
