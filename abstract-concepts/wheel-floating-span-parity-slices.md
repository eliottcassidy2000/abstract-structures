# Floating wheel spans: retain the parity of the two diagonal reads

**Carrier.** A chain of perturbed half-gaps with one retained wheel phase and independent arithmetic intervals on its plus and minus groups. Unlike a fixed landmark, the final span lies in an interval. A second interval constrains the signed margin.

**Move.** On normalized rails i,j, pass to sum z=i+j and difference h=i−j. Split z by parity; only h on the same parity can contribute. Each parity slice of admissible z is a single arithmetic interval, with lower endpoint the maximum of four affine bounds and upper endpoint the corresponding minimum. Equal normalized gap totals alone are not a substitute for this parity mark.

**Symbolic radius.** At the top phase of each wheel block, every single-driver residue is represented. In each positivity sector the Pareto interval endpoints have common slopes. Split the wheel-block index by parity as well, so rounding in the terminal constraints is affine. At most sixteen affine inequalities give the first feasible block per retained state and parity choice, with ordinary bisection only in the winning block. The numerical wheel remains an input cost.

**Smallest defect.** On the 2×2 state i,j∈{0,1}, requiring h=0 permits z=0,2 but not 1; one interval is a false certificate. On actual half-gaps 2,1,2,1,2 from 97–113, changing the allowed total from [1,3] to [2,4] with signed band [2,3] changes the exact minimal radius from 3 to 1, both attained on independently checked consecutive prime windows. This is not a general prime-realization or cooling theorem.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/d7894790da12bab8b6fb659db5b0056efec899c6/research/weil_gilbreath_wheel_floating_span_octagonal_inverse_20261214.md) · [fixed spans](../cards/marked-ray-escape/gilbreath-symbolic-wheel-inverse-disjoint-spans.md) · [marked center and sides](../cards/marked-ray-escape/gilbreath-periodic-core-from-one-marked-center.md) · [marked matrix halves](../concepts/marked-binary-matrix-halves/README.md).
