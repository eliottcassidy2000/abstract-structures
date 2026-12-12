# Exact skew-budget coverage for parity lattices

The [prime-clock skew zonotope](https://github.com/eliottcassidy2000/math/blob/a5f8db042c41e373c40177cd798c7d2f68c58d9d/research/lagrange_multirelation_prime_heat_time_skew_zonotope_20261212.md) measures what fraction of targets in a quotient torus are reachable by time changes. In a parity-lattice box chart the **whole** budget curve, not only its small-budget regime, is an erasure-code probability. Varying the coordinate budgets recovers the underlying labeled binary linear code.

This is an exact synthetic lattice calculation. It is not a claim that a particular prime-logarithm relation matrix has this chart. It can arise in the general skew model when only a box-forming set of clock coordinates may move while the full period lattice is retained: use B=[I|G], where the columns of G generate the code, and choose period two on the identity columns and period one on G. Then the period lattice is exactly the one below, while the first coordinates alone move.

## Full probability

Let C be a binary linear code of length s and let Λ={z∈Z^s : z mod 2∈C}=2Z^s+C. Give the torus R^s/Λ normalized Haar measure and allow the box product [−r_i,r_i]. Write x_i=min(1,r_i), u_i=min(x_i,1−x_i), v_i=(2x_i−1)_+, and r_C(J)=dim(π_J C) for the coordinate projection onto J. The repair fraction is
    P(r_1,...,r_s) = Σ_(J⊆[s]) 2^(r_C(J)) Π_(i∈J) u_i Π_(i∉J) v_i.

Indeed use Haar measure on the finite cover R^s/2Z^s. A point there is repaired iff at least one codeword center is in its coordinatewise reach. In coordinate i, the available bit set is empty with probability (1−2x_i)_+, the singleton {0} or {1} each with probability u_i, and both bits with probability v_i. The events are independent across coordinates. An empty coordinate makes repair impossible. If the singleton coordinates are J, exactly 2^(r_C(J)) vectors of forced bits extend to the code; the rest are free, so this gives the formula. Boundaries have measure zero, and the image of the compact reach set is closed.

For uniform r_i=ε w_i, the answer is piecewise polynomial of degree at most s with breakpoints only at ε=1/(2w_i) and ε=1/w_i. For all r_i≤1/2 the formula reduces to |C| Π_i r_i, as the box volume divided by covolume 2^s/|C| predicts. For all r_i≥1/2 the formula is ordinary erasure decoding: conditional on J the chance of consistent forced labels is 2^(r_C(J)−|J|).

## Covering and inverse

Full coverage holds iff every r_i≥1/2 and the projection onto J={i:r_i<1} is surjective. If an r_i<1/2 then a positive-measure set has no available bit. Otherwise the biggest singleton set with positive probability is J itself, so every forced word extends iff π_J(C) is full. This last condition is a matroid independence condition, not a lattice-index condition.

For the inverse, choose r_i=1/2 on J and r_i=1 outside it. Only J contributes, giving P=2^(r_C(J)−|J|). Thus mixed-budget probabilities recover the entire labeled projection rank function. Over F_2 this recovers C itself: greedily find a basis X of the column matroid using rank queries, put the generator into systematic form on X, and for each j∉X read its binary coefficient at x∈X by whether replacing x by j in X preserves full rank. This uses quadratically many rank queries rather than all 2^s. Only this exact parity-box architecture is asserted.

## Controls

For the length-three even-parity code, with all r_i=r, the curve is 4r³ for 0≤r≤1/2, then 1−4(1−r)³ for 1/2≤r≤1, and 1 thereafter. In the upper range any erased bit allows parity completion; when none is erased exactly half the assignments work. As a second example the two-bit repetition code has P=2xy−(2x−1)_+(2y−1)_+ with x=min(1,r_1), y=min(1,r_2). With r_1=aε, r_2=bε and a≥2b, the curve is quadratic until ε=1/a, exactly linear (2bε) until ε=1/(2b), then one. Partial wrapping can therefore create a genuine linear stage before full repair.

For an exact replay, iterate the 128 subsets of the seven nonzero vectors of F_2³, take each generated code, and use four radius vectors (1,3,7), (4,4,4), (6,6,6), (5,8,4) in units of 1/8. On each coordinate circle of length two, test the midpoints of the 16 cells of length 1/8. The boundary lies on cell endpoints so the 16³ point count is exact. All 512 comparisons agree with the projection-rank formula using the integer singleton lengths min(2r_i,16−2r_i) and both lengths max(0,4r_i−16), where r_i here denotes the integral radius numerator. The proof does not depend on this calibration.
