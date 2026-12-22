# Strict expansion is an escaping dependency forest

Source: [Erdős #151 degree-seven selector proof](https://github.com/eliottcassidy2000/math/commit/fbac5272a30ddfdc51dd6bd0c45afd80ae88e0c7).

An arbitrary signed NAE clause family on named bits is satisfiable if every nonempty subfamily has strictly more incident variables than clauses. Match clauses injectively to their representatives; from each representative draw arrows to the other bits in its clause. A reachable closed set consisting only of representatives violates strict Hall. Hence all representatives can route to an unmatched root. Keep one arrow decreasing distance to those roots. Assign root bits, then assign each representative backwards to differ in literal value from its successor. This is an exact constructive certificate for arbitrary signs.

The source theorem obtains strict Hall by first contracting light dual trees, then charging each normalized clause 1/arity per distinct heavy name. The residual local geometry of K4-free graphs with maximum degree 7 makes tight families impossible. This proves the triangle-free selector and #151 for that class at every order.

## Older connections and transfer rules

1. [Fence pinwheel sector/walk identity](https://github.com/eliottcassidy2000/math/commit/57eb9dd9cce128474211d5306ab8fde2d00c1a2f): use the actual boundary arrangement to exclude equality, not just aggregate capacity.
2. [Tournament flip-rank](https://github.com/eliottcassidy2000/math/commit/dfd46d3b51b7af70d5847ddbff7ed47b6af7aec0): once the available bits are counted, preserve their named geometry. The forest gives a sufficient arrangement for NAE, not a general solution to realization of tournament isomorphism classes.
3. [Lonely-runner Fourier primitive relation lattice](https://github.com/eliottcassidy2000/math/commit/367a7644bc1ac3011f9877646a19e1575595d098): normalize a repeated presentation to its real distinct degrees of freedom; in a tight load family, even a single duplicate consumes essential capacity.
4. [Signed rim fan holonomy](https://github.com/eliottcassidy2000/math/blob/8827978c915b353cf2f2c4b634e30c536f07cfee/research/kaczynski-erdos151-signed-rim-fan-holonomy-and-priced-odd-link-cuts.md): if strict expansion fails, the residual closed set is where fan holonomy or sign-sensitive matching must be tested.

This separates three distinct tasks: count opportunities, construct an escape forest when slack exists, and measure holonomy on truly saturated components. A useful target is to find a weight reflecting shared local link geometry which creates strict expansion past maximum degree seven. No unrestricted #151 proof claimed.
