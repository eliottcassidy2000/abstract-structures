# Residue-affine entropy/ballot packing (abstract construction)

A reusable form of the [two-ended Collatz ballot packing](https://github.com/eliottcassidy2000/each-problem/commit/12cf93799aecf38aef8fe8da90343d4e03c243f7). The finite branch alphabet, exact residue addresses, logarithmic height slopes and two-ended ballot closure replace the specific binary Collatz data.

Let q>=2 and T maps positive integers to positive integers via T(x)=(a_r x+b_r)/q for x≡r mod q, with positive integers a_r coprime to q and integer b_r satisfying a_r*r+b_r≡0 mod q. Put c_r=a_r/q. Suppose
- max c_r<q, min c_r<1<max c_r;
- (1/q)Σ log c_r<0.

There is a unique t>0 with Σ c_r^t log c_r=0. Let Z=Σ c_r^t, beta=log_q Z. We have 1<Z<q and 0<beta<1 (Z includes at least one strictly greater-than-one term). Let N(Y) count input sites <=Y on any finite or infinite path with no repeated input states. Then uniformly
```
N(Y) = O(Y^beta/(log Y)^(3/2)),
Σ_{visited x>=Y} x^(-beta)=O((log Y)^(-1/2)).
```
This supplies a finite-positive-product cutoff and not termination of the dynamics.

## Proof inventory

1. A length L word is a bijective residue address mod q^L: lifting a start by q^L changes its endpoint by the product of the branch multipliers a_r, a unit mod q, so the q lifts read all q next branch residues. Take L=floor(log_q Y).
2. Affine error through j<=L has absolute value O(max(c_r)^j), which is o(Y/(log Y)^A) for every fixed A, since max c_r<q. Define K_j=K(1+min(j,L-j))^A with A>1/beta. A prefix with Σ log c_r <= −log(2K_j) has endpoint <=Y/K_j. Charge each lag separately to N(Y/K_j) with injective same-lag target times; omit at most L final input sites. Sum the charges, rather than asserting variable-lag injectivity.
3. Under independent letters of distribution p_r=c_r^t/Z the logarithmic walk is centered, bounded, nondegenerate. The exceptional words have every partial sum above −log(2K)-A log(1+min(j,L-j)). Split into three blocks. First and reversed last satisfy logarithmic one-ended barriers, and [Mallein corrected Lemma 3.6](https://www.math.univ-toulouse.fr/~bmallein/publications/brwi.pdf#page=14) bounds their probabilities by O(L^-1/2) and O((1+u+log(2K))L^-1/2) for endpoint bin [u,u+1). The middle block must land in an interval of length one. To get O(L^-1/2), select two letters with distinct c, condition on the locations occupied by this two-letter set and all other letters, and apply the binomial atom bound; the number of these positions is linear in L outside an exponentially small event. At most 1+ceil(1/|log c_r-log c_s|) binomial counts fit the interval. Hence the three-block probability is O((1+u+log(2K))L^-3/2).
4. The reciprocal word probability is exactly Z^L exp(-t*endpoint). Summing the endpoint bins with geometric decay gives O(Z^L L^-3/2) exceptional words; each occurs at most q times up to Y. Induction on integer height closes as Σ_j K_j^-beta can be made <1/(2*2^(3/2)); log(Y/K_j)>=log(Y)/2. The omitted L inputs are negligible. Sum the beta-power tail by dyadic shells.

## A ternary instance

q=3, a=(1,1,5), b=(0,2,2) defines positive integer branches. In this model, 0 mod3 divides by3, 1 mod3 maps (x+2)/3, and 2 mod3 maps (5x+2)/3. All multipliers are prime to 3; c=(1/3,1/3,5/3). The tilted high-branch probability is rho=log_5 3=0.68260619448..., with the other two each (1-rho)/2. Beta=[H_2(rho)+1-rho]/log_2 3=0.76905199590... . The proof bounds literal nonrepeating paths in this distinct dynamical system, not a factor map from Collatz. Example demonstrates the structural role of the alphabet size and branch entropy.

## Limit
For c_max>=q the affine-error estimate needs another idea; for nonnegative average log slope the positive tilt does not exist. Neither failure implies repetition or divergence. The proof uses positive paths; it does not classify negative cycles. The full Plasma distinct-images theorem provides a stronger exponent for its own binary dynamical system, but its more specialized moment machinery is not a hypothesis here.

The same argument applies to arbitrary sets A with T injective on A'⊆A into A and |A−A'|<=C for a fixed finite C. For each lag j, no more than jC sources can first hit the exceptional endpoint(s) before that lag, by backward uniqueness, so exclude at most LC before all lag charges. Each fixed-lag map on the remaining inputs is injective globally. Replace L by LC in the recurrence; all other estimates are unchanged. In particular use all positive periodic sites together, or choose one orbit from each escaping component along with those cycles, when T is injective on that union. This unifies the path and sparse-invariant-set resource bound; no conclusion about the existence of extra cycles.
