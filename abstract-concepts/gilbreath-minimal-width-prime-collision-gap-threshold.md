# Minimal-width prime collision: price the largest gap separately

**Input:** two five-prime windows with the same residue word modulo M=2^k, k≥3, and penultimate rows in {0,2}². **Target:** opposite apices and the smallest possible maximum half-gap. The [minimal width](https://github.com/eliottcassidy2000/math/commit/4d9b19e6e942f69c69c9c9091655beb768c294bc) does not by itself determine the amplitude.

**Mechanism.** At maximum M/2+1, all changed half-gaps swap the same two endpoints 1 and M/2+1. Each affected first difference is either unchanged or reflected. A changed capped penultimate slot reduces to a three-gap switch with common suffix. For odd k those two possible leading sites occupy the two nonzero residues relative to the common suffix mod 3. That forces the suffix to be zero there, incompatible with the required central gap. Thus the threshold is M/2+1 for even k and M/2+2 for odd k. The lower bound permits arbitrary changed coordinates, while exact one-end templates suffice for the upper.

**Checks and missing step.** Actual consecutive windows attain the thresholds at M=8,16,32,64. For every M=2^k the templates are admissible and can be isolated by CRT, but making the desired sites prime uses Dickson beyond the realized cases. This is a bound on maximum gap, not a statement about how often the configurations occur or where the anchor at 3 lies. Compare the [wider mod-64 one-mark construction](gilbreath-prime-residue-mod64-one-mark-and-tuple-parametrization.md).

[Proof and literal consecutive-prime replay](https://github.com/eliottcassidy2000/math/commit/cc6f2d40b91ca8ea712f38999a6c9f443da96836).
