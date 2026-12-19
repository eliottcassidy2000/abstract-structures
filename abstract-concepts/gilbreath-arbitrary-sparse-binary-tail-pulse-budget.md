# A boundary pulse count cools a Gilbreath prefix even at zero density

Start from the [prime-2 stitching card](https://github.com/eliottcassidy2000/abstract-structures/blob/ac721cd4cf17776b50b878ed88be4b4895be4c0c/abstract-concepts/gilbreath-prime2-billion-stitched-binary-frontiers.md), the [exact binary-guard pulse law](https://github.com/eliottcassidy2000/math/blob/f7633d194bff10e5d72b3580ca6447f32972a7cf/research/gilbreath_pascal_pulse_budget_20261214.md), and the [periodic wall's sharp cooling slope](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath_periodic_wall_sharp_large_cap_cooling_slope_20261213.md). The periodic slope and the elementary bounded-zero-run deadline do not address an arbitrarily sparse, nonperiodic stream. We can bound **boundary pulses**, not time, under no periodicity or density assumption.

Let (b(t)\in\{0,1\}) be an arbitrary incoming right-edge signal and set (x_0(t)=b(t)), (x_j(t+1)=|x_j(t)-x_{j-1}(t)|), (1\le j\le d), with all initial integer heights at most (M\ge2). Write (B(t)=\sum_{v=0}^{t-1}b(v)), (q=2^{\lfloor\log_2 d\rfloor}). If any interior cell is still at least 2 at time (t), then

    B(t) <= q (M-2) + (d-1)(d+2)/2.

If the pulse count first exceeds this threshold, the whole strip is binary and stays binary. A boundary with infinitely many ones therefore cools every finite bounded strip, even if its lower and upper densities are zero and its zero runs are unbounded. Conversely, a stream of only (K) ones cannot universally cool arbitrarily large initial heights; a first-column launch (M>K+1) disproves it.

## Proof: count the boundary on the actual larger-parent path

Use the larger actual parent of the hot cell at each step backwards in time. The followed height increases by the sibling height, and this cumulative toll is at most (M-2). It never reaches column zero, whose height is binary. There are at most (d-1) steps changing columns, and the other times form disjoint vertical segments at distinct columns.

On a vertical segment at column (j), the toll is the sum of actual (x_{j-1}(v)) over its update times. Let (y_{j-1}=x_{j-1}\bmod2). Parity obeys XOR even before cooling, so ((1+E)^{j-1}y_{j-1}=b) with (E) the forward time shift. Exclude from the segment its last (j-1) times (or the whole segment if shorter). Each remaining boundary pulse is the XOR of at most (2^{\mathrm{popcount}(j-1)}\le q) translates of the sibling parity, all entirely inside the segment. More precisely the sum of these XOR outputs is at most (q) times the total of sibling parities on the segment, since each allowed translate is injective. A parity 1 costs at least a unit of actual toll.

Summing uses at most (d(d-1)/2) excluded terminal times plus (d-1) changing-column times. This gives the claimed bound. In particular this is a *linear* pulse bound in height for fixed width, not the larger sum of independent seam-cooling deadlines. It is not necessary to find a common symbolic path for different boundary phases.

## The coefficient is sharp even at zero density

At the dyadic column (q\le d), choose its already-binary neighbor (y) to be a pulse train at widely separated times (t_1,t_2,\ldots), with (t_1\ge q-1) and gaps growing without bound. Launch the inner binary columns as successive forward differences of (y), so (b=(1+E)^{q-1}y). Each pulse gives a disjoint run of (q) boundary ones ending at that pulse; this follows because every binomial coefficient in the dyadic-minus-one row is odd. Choose, for instance, times of quadratic growth and sufficiently large minimum spacing, so (b) has density zero. An initial height (M) at column (q) stays at height 2 until the ((M-1))-st pulse of (y) is processed. Just before that update, there are (q(M-1)-1) counted boundary pulses. Thus no smaller universal leading coefficient of (M) can work even for density-zero signals.

## Small exact arbitrary-boundary checks

Use a state vector of the (d) heights. Discard cold-to-cold paths. For each hot state, repeatedly update its maximal remaining count to the larger of the available costs for boundary bit 0 or 1, each with its bit as reward; only transitions to hot states count. Initialize at zero, so after (k) iterations this is the best count along at most (k) further updates. Stabilization gives the exact maximum before the first all-binary state. This terminated and gave, for example, maxima 5, 9, 11, 13 at (M=3) and (d=3,5,6,7) respectively; each of those four is already attained by a constant-one boundary. The universal bound above does not claim a sharp additive term.

## Where this meets the prime conjecture

The statement is an exact sufficiency test for a **genuine** recurrent binary guard of an already recorded boundary strip; it even tolerates arbitrary gaps between guard pulses. To apply it to all primes still requires producing that guard on the actual half-gap array, and certifying the distinguished leading entry through its entrance transient. A fit to a periodic or sparse reference sequence is not enough. The new gain is removal of a periodicity, density, and bounded-gap requirement *after* a genuine binary guard exists.
