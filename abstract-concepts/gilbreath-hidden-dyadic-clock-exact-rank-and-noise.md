# An exact dyadic clock can be exponentially hard to read

In the iid cap-two absolute-difference model, the [marked Pascal decoder](https://github.com/eliottcassidy2000/math/blob/b41e23e5f524e286ca9b9f4b5fcbec93c56c6ec8/research/gilbreath_zero_run_dyadic_phase_no_finite_hidden_model_20261214.md) and the [exact rational-bias phase bound](https://github.com/eliottcassidy2000/abstract-structures/blob/28cbf937a93880d4e86cf165e3ef1a29ba878775/abstract-concepts/gilbreath-dyadic-prediction-clock/README.md) distinguish run lengths modulo successive powers of two. Here is the complementary **noise cost**, including when the observer gets the whole future instead of selected lags.

Let P(X odd)=1/2, let q=P(X=2 given X even) lie strictly between 0 and 1, let s be a power of two, and let L_n be the law of the edge forecast after n observed zeros. For the first s+1 readings,

    TV(L_n[0:s], L_(n+s)[0:s]) = 2^(-s-1) q |1-2q|.

For the **entire** infinite forecast the distance is at least that and at most 2^(-s-1). Both conclusions hold for any real q, and all n. Thus at fixed biased q, independent forecast episodes need order 2^s samples for constant testing error, even with the full future per episode. The assertion is for already conditioned episodes, not the cost of collecting long zero runs.

### Proof

Initial edge zeros are exactly initial input zeros. Write z for the fresh suffix and J for its first odd coordinate. Output parity is a unitriangular transform of input parity, so the first 1 occurs exactly at J. Before J, the output is the doubled binary Pascal transform of the divided even bits. At J it is 1. After J the maximum-symbol ancestry gate is closed, and every next output is a conditionally fair fresh bit: its latest independent input parity enters with coefficient one. In particular the future after J has the same product law independent of the preceding output and J.

Changing n to n+s preserves every Pascal mask through lag s-1. At lag s the coefficient of the oldest input z_0 toggles, and no other coefficient changes: write the coefficient as binom(n+s,s-i) and use Lucas for bottom index <s, then for s. For J≤s the two complete forecasts can therefore be sampled identically: couple the shared prefix, J, and the fair tail after J. So the only event on which the infinite laws can differ has mass P(J>s)=2^(-s-1), yielding the upper bound.

For exactly s+1 readings, the event J>s is observable as no 1 in the forecast. In that event the first s outputs invert to the same first s divided bits. A mass q of those prefixes have divided z_0=1. Precisely on these prefixes the last output, after subtracting the common known XOR over F2, changes between a Bernoulli(q) and a Bernoulli(1-q) law. The exact distance follows. The same decomposition gives relative entropy 2^(-s-1) q (2q-1) log(q/(1-q)) for the s+1 reads. For the infinite horizon the coupling upper bound gives a lower bound on the number of independent samples via TV of products. Conversely use those observable informative prefixes; after order 2^s episodes there are enough Bernoulli observations, at fixed q, to distinguish q from 1-q with constant error. Direct integer triangle replay confirmed 42 comparisons, s in {1,2,4}, all n below 2s, and q in {1/4,1/2,3/4}.

### Read the gate separately from the divided value

For a power-of-two window W=2^r (r≥1) at the ordinary edge, if there are at most two odd inputs, exactly r+1 named Pascal rows can decide whether the odd set is empty. Pick row W-1 and the r rows W-1-2^j. Their columns have leading 1 and then the complemented address bits, so are nonzero and pairwise distinct. Conversely fewer rows cannot encode W distinct nonzero columns, which are required to detect singletons and pairs against the empty set. An odd-modulus wheel by itself cannot provide the sparse hypothesis: keeping each gap's residue modulo an odd modulus fixes no half-gap parity, by CRT. This is a statement about lifting residue words, not about which lifts occur as consecutive primes. The iid noise cost above also makes no claim about prime-gap frequencies.
