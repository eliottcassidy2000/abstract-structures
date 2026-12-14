# Actual Gilbreath heights: sharp number of approximate readings

**Unconditional, fixed depth and block length.** Take an eligible uniformly random start in a dense actual-prime interval as in [the joint entropy result](https://github.com/eliottcassidy2000/math/blob/9310729bedb318076fe48a00b3762631cf9e8c7a/research/weil_gilbreath_actual_fixed_depth_joint_shannon_renyi_entropy_20261214.md), and let Y be d-th row's block of k exact heights. Write L=log X. For every set E of J integer outputs,

`P(Y∈E) ≪ min(1,(J/L^k)^(1/(d+1)))`.

This is a restricted-set endpoint bound; it does not assert endpoint strong Rényi control. An arbitrary fixed-bit observer may adaptively query the cone or even inspect the complete cone before encoding. Given at most B bits and integer radius R≥0, its approximate reconstruction success is at most

`min(1,C[2^B(2R+1)^k/L^k]^(1/(d+1)))`.

Thus for fixed success probability in (0,1), the optimal worst-case bit budget is `k·max(0,log₂(L/(R+1)))+O(1)`. Constants can depend on d, k, interval-density parameters and target success but not X or R. This describes compression of actual heights, not equidistribution of residues or a bound at a specified wall address.

## Proof
In the cited shell notation, the contribution of shell j to a set E is at most a constant times `min(2^(−j),2^(jd)J/L^k)`. For 0<J≤L^k split at `2^j≈(L^k/J)^(1/(d+1))`. Both geometric sums are bounded by the claimed power. For the universal coding bound, every successful output lies in one of at most 2^B cubes of side 2R+1, one cube per transcript. Randomization cannot improve this bound: condition on the independent random seed and apply it to each resulting deterministic code. For matching order in bits, the marginal means are O(L); by Markov and the union bound almost all prescribed mass lies in a box of side O(L). Cover it by integer cubes of radius R, partitioning it into bins, and transmit the bin index (encode a default result outside). This gives the matching budget up to O(1). For example a fixed probability of having the entire vector within L^θ for θ<1 requires k(1−θ)log₂ L−O(1) bits even allowing every other detail of the cone to be read before encoding.

## Archive distinctions
* [Apollonius's orientation discriminants](https://github.com/eliottcassidy2000/math/blob/0fe0607cc7c2fcbf96666ac516a37f1b59e9a207/01-canon/theorems/THM-4718-galois-group-of-the-problem-of-apollonius-is-the-parity-cube.md): the exact square product across the four classes is a true relation and can remove one sign bit. The card notes that the full generic group was not separately proved. For actual positive-depth heights, no bounded-bit analogous pruning follows from taking one congruence class.
* [Kepler's polygonal observer](https://github.com/eliottcassidy2000/math/blob/96fddc0b3a4128c5219a58cd177b8c0229a16b70/01-canon/theorems/THM-4737-kepler-polygon-reformulation-of-the-lonely-runner-conjecture-observer-angular-momentum-vertex-times-and-the-relation-torus.md): the vertex-time residue criterion certifies a witness at a sampled rational time, whereas the height decoder asks for the measure of all starts within error. One can bound the latter by counting transcript cells without ever locating a witness.
* [Modular-curve genus table](https://github.com/eliottcassidy2000/math/blob/7e176816e361f229917ecc265ced2e3a3d7a3e8f/05-knowledge/results/elliptic_classfield_23.out): levels 11 and 17 both have genus one. This is an older example of a very small exact label failing to record the object one started with, not a genus computation for the prime wall.
