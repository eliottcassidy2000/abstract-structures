# A subcubic Catalan tree forces logarithmic optimal support at one target

The [full Mersenne popcount profile](catalan-tree-popcount-exact-degree-barrier.md) needs exponentially growing maximum degree for the shared least-residue test loss. But that barrier is genuinely about **all targets**: a connected balanced tree of maximum degree three can force logarithmic minimum support among the optima for a single target.

For n≥2 take M=4^n−1 and use the least nonnegative residue loss on Z/M. Set
```
h_0=1, h_(j+1)=1−2h_j, so h_j=(1+2(−2)^j)/3.
```
Join the roots of two identical complete binary trees of height 2n−2 by a central edge. The central edge has coefficient h_(2n−2), and every edge coming up from a subtree of height j has coefficient h_j. Internal incident sums are exactly h_(j+1)+2h_j=1 and leaf sums are 1. The roots are on opposite shores and the two copies mirror one another, so the whole tree is balanced. This realizes exactly the subcubic signed Jacobsthal palette h_0,...,h_(2n−2) in the scalar Catalan mass equation. No compensating high-degree stars are needed; repeated column labels can merge by subadditivity.

The n positive even-index coefficients h_(2i)=(1+2·4^i)/3, 0≤i<n, are superincreasing. Their total is n/3+2(4^n−1)/9<M. Thus their subsets yield 2^n distinct targets modulo M, all with a certificate of cost at most n, using 0/1 labels. On the other hand, any cost ≤n assignment with at most s=floor(n/12) supported physical edges can be merged to a certificate on at most s **distinct columns** with the same target and no greater cost. The number of such merged assignments is at most
```
sum_(j≤s) binom(2n−1,j) binom(n,j).
```
Choose the j columns; j positive integer labels of total ≤n have binom(n,j) possibilities. For sufficiently large n this sum is bounded by (s+1)(288 e²)^(n/12)<2^n, using binom(A,j)≤(eA/j)^j and monotonicity of that elementary bound for j≤n/12. Consequently at least one of the 2^n subset targets has no solution of cost ≤n with support ≤s. It nevertheless has an available cost-≤n certificate, so **every minimum-cost solution** requires more than n/12 nonzero edges. Since log₂(M+1)=2n, this is a logarithmic lower bound, at least log₂(M+1)/24.

This construction is existential in the target (one can select the first subset target not present in the short-support register). It uses a common subadditive test table on a simple physical shore host, not the actual Catalan loss table, and does not resolve unrestricted #600. It rules out a constant support bound that depends only on the maximum shore degree even in the tree case. Its companion full-profile theorem is consistent: the Jacobsthal palette does not realize exact binary popcount at all targets.
