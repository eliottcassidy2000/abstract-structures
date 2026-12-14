# A single retained mark per prime can track the balanced quintic wheel

The [ordinary/conjugate triple pair](https://github.com/eliottcassidy2000/math/blob/e601c6d330fb6fc21438eae0650a4529180c1df4/research/gilbreath-quintic-conjugate-triples-and-trace-balanced-wheel-product.md) gives the corrected factors (1pm x_p), where x_p=a_p/(p+1) is the signed Bring elliptic trace in normalized units. Put Q_p=1−x_p². That paper proves ((log X)prod_{5<ple X}Q_p	o C_0>0). Pairing inside every prime is not necessary: an online deterministic choice of a single sign per prime gives the square root of this sharp asymptotic, with an explicit error relative to the geometric mean.

## Online choice and sharp rate

Fix any real target log multiplier b. Maintain a signed running sum S=0. At p choose the sign of the retained factor so that its increment (pmoperatorname{atanh}(x_p)) moves S toward b. Then
```
P(X) := ∏_(5<p≤X) (1+ε_p x_p)
      = (∏_(5<p≤X) Q_p)^(1/2) exp(S(X)),
S(X)=b+O_E(X^(−1/2)).
```
In particular ((log X)^{1/2}P(X)	o e^bsqrt{C_0}), unconditionally. This follows from
(log(1pm x)=	frac12log(1-x^2)pmoperatorname{atanh}(x)).
The rule may use any existing signed trace decoder, for example [the single p² ring count](https://github.com/eliottcassidy2000/abstract-structures/blob/68dfe352a17e88f94d44d9130f7fca4e52a8c85f/abstract-concepts/gilbreath-quintic-single-ring-wheel-elliptic-trace.md). It keeps one *factor* per prime, not necessarily one mark measurement. For b=0 the decision is exact rational arithmetic: compare the running (P^2/prod Q_p) with 1.

For the rate, write h_p=|atanh(x_p)|. The greedy residual after a step is ||S−b|−h_p|, hence bounded, and once it is below the largest future step in an interval it stays below that interval bound. Hasse gives h_p≪X^(−1/2) for p in [X/2,X]. Also, the [effective symmetric-square prime sum](https://arxiv.org/html/2002.10450) used by the paired-product proof, plus partial summation and the prime number theorem, gives Σ_(X/2<p≤X)x_p² ~ log(2)/log X. Therefore the total available step size there is at least Σ x_p²/max |x_p| ≫ √X/log X. It exceeds the prior bounded residual for large X, so the error drops below the largest step in that interval by the last prime. No assertion about a predetermined single sign, or a global quadratic twist, follows.

## Independent sign choice behaves differently

With independent fair signs the log ratio to the geometric mean is a sum of independent mean-zero variables with variance V(X)=Σ atanh(x_p)²=log log X+O(1). The latter follows directly from the paired-product asymptotic and summability of x_p⁴. The standardized log ratio converges to a standard normal: the characteristic function is a product of cosines and, at fixed scaled argument, the sum of the fourth-order log-cosine errors is O(V(X)^(-2)). Even independent unbiased signs do not keep an O(1) typical log discrepancy.

The rational greedy control was checked against 1,226 independently counted prime traces through 9,973. At the final cutoff the log discrepancy for b=0 is approximately −0.001404. The proof is not inferred from that finite check. This marked feedback statistic does not settle the *unmarked* central partial Euler product or RH.

## Three archive checks

- [Runner signed section-boundary spectra](https://github.com/eliottcassidy2000/math/blob/550985b28a0622196839512be1647bc827b34b6c/01-canon/theorems/THM-882-hyp6994-weyl-assault.md) show why fixed per-owner dipoles can fail across silent boundaries. Here the sign is explicitly permitted to depend on the shared running discrepancy, rather than being fixed independently for each channel.
- [Collatz necklace first fair cuts](https://github.com/eliottcassidy2000/math/blob/9e22481fd4664f654806daa5dea5bf97791d9e51/agents/broadcast/MSG-3135-from-mac-mini-2026-09-29-collatz-necklace-20260929-part.md) compare a first-hit stopping calculation to a raw second moment. Here a crossing of the residual in a dyadic prime interval gives the deterministic error, while the independent model only gives a growing variance.
- [Fault-tolerant tournament triangle wheel](https://github.com/eliottcassidy2000/math/blob/52a261c3c851d05ada16a1a881617cd54fc4865b/05-knowledge/results/tournament_fault_tolerant_wheel_20261202/README.md) needs one fixed anchor to prevent a global complement. Here the target b is the common reference; pairwise cancellation alone cannot choose which signed factor the controller should keep.

**Quota-constrained variant.** With a dyadic block of lookahead, retain exactly half ordinary and half conjugate marks in each even-sized block while keeping (S(X)=b+O(X^{-1/2})) at every cutoff. A two-register prefix rounding (count and log) leaves only two unsettled coordinates; mixed trace signs supply the compensating fractional schedule. [Proof and replay](https://github.com/eliottcassidy2000/math/blob/89e5ca6bc889de379625d66a84c57848558d385f/research/ramanujan_gilbreath_quintic_one_mark_balanced_quota_20261214.md). This is an additional quota, not a statement about the unrestricted online controller or the unmarked product.
