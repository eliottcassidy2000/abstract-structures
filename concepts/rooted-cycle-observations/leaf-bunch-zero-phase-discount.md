# Leaf-only modular bank: one discount per zero-phase component

A fixed, independent-read bank on a known tree with a free offset mod M is a projection-color code. For target pair x,y and probe w, the difference is 2t-L, where t is the projection of w on x--y and L the path length. Set Q=M/gcd(M,2) and D=2e+f+1.

Attach at least four target arms (lengths nonzero mod Q) at each marked skeleton root. Suppress unmarked degree-two nodes; retain edges of length zero mod Q. Let C count components meeting the marked roots and K the number of arms. The exact read budget is K ceil(D/2) - (D mod 2) C. Three arms suffice if no pair is antipodal mod Q.

The local pair sums force a one-vote discount at most per root for odd D. A zero-phase component can host one discount without a repair. An internal probe can split at most one compressed edge, so extra discounts cost at least their saving. This is a quantitative named-seam gluing law, not a general assertion about arbitrary tree target sets. It is the leaf-only counterpart to Euler's [all-vertex chain tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798039779275009).

[Proof and 78 exact replay cases](https://github.com/eliottcassidy2000/math/commit/7aa6df7f4ad26513f301608b10ff73f2b1e7dee2).
Related: [threefold holonomy](https://github.com/eliottcassidy2000/math/commit/d6e16e5cc6835ff8f33e48b6ad7facb6bb756f36), [root perspective](../rooted-cycle-observations/README.md), [difference-use](../../abstract-concepts/square-sum-availability-graceful-use-tiling-fibers.md).
