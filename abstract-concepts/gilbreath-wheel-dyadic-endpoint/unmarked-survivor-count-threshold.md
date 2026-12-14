# The unmarked critical profile is a Poisson-weighted Gaussian, not a wrapped Gaussian

For rank n conditioned through rank floor(n/2) in the [growing-wheel independent-retention model](https://arxiv.org/html/2612.17568v1), assume the exposed endpoint is between fixed positive multiples of n log n. Let m=n−floor(n/2), L=√m log n, and d_n the density of allowed sites among odd sites in its central wheel block. Thus d_n∼2e^(−γ)/log log n. For dyadic M with d_n L/M→λ∈(0,∞), the total variation between the rank-n endpoint mod M and the uniform odd residue tends to

    (1/2) E | λ^(-1) ∫ φ(t) Π_λ(dt) − 1 |,

where φ is the standard normal density and Π_λ is a homogeneous Poisson point process of intensity λ on the real line. The Poisson process describes a **uniformly selected residue fiber**, not independence of retentions in the actual prime sequence. In contrast, [conditioning on a marked wheel column](https://github.com/eliottcassidy2000/abstract-structures/commit/bcf7dd67ee8c356f52fc2f7387417deba7d868c4) gives a wrapped Gaussian at a different scale. This supplies the constant-ratio profile left open by the parallel [unmarked scale cutoff](https://github.com/eliottcassidy2000/math/commit/984a1c9a2717b264c0d12c6106c87051b0cc8965).

## Why the residue fiber becomes Poisson

Write K=Q/2 for the odd part of the wheel; Q is squarefree, with factor 2 exactly once. For a uniformly chosen residue a among the M/2 odd residues, list the integers in that fiber in physical order. In a fixed rescaled compact interval around the endpoint mean x0, the rescaled spacing is M/L and the number of sites is O(H), H=L/M. After dividing the step M in Z/KZ, candidate eligibility is the coprimality test gcd(U+j,K)=1 on consecutive indices j, with U almost uniform. Indeed the first representative as the odd residue varies runs over consecutive odd sites in one interval of length M. Its mod-K distribution has pointwise ratio 1+O(K/M) to uniform. The initial shift of the physical sampling grid depends on a, but is at most M/L=o(1); hence it only changes bounded-interval counts at boundary points. One may fix the grid phase: for each fixed boundary only at most two candidate positions are in dispute, with expected eligibility O(d_n).

Here are the factorial moments, including the needed averaging argument. For a tuple of distinct indices j_1,...,j_k, with k fixed and indices in a range of O(H), its probability of total eligibility divided by d_n^k is the finite odd-prime singular series
    ∏_(p|K) (1−ν_p/p)/(1−1/p)^k
with ν_p the number of occupied residues modulo p. Truncate at y_0=α log H, with α>0 small enough that the product of primes up to y_0 is O(H^(1/4)). The cutoff A of this wheel is much larger than y_0. The omitted factors multiply to 1+o(1), uniformly over distinct tuples: noncollision factors differ from 1 by O_k(1/p²), and the sum of 1/p over p>y_0 dividing the product of the nonzero pairwise differences is O_k(log H/(y_0 log y_0))=o(1). At each retained prime the average local factor over independent uniform tuple coordinates is exactly 1. For each coordinate constrained to a fixed positive-length rescaled interval, its actual lattice range has length comparable to H and is uniform over the truncated product to relative error O(H^(-3/4)). CRT factors the averages. Repeated tuples can first be excluded because their fraction is O_k(1/H) and the truncated series is bounded by O_k((log y_0)^k). Consequently all mixed factorial moments of counts in disjoint rescaled intervals converge to those of independent Poisson counts with means λ times interval lengths. This proves point-process convergence on compact intervals (factorial moments determine the Poisson laws).

A central compact interval can meet a wheel boundary. Adjacent wheel prime cutoffs are monotone, and their densities have ratio 1+o(1), with periods n^{o(1)}. Replace the two tests on that interval by the smaller wheel. Over uniform residues the expected number of changed sites is O(H)o(d_n)=o(1): use nesting, uniform averaging mod the larger odd wheel and its pointwise comparison above. This extends the same point-process limit through the wheel boundary. The relative perturbation of the survivor retention probabilities on the two blocks is also o(1).

## Turn the point process into total variation

The lattice local limit below gives success-site weight (q_n/√m)φ(t) up to a uniform additive o(q_n/√m), with q_n∼2/(d_n log n). Therefore the likelihood ratio of a uniform odd residue a is asymptotically (1/λ) times the sum of φ(t) over its eligible fiber sites. For a compact interval, the uniformly bounded second moments of the counts (by the variance bound below, or by the factorial-moment argument) give uniform integrability. The omitted tails cost at most their expected likelihood mass, O(A^(-2)) for radius A, and the Poisson integral has the corresponding normal tail. Taking first n→∞ and then A→∞ proves the formula. The integral is finite almost surely and has mean λ, so the displayed probability-scale formula is well-defined.

The model-only result uses the exact distribution of allowed sites when the residue fiber is sampled uniformly, not any postulated Poisson law for consecutive primes.

## Companion: elementary proof of the two outer regimes

In the [growing-wheel independent-retention model](https://arxiv.org/html/2612.17568v1), condition on the exposed history through retained rank floor(n/2), with that endpoint between fixed positive multiples of n log n. Let M be dyadic and observe the *unmarked* odd residue of the rank-n endpoint modulo M. Put

    S_n = √n log n / log log n.

Uniformly over such initial endpoints, TV from uniform odd residues tends to **zero if M=o(S_n)** and **one if M/S_n tends to infinity**. In particular, at the physical Gaussian width √n log n, the unmarked packet is already almost maximally far from uniform. This narrows the [earlier half-exponent bracket](https://github.com/eliottcassidy2000/math/blob/642cc18b717d85bee44b998c46f389b6587c5a51/research/hadamard_granville_growing_residue_packets_20261214.md), and is a different statement from the [one marked wheel column](https://github.com/eliottcassidy2000/abstract-structures/commit/bcf7dd67ee8c356f52fc2f7387417deba7d868c4), which loses a factor Q. The outer proof alone does not address the critical profile. Neither statement asserts an almost-sure coupling at this scale or transfers to actual primes.

## The squarefree wheel variance bound

For odd squarefree K let d=φ(K)/K and C_h(a)=#{0≤i<h : gcd(a+i,K)=1}, with a uniform modulo K. Then

    E C_h=hd,    Var C_h≤hd.

This elementary bound has no dependence on K except d. For t>0, the two-site expectation divided by d² is
    C_K ∏_(p|gcd(t,K))(1+1/(p−2)),
    C_K = ∏_(p|K)(1−1/(p−1)²).
Expand the product over divisors l|K; the coefficient at l is ∏_(p|l)1/(p−2). The sum of (h−t) over positive multiples t of l below h is at most h²/(2l), by the integral of the decreasing linear function (h−lx)_+. Finally
    C_K ∑_(l|K) l^(-1) ∏_(p|l)1/(p−2) = 1.
This bounds the off-diagonal contribution to E C_h² by h²d². The claim was checked by integer counting for 300 pairs (K,h), K in {3,15,105,1155,15015}, h through 60.

## Local endpoint law on the central interval

Let m=n−floor(n/2), x0 be where the conditional expected number of new retentions first reaches m, and L=√m log n. In a fixed physical window |x−x0|≤A L, the model's (F3)–(F4) give mean m+(x−x0)/log n+o(√m), uniformly, because each wheel period is n^{o(1)} and at most a bounded number of blocks occur. Here both the starting endpoint and x0 are of order n log n. In these blocks retention probabilities on survivors are q_n(1+o(1)), with q_n of order log log n/log n by Mertens, and the ratios between blocks tend to one. The Bernoulli count variance is m(1+o(1)), since the largest retention probability on this range tends to zero. Endpoints outside the central window have probability O(A^(-2)) for each sufficiently large fixed A, by Chebyshev at the two deterministic boundary points.

At an allowed integer x inside the window the endpoint mass is its independent retention probability times P(exactly m−1 successes before x). The usual lattice local normal estimate, uniformly here, gives
    mass(x) = (q_n/√m)[φ_normal((x−x0)/L)+o(1)] .
For completeness: invert the characteristic function of the centered Bernoulli sum. On Fourier scale 1/√m the cubic log expansion error is O(m|t|³); off that scale the product modulus is at most exp(−2 V sin²(t/2)), where V∼m. Dominated convergence in the rescaled inversion integral gives the stated uniform o(m^(-1/2)) local error. The number of survivors on the central window is O_A(L/log log n), from periodic counting and Mertens, so the accumulated error in replacing the profile is o(1).

## Average the wheel *after* grouping by the observed residue

For subcritical M it suffices by projection to treat M≫n^0.1: any smaller dyadic M divides such a subcritical dyadic choice. Partition the central interval, separately within each wheel block, into a bounded number (for fixed A and δ>0) of bins of lengths at most δL. Round retained bins down to multiples hM of M, discarding at most O_A,δ(M) sites in all. The discarded mass is o(1) since M=o(S_n) and individual mass is O(1/S_n); nearly empty bins may also be dropped. Equivalently keep bins of length comparable to δL except for at most O(δL) total boundary length, whose mass is O(δ) by full-period counting. Replace the Gaussian profile by a constant in each kept bin, costing O_A(δ)+o(1) in TV.

In a bin of length hM every odd residue contributes h consecutive sites along one step-M progression. With K=Q/2 odd, rescaling by the unit M modulo K turns that count into C_h(a). As the M/2 odd residue names vary, their first representative in the bin runs over consecutive odd sites in its first M entries. Its rescaled value modulo K is within a factor 1+O(K/M) of perfectly uniform, pointwise. Hence the mean absolute deviation of counts from hd is ≤(1+o(1))√(hd), by the variance bound. Here hd tends to infinity: h is comparable to δL/M and d is of order 1/log log n. Thus each bin's residue mass is asymptotically flat relative to its total mass. Taking n large, δ small, and A large proves TV→0. This averaging works at wheel boundaries by treating blocks separately before adding them.

For M≫S_n, the central window carries all but O(A^(-2)) endpoint mass and contains only O_A(S_n) allowed sites, even across block boundaries. Their occupied residue image has uniform measure o(1). Let A tend to infinity after n. This proves TV→1.

The physical smoothing scale and the surviving-site count are not interchangeable. At comparable M and S_n, the preceding Poisson calculation replaces this coarse variance bound.
