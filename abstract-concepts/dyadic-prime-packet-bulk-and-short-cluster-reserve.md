# Balance a prime packet with bulk groups and a short-cluster reserve

A full dyadic prime packet [Y,2Y] can be split among any fixed number of banks with reciprocal mass spread O(Y^-2). Bulk blocks of consecutive primes first give a coarse balance. Reserve bounded-length prime clusters: their reciprocal contrasts are small enough for fine steps, but Maynard's theorem supplies enough of them to exhaust the coarse imbalance. Assign the largest weight in each block to the lightest bank, and so on. The centered squared mass decreases by a definite multiple of spread/Y² until the target accuracy is reached; then opposite-order assignment preserves the small range.

**Guard payoff.** For k-prime rows and pair guards, use k−1 banks. The exact objective exceeds the perfectly balanced expression by half the squared deviations, giving an O_k(Y^-4) correction, not the general O_k(Y^-2) one. [Proof, including the endpoint bundle for residues in the number of primes](https://github.com/eliottcassidy2000/math/blob/7088e12a747469da17549621d514c25f2b0da59f/research/erdos25-dyadic-prime-packet-guard-balance-via-short-clusters.md).

**Scope.** The reserve is an arithmetic resource of the full dyadic packet; an arbitrary uneven weight list need not have it. This prices the finite certificate and does not establish logarithmic density for unrestricted Erdős #25.
