# Paired-gap zoom and positional Hasse basis

Carrier: binary switch word w on m marked pairs (a,a+d) / (a+d,a), followed by a. Move: absolute difference, which is XOR after scaling and the first difference. Mark: pair orientation; unordered pair sums erase it.

Transport: D² restricts to the decimated Δ on each parity rail, as (1+X)²=1+X² over F₂. The two rails become identical after the first coarse step. All further even rows are paired copies; odd rows alternate a zero with the next coarse difference. This is exact on the finite shrinking cone.

Observation: shifted positional Hasse moment parity at degree 2j+1 is Σ binom(i,j)w_i mod2; the even degrees vanish. The m odd reads form an invertible triangular basis. Put z=next_power_of_two_strictly_above(m)−1−m. The apex consumes exactly the basis coordinates j subset z, so 2^popcount(z) bits are necessary and sufficient, including adaptive reads restricted to this basis.

Failure: the original unweighted pair sums and all two-gap marginals in the three-switch cube forget the apex. The first positional moment modulo 2d repairs that cube; at m=8 all eight odd Hasse bits are needed. This is not a lower bound on arbitrary nonlinear queries.

Physical boundary: Hadamard's [consecutive prime cube mod 510510](https://github.com/eliottcassidy2000/math/blob/bd815dbcad4155628781301d1d75593ffbd1809e/research/hadamard-gilbreath-first-complete-example-mod510510.md) realizes m=3 exactly. Larger cubes can be made all-wheel admissible by common dilation, not necessarily consecutive-prime realizable. The leading wall still needs a sufficient binary-height certificate.

[Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/cd029737d10aed9c024344053e5b7588e59d7bac/research/euclid-gilbreath-paired-gap-zoom-sharp-hasse-moment-bits.md). Historical bridges are S257 weighted permutohedral orientation, S220 fixed-bit selector, S223 conditional residue factor, all pinned in the proof.
