# Moving bridge ports make every pure interaction unbounded, with alternating signs

Extend the [moving two-port example](https://github.com/eliottcassidy2000/math/blob/7674cb5caaa230ea80b97640e3113e82ec873d00/research/gilbreath-two-port-singular-series-unbounded-positive-interaction.md) and contrast the [fixed-distance four-port construction](https://github.com/eliottcassidy2000/abstract-structures/blob/da3c8e388048942cda24de45ee79596540863df6/research/gilbreath-bridge-singular-series-connected-interactions.md). For any fixed r≥2, there is one admissible dyadic bridge family and one sequence of exponents on which, simultaneously for every subset T of at least two of the r optional positions, the pure connected log interaction tends to **+∞ for even |T| and −∞ for odd |T|**. Equivalently the pure ratio tends to infinity or zero, respectively. This changes only the movement of the optional bridge coordinates, not the two marked window types.

## Collision design

Keep the half-gap windows (1,2,q+6,6,8) and (1,2,6,q+6,8), q=2^s≥16, with their identical full valuation triangles and first positive strict drops at 3 and 4. The last left site is q+23. Start the right window at Y=(r+1)(q+32)+68. The mandatory bank is
```
B={0,1,3,q+9,q+15,q+23} ∪ (Y+{0,1,3,9,q+15,q+23}).
```
Use r interior ports x_i=i(q+32)−8, 1≤i≤r; the first is q+24 and the last is less than Y. Choose a fixed integer H≥max(101,r+12) and scale the physical offsets by 2 times the product of odd primes through H. This scaling retains the window invariants, makes every head prime see one occupied residue, and ensures that every remaining prime exceeds the total required site count. Thus every subset is admissible.

For p>H, mutual port differences are (i−j)(q+32), with 0<|i−j|<p. Therefore either all ports are distinct or all coincide. At q≡−32, they coincide in residue −8. The mandatory residues have integer representatives
```
0,1,3,−23,−17,−9,68,69,71,77,51,59.
```
None equals −8 mod p, because all the differences are nonzero and smaller than H. Thus the collision is always active, independently of which subset is observed.

## Exact sign of the divergent term

For S a subset of ports use R(S) for its add-set singular-series ratio. As in the [all-order connected read](https://github.com/eliottcassidy2000/math/blob/e7bb97a180131c7292782c0676b708f7bece7e79/research/gilbreath-wheel-all-order-interaction-decay.md), set K(T)=∑_(S⊆T)(−1)^(|T|−|S|) log R(S). At a prime put D=p−ν_p(B). Single-port normalization cancels. There are three cases:
* Any inactive port in T: zero by pairing across that port.
* All active and distinct: the |T|-th forward difference of log(1−j/D), negative and O_r(p^-|T|).
* All coincident in an active residue: the only possibly nonzero contribution before differencing is log(1−1/D), constant on **nonempty** S. Hence the exact connected term is (−1)^(|T|+1)log(1−1/D), of magnitude at least 1/p.

The noncollision loss is uniformly summable, as H is fixed and D≥p−12. Use the [positive-density packet](https://github.com/eliottcassidy2000/math/blob/0745aa2a872758f534d4da12be9681e4ae4c4a7a/research/gilbreath-optional-bridge-unbounded-singular-series-boost.md) with ord_p(2)=8b_p, b_p odd, discarding p≤H. For each finite packet choose an odd multiple L of every b_p and take s=5+4L. Then q≡−32 at all selected primes, whose reciprocal sums can grow without bound along nested packets. All additional active collisions have the same sign for each fixed |T|; none can undo that divergence. The choice of s works for all T simultaneously.

This says nothing about actual consecutive-prime occurrences. In particular a three-way pure ratio tending to zero does not say the full add-three ratio tends to zero: the lower-order ratios, which have been removed here, are different observables.

Three historical lenses:
* [A nonvertex tap on a product of simplexes](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/05-knowledge/results/slack_seminar_product_of_simplexes_nonvertex_tap_distance_20261210.md): one interior coordinate can change a result despite identical outer vertices. Here moving the optional ports changes the connected product with both outer windows held fixed.
* [Regular solid and tiling recursion](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/07-reflections/lrc14-regular-solid-tiling-recursion-carrier-codex-s141.md): the zero-curvature tiling wall is a different condition from finite regularity. Here fixed-distance versus moving ports is the corresponding concrete boundary for whether collision primes can grow.
* [Minimum-cycle periodicity experiments](https://github.com/eliottcassidy2000/math/blob/3c6d7f8330dd22ab77e2d6b66594184073de29da/05-knowledge/results/periodicity_universality.out): compare outcomes by circuit length rather than bulk counts. Here the observable order |T|, not the total bridge span, sets the sign of the common-residue term.
