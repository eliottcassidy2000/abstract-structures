# Uniform packing loss for slowly growing switch shapes

Extend [the fixed-shape large-sieve obstruction](https://github.com/eliottcassidy2000/math/commit/a3c5d90abb0c1b2642f9f2f6f857df2e707ca9b2). Fix k and C. For each N, allow any single k-point integer shape D of diameter at most (log N)^C. If starts S lie in an interval of length N and S+D is admissible, then, uniformly in D,

    |S| ≪_(k,C) N (log log N)^k / (log N)^k.

The implied constant is independent of the chosen missing classes. Thus growth of the single shape at any fixed polylogarithmic scale does not remove any power of log N from the obstruction (though the log-log factor can matter).

Proof: let Δ be the product of the nonzero pairwise absolute differences. Then log Δ=O_(k,C)(log log N). Outside the primes <=2k and those dividing Δ the shape forbids exactly k distinct start residues. Use the same large sieve and Euler-product truncation from the linked proof, with y=N^δ for a sufficiently small fixed δ(k). The Markov argument for restricting squarefree moduli to at most sqrt(N) is uniform: omitting primes only lowers the expected log modulus.

The full product through y is comparable to (log N)^k, before removing the bad primes. For p>2k the logarithm of the removed factor (1−k/p)^−1 is k/p+O_k(1/p²). For a simple uniform bound, split the bad primes at T=max(3,log log N). Those below T contribute at most log log T+O(1) to Σ1/p; those above T contribute at most log Δ/(T log T)=O_(k,C)(1). Hence the product lost is O_(k,C)((log T)^k), in fact only a power of log log log N. The displayed weaker version avoids small-log conventions; for sufficiently large N the sharper numerator (log log log N)^k is valid.

For a bank using finitely many distinct shapes of diameter at most (log N)^C, partition by the actual shape. If the number of shapes is N-dependent, this proof charges that number as a multiplicative factor; it makes no claim of a uniform obstruction for an arbitrarily large menu. The retained certificate is Δ, not the identities of every bad prime.
