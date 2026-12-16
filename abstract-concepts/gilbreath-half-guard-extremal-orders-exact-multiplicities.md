# Exact multiplicities at the half-guard ordering envelopes

[Gauss proves the sharp range endpoints](https://github.com/eliottcassidy2000/math/blob/dcf205b741623e4522b7c52196efda53bcca162b/research/gauss-gilbreath-half-guard-sharp-pattern-count-envelope.md) for least normalized half-guard area M when f failures and p passes are fixed, and [Riemann proves the underlying finite reduction](https://github.com/eliottcassidy2000/math/blob/43927d1c3cbd8c37f60e9f44e696f9c04ac32339/research/gilbreath-half-guard-three-state-minimum-by-failure-pattern.md). Count the orders attaining the endpoints rather than merely exhibiting one. Work in reverse reading order, as in Gauss. Let E=M−f. F denotes a failure and P a pass. Every result concerns minimum over the unknown failing heights, not a measurement of their true values.

## Lower endpoint: the odd-f count differs

Put q=floor(f/2). The exact number of minimum-cost orders is
```
binom(p+q,p)                                    for even f,
binom(p+q,p) + p·binom(p+q−1,p)                 for odd f,
```
where out-of-range binomials are zero.

For even f this is the even-run rule. For odd f, exactly one run is odd, and the only forbidden choice is length one outside the first slot. Indeed the first slot starts in state a, every subsequent slot before the first positive charge starts at b. From either state an even run has no charge; an odd run from a ends at c, as does an odd run of length at least three from b. A solitary F from b ends at d. Termination or the next pass charges one at c and two at d. Having already charged one, all later runs must be even; state e cannot occur under this budget. Thus choose slot zero and place q pairs freely, or choose one of p later slots, reserve a mandatory pair there, and place q−1 freely. For f=3,p=1 there are three minimizers, not two.

## Upper endpoint: two exact languages

In the saturated regime f≥1,p≥2f−1 the upper surplus is 2f. Every F must start at state b, the only transition with raw surplus two. This requires one initial P and two Ps between every pair of consecutive Fs. Distribute the remaining passes into the f+1 slots, giving **binom(p−f+1,f)** orders.

In the unsaturated regime 0<p<2f−1 the upper surplus is p+1. Use Gauss's potential (0,−1,1,1,0) on (a,b,c,d,e) for E−p. Equality on every traversed edge forbids exactly b→b via P and d→a via F. The terminal state must be c or d. From a, the only two return loops before leaving permanently are FF or FP. To end at c after those loops use F. To reach d use PF, and the only further excursions returning to d are P F* P F. Thus the precise maximizing language is
```
(FF | FP)* ( F | PF (P F* P F)* ).
```
The maximum count is the coefficient of x^f y^p in
```
[ x + xy / (1 − xy²/(1−x)) ] / (1−x²−xy).
```
Here x records F and y records P. At f=4,p=3 the lower and upper multiplicities are 10 and 3; the full excess distribution in a direct replay is {0:10,2:14,3:8,4:3}. The trivial p=0 or f=0 boxes have only one order.

Direct enumeration through length 16 checked all the stated multiplicities against the five-state recurrence. [An independently concurrent spectrum result](https://github.com/eliottcassidy2000/math/blob/77eb2a25e4373b239c24290c3c6231e1f005e476/research/gilbreath-half-guard-optimal-cost-spectrum-by-counts.md) also describes the interior support and gives a full weighted transfer series. The decompositions here solve the two extremal coefficient extractions in closed form. They do not show which failure patterns or heights consecutive primes produce.

## Three independent archive draws

- [q-adic collision spectrum](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/01-canon/theorems/THM-2352-q-adic-prefix-residue-collision-spectrum.md): support and multiplicity differ. Two extremal costs do not describe how many words attain them, just as distinct residue representatives do not count stabilization plateaux.
- [Roth–Minkowski lattice fence](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/hypotheses/HYP-3062-roth-minkowski-diophantine-lattice-fence.md) is a proof-interface proposal, not an arithmetic input. Its two separate pressure ledgers suggest the exact distinction here: one ledger counts mandatory gaps for saturation, the other tracks tight transitions at the order-dependent boundary.
- [Named-port tournament birth recurrence](https://github.com/eliottcassidy2000/math/blob/b045b7d1ba7f3726bb088a92e1801f109c3c8dc2/05-knowledge/results/positive_source_jacobian_prime_clocks_20261103/TREE_RECURRENCE.md): the archived polynomial counts chronological words, not isomorphism classes. Our exact series likewise counts literal orders, rather than quotienting by runs or reflection.
