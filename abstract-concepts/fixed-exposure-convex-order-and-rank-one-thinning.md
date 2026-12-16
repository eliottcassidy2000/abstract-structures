# Fixed exposure: order the wheel before interpreting the spectrum

A [marked wheel](marked-wheel-risk-and-extension-compatibility.md) can switch to count-only thinning when no remaining modulus identifies two live sites or a live site and an endpoint.

**Dictionary.** A step removes at most one of j live sites, with probability js; its exposure is −log(1−s). At fixed total exposure the final mean is fixed. Balancing two exposures transfers an equal amount of probability from the middle outcome to each extreme, and every later step preserves discrete convexity. Thus more balanced exposure vectors raise the probability of full clearance, whenever majorization compares them. Separately, the Bernoulli parameters of the count move by a rank-one positive-semidefinite subtraction. These two statements compare *step inputs* and *spectral outputs*, respectively; they are not the same majorization order.

**Failure case.** With endpoint 0 and live sites 1,6, a shared residue modulo 5 induces a positive covariance that survives every finite collision-free tail of primes ≥7, before conditioning on the shared-residue choice. The count then has no two-factor Bernoulli representation. This is a conditional CRT comparison, not a law of prime occurrence.

[Proof and cap-83 replay](https://github.com/eliottcassidy2000/math/blob/16b550d2a16a671aeeff818bd03b13fd3e43a2a7/research/gilbreath-tail-rank-one-interlacing-and-fixed-mean-order.md).
