# Redundant prime holes give a stretched-exponential tape bound

Extend the [one-hole large-sieve argument](https://github.com/eliottcassidy2000/math/commit/6221c78b8b936a92e73f2a4dea2e91f8f49865db) and the [switch-bank count of unavoidable holes](../cross-fold-seams/erased-switch-common-prime-holes.md). Fix k>=1. If an n-label integer tape of gap cap G misses at least k residue classes at every prime p>k (it suffices up to sqrt(n)), then

    log n = O_k((G+1)^(1/k)).

This is a stronger bound for tapes with redundant holes, not an assumption valid for arbitrary consecutive primes. The same bound holds uniformly for each switch setting if its residue graph has at least k unmarked tree components at each relevant prime.

**Proof.** If b_p<p residues are missing modulo p, let f_p be 1 at all other residues and -(p-b_p)/b_p on the missing residues. Its mean is zero and its normalized squared norm is (p-b_p)/b_p. For squarefree q, the CRT product of f_p for p dividing q equals 1 on every tape label. Its Fourier frequencies all have exact denominator q, since every local factor has zero mean. Its squared norm is the product of the local norms. Pairing the product with the exponential sums of the tape and applying Cauchy–Schwarz forces at least n² times product b_p/(p-b_p) energy at denominator q. The [additive large sieve](https://doi.org/10.1112/S0025579300004708) therefore gives, for span D and Q<=sqrt(n),

    n sum over squarefree q<=Q of product_(p|q) b_p/(p-b_p) <= D+1+Q².

For this lower bound omit primes <=k and use k/(p-k) for the others. The resulting sum grows as c_k (log Q)^k with c_k>0. Here is an elementary proof of its order. Convolve the squarefree weight with the inverse of the multiplicative weight tau_k(n)/n (tau_k counts ordered factorizations into k factors). The residual Euler factor at p>k is (1+kz/(p-k))(1-z/p)^k; its coefficient of z is O_k(p^-2), and the sum of absolute values of higher coefficients is O_k(p^-2). The finitely many omitted primes give only polynomial factors (1-z/p)^k. Thus the residual series is absolutely summable, and its total is the positive product of these factors at z=1. The summatory function of tau_k(n)/n is (log Q)^k/k!+O_k((1+log Q)^(k-1)), by inductive summation against the harmonic series (or integrating the decreasing function (log(Q/t))^(k-1)/t). Dividing the convolution by (log Q)^k and using dominated convergence gives c_k>0. Finally D<=G(n-1) and Q=floor(sqrt(n)), which yields the bound.

For k=2 the gain is from exp(O(G)) to exp(O(sqrt(G))); it is lost if the second hole is only available after changing the switch setting. More generally the displayed denominator weight lets one charge uneven multiplicities without pretending that every prime supplies the same number of omissions.
