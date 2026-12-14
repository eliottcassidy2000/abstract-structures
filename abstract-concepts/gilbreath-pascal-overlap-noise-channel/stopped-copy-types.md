# Charge the stopped copy codebook by prefix type

For the fair-parity cap-two Gilbreath fold, the [stopped copy codebook](https://github.com/eliottcassidy2000/math/commit/80db04e08a3f5bc036109584bf121e0443ac5eab) can allocate one joint budget to the probability of the mark configuration and the survival of the gate. For absolute bias rho=|1−2q| in (0,1), this gives a stochastic fixed-cut forecast codebook of size
```
epsilon^(-min(1,gamma(rho))+o(1)),
gamma(rho) = max_{0<=p<=1} [h2(p)+p]/[1+D2(p||rho)] .
```
At rho=1/64 the variational exponent is approximately 0.622696, improving 0.814631 from the rectangular cutoff. This does not match the common-information lower bound or give an online construction.

**Construction.** Sample the Bernoulli(rho) copy markers independently of the fair gate and history. For a prefix of n positions with k marks, put p=k/n and let its charge be n[1+D2(p||rho)], where D2 is binary relative entropy in bits. Store the positions and old-bit values only before the first prefix whose charge exceeds B. At that point ignore subsequent marks. The cutoff exists by n=floor(B)+1, since the charge is at least n. The sampled state defines a common forecast: repeat the stored copies, use fair coins at other sites, simulate the unchanged gate, and use fair outputs after it closes. Include the already-closed forecast as one extra state.

**Error bound.** A discrepancy requires that a prefix not passing the budget fit inside the open gate. For any n,k the probability of that mark count and survival to n is at most 2^(-n[1+D2(k/n||rho)]), by the binary type bound and gate factor 2^-n. There are at most (floor(B)+2)^2 pairs to check. Taking B=log2(1/epsilon)+O(log log(1/epsilon)) with a sufficiently large additive margin gives uniform error at most epsilon.

**Codebook bound.** The retained prefix, even if its charge was not monotone along the path, did pass the test. For fixed n,k the number of its decorated copies is at most binom(n,k)2^k≤2^[n(h2(k/n)+k/n)]≤2^(gamma B). Sum over polynomially many prefix types. If gamma exceeds one, keep the earlier deterministic exponent-one bank. All arguments concern conditioned laws in the iid model. The relevance to prime cones is the budgeting principle: a rare prefix and a late gate should be charged together before summing the cost of its marked comparisons, not treated as two unrelated truncations.
