# Linear erasure declumping uses marked returns, not streak lengths

**Carrier.** A locally rare window on an IID Bernoulli(p) tape at density threshold α<p. Its state is integer slack. Adjacent window updates compare an outgoing tilted bit Y~Bernoulli(α) with an incoming external bit Z~Bernoulli(p); the step is Y−Z.

**Move and mark.** Start a clump after a growing backward no-return window. In the two-sided limit, past avoidance fixes current slack to zero, fixes the old predecessor mark to one, and leaves the future walk independent. Count each nonnegative landing as a defect and additionally mark it as an anchor if Y=1. A marked return from −1 to 0 counts in both totals; it is not a new clump.

**Joint generating function.** Write u=α(1−p), v=(1−α)p, a=(1−α)(1−p), b=αp and r=u/v. For defect variable s and anchor variable z, solve the smaller root T of
```
s u z T² − (1−s(a+bz)) T + s v = 0.
```
Then the joint clump PGF is (1−r) z T/(1−r z T). To check it, the weighted half-line recursion at positive slack gives F(x)=F(0)T^x. At zero the down step is not counted, so F(0)=(T/s)F(−1); crossing back up contributes both marks, so F(−1)=1−r+r s z F(0). The guaranteed first anchor and defect contribute sz, yielding the formula, extended to axes by continuity. The joint compound Poisson rate is the limiting mean of the anchor count times (v−u)²/(pv). A fair tape at α=1/4 gives six deficient windows and three anchors per clump in expectation, but neither count is forced to be geometric.

**Boundaries.** The [scalar derivation and independent-block proof](https://github.com/eliottcassidy2000/each-problem/commit/08bff3b62440882ec38e6dee6801163fad4e665e) is IID and constant depth. The [joint clump walk](https://github.com/eliottcassidy2000/math/blob/c1b3f1ca47852f50e0a1cff7de050c4596dae829/research/ramanujan_gilbreath_iid_linear_erasure_declumping.md) records both totals. Compare the [cap-three zero clock](gilbreath-cap-three-two-guards-zero-clock.md): local binary marks can diagnose a failure but are not by themselves an integer-height arithmetic theorem. A hidden-chain generalization needs a tilted transition kernel and a matrix return law.
