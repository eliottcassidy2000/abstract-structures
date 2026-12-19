# Synthetic Gilbreath wall: what a single corrupt raw cell can erase

A period-p bulk already at binary height has state a in F2^p and update S=1+U, where U is cyclic shift. Encode the two distinct low wall values by a bit h_t. At the marked site with coordinate functional ell,
```
h_(t+1) + h_t = ell S^t a.
```
A raw-cell fault changes the value at a physical time, consistently across all reads or comparisons touching it. This differs from [one erroneous comparison](https://github.com/eliottcassidy2000/abstract-structures/blob/83dc94c183e691b4ceb0dfdb73e57c7ad84caaa2/abstract-concepts/gilbreath-binary-wall-alternative-return-parity-and-noisy-budget.md). We classify which predicates of the starting bulk can be recovered with even one such fault.

Set e=2^v2(p), and decompose a=a_nil+a_rec by the (X+1)^e primary factor and the complementary factor of X^p-1. Define
```
M(a_nil)=sum_{0<=i<e} ell S^i a_nil in F2.
```
- With unknown initial wall value, the robust predicates are exactly the predicates of a_rec alone.
- With a separately trusted initial wall value, the robust predicates are exactly the predicates of (a_rec,M(a_nil)).
- In either case the same predicates can be recovered with any fixed finite number of bad cells. More queries do not recover any additional predicate.

## The pulse basis

The first p readings ell S^i, i=0,...,p-1, determine the whole bulk: their change of basis from ell U^i is triangular Pascal with diagonal one, and the U readings cover the p sites once. On the nilpotent factor the readings past e-1 vanish. Thus its first e readings give an isomorphism to F2^e. Consequently, for every j=0,...,e-1 there are two allowable wall/bulk histories differing in the raw wall at time j only: take their nilpotent forcing difference to be the first difference of the delta pulse at j, and choose the initial wall difference to be 1 precisely when j=0. These e bulk differences form a basis of the nilpotent register; in forcing coordinates they are the first unit vector and the consecutive adjacent sums. Those with j>=1 form a basis of ker M. The constructions work after translation by any starting bulk and any initial bit.

No decision procedure, even one seeing the entire infinite reported wall, can separate different classifications along any permitted pulse direction: the two raw histories differ at one cell so an adversary can make them identical. Under calibration j=0 is not a permitted direction; all others are. This proves both necessary invariances without a restriction on use of feedback or repeated reads.

## What the recurring part actually retains

On the recurrent register S is invertible of finite order P. Its wall increments are P-periodic with sum zero in a period, since 1+S+...+S^(P-1)=U^(-1)(S^P-1). Therefore the wall from time e onward is exactly P-periodic. Recover any given phase by taking 2f+1 distinct occurrences of it if f cells may be wrong (or 2f+s+1 with s erasures). Recovering p+1 consecutive phase values suffices to reconstruct S^e a_rec by successive differences and the Pascal triangular readout; invert S^e on that register. Finally h_e and its known recurrent contribution recover h_0+M. With calibration subtract h_0 to recover M. This proves sufficiency and supplies a finite, not necessarily optimal, read bank.

## Exact implications for marked returns

For a single positive lag, a whole-bulk return at time t requires nilpotent death by t plus a recurrent period dividing the lag. If t<e, use the zero mask and the pulse at e-1: the latter has nilpotent death time exactly e because its last nonzero forcing occurs at e-1. Thus one wrong raw cell makes the return test impossible when the initial wall is unknown, and also when it is trusted and e>=2. At odd width e=1, the trusted initial wall makes the whole starting bulk recoverable robustly; without that calibration a single initial-cell corruption can still hide its sole transient bit. For t>=e only the recurrent part matters and repetition across phases works.

For a finite OR of specified trigger/lag returns, let T(d) be the latest trigger among lags divisible by each realizable recurrent period d; an empty maximum is -infinity. The Boolean decision is 'nilpotent death <= T(d)'. If the initial wall is unknown, or e>=2 under calibration, robust recovery is possible exactly when every T(d) is either -infinity or >=e. In the exceptional odd-width calibrated case it is always possible. In particular the width-three alternative with (0,3) or (1,1) previously solved for comparison faults is impossible under one raw error when the starting wall bit is untrusted: d=3 gives T(d)=0.

## Replay

For p=1,...,13 enumerate the 16,382 starting masks in total. Advance e steps and retain those ending at zero, indexed by their e-bit marked forcing word. Check that this index is bijective at each width. For each j<e select the force mask 2^j xor (j>0 ? 2^(j-1) : 0), start the wall at bit [j=0], and verify a delta at j and zero elsewhere through 3p clock ticks. This verifies 29 explicit single-cell witnesses; the proof gives all later values and all widths.

## Three archive draws

- [March middle-out two-basis image model](https://github.com/eliottcassidy2000/math/blob/968d10d406de7fece3d21ab5c29fdc8698d7af99/04-computation/dual_predict_codec.py): its central keyframe is stored raw, separate from the residual predictions. Here independently trusting the initial mark likewise saves one bit, but the pulse basis proves why it saves *only* one.
- [August torsor versus effective boundary valuation](https://github.com/eliottcassidy2000/math/blob/cecb6ce12a7466744aeb3310897d8b7e70d28a43/01-canon/theorems/THM-3397-torsor-killing-versus-effective-boundary-valuations.md): a finite cover can kill one obstruction without killing the separated boundary data. Here periodic recurrence removes the transient forcing from late comparisons but not its accumulated contribution to the late wall level.
- [October Niemeier shifted theta census](https://github.com/eliottcassidy2000/math/blob/a7c9075f03180a8e7f1127282a0993a6291f5aa4/04-computation/experiments/deep_holes_theta_20261022/all_holes_J2.out): the archived contrast separates coefficients supported at multiples of the Coxeter number from the full series. The complementary mechanism here is *finite* support: certify the disappearing mark directly, not from agreement on every late recurrence phase.

No prime-gap cooling, Rule 30 center claim, or cryptographic application is asserted.
