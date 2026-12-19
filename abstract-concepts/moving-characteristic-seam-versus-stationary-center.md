# Moving characteristic seam versus the stationary center

**Carrier.** A local binary evolution, with an anchored single seed and a chosen right tail. Take the frame j=x−t of the extreme right characteristic. In this frame the local rule reads only j,j+1,j+2.

**Mark.** At a splice keep the moving edge bit, the two baseline bits just inside the wedge, and the chosen phase of the tail. The strict wedge j<0, edge j=0, and stationary column x=0 are three distinct readouts. The edge may differ while the whole strict wedge agrees. Strict wedge equality also implies agreement at the stationary origin for all positive times, but not an intrinsic description of the common trace.

**Composition.** For a period-k tail, iterate the reduced state: a k-bit cyclic row and five bits for the splice and reference. The only possible first failures are at offsets −2 and −1. A repeated state gives equality forever, without assuming that arbitrary tails have short witnesses.

**Sharp contrasts.** The two period-two checkerboard phases pass in 96 and 45 elementary rules respectively; four steps are necessary and sufficient to decide these particular tests. Rule 30 and Rule 90 differ even on the even phase. Rule 24 preserves the strict wedge for *all* right tails iff the next initial bit is zero; the absence of adjacent live outputs renews its guard after one step. This mechanism works even though Rule 24 is nonlinear and its first XOR quotient is Rule 116.

**Gilbreath and tournament links.** See [Gilbreath staircase address versus survival](gilbreath-staircase-address-survival.md), [fresh-edge permutivity](fresh-edge-permutivity-versus-fixed-seed-center.md), and the [intrinsic tournament tower](https://github.com/eliottcassidy2000/math/blob/dbb31b6cb145310355dc126e2c695b99e7844b1f/05-knowledge/results/rule30_intrinsic_odd_tournament_tower_eight_tiles_20261211.md). A topology or tournament that keeps the right edge but drops the named guard cannot on that basis track first wedge leakage.

**Proofs.** [All-rule checkerboard census](https://github.com/eliottcassidy2000/math/blob/f548bc32ace176ebffcf91dc65cea780f6f7e939/research/wolfram-checkerboard-moving-seam-all-256.md) and [Rule 24 one-zero guard](https://github.com/eliottcassidy2000/math/blob/a550f6666f8a3a0fe52625309e562ba263a1540a/research/rule24-one-zero-guard-gilbreath-quotient-control.md). Neither is a proof of a Rule 30 prize or of a bound on actual prime gaps.
