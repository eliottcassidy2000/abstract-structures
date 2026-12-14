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


## Explicit stronger target: n−3 edges by circular bit transitions

In fact use the sum W of **all n positive even-index denominations**. This is an explicit target whose cheapest solutions use at least n−3 nonzero edges; no counting search is needed. Its all-ones-even representation costs n. To see the lower bound, let an assignment for W have cost k≤n (so k is its number of coins) and s active edges. Set S=Σ_j b_j (−2)^j, where b_j denotes the coin count at a physical edge of level j, summed over copies. The defining equation 3h_j=1+2(−2)^j gives, modulo M,
```
2S ≡ 2M/3 + (n−k).
```
Put Δ=n−k. In 2n circular binary digits, 2M/3 is the alternating word 1010…10. Adding Δ changes only its b=ceil(log₂(Δ+1)) low digits and at most the next two digits, since a carry in the untouched alternating tail stops at its next zero. At least 2n−b−3 circular transitions therefore remain (if the bound is nonpositive it is harmless). There is no wrap from this small positive Δ, since n<M/3 for n≥2.

One signed power-of-two addition in Z/(2^(2n)−1) changes at most two circular bit transitions: a carry or borrow flips a single cyclic interval, preserving every internal transition, with only the two boundary comparisons affected. Use the all-zero representative for zero; the possible all-one intermediate representation also has zero transitions. Thus producing this residue from zero requires at least half its transition count in signed powers of two.

The original 2S starts as k signed powers. Pair equal coins on each given physical edge: each pair becomes one signed power at the next binary position. This leaves at most (k+s)/2 signed terms, since an active edge with label b contributes at most ceil(b/2) terms. Combining the upper count with the transition lower bound yields
```
s ≥ 2n−b−3−k = n+Δ−b−3 ≥ n−3.
```
This proof permits arbitrary signs in the auxiliary carry calculation, so it gives a valid lower bound on the original one-sided coin problem. It shows support at least (1/2)log₂(M+1)−3 on this explicit target and subcubic host. Exact support for W was n in a direct dynamic program through n=8, but n−3 is the proved global bound here.


## Exact optimum n: the only one-digit loophole fails modulo 3M

The explicit target W in the previous section in fact has minimum loss n and every minimum-loss assignment requires n edges. Pair at each **denomination** (across physical copies if necessary) and let s' be the number of distinct denominations used; the resulting count is bounded by (k+s')/2. For Δ≥6, b+3≤Δ, so the transition bound yields s'≥n. For Δ=0 the alternating word loses no transitions. For Δ=1,2,3,4,5 the exact losses of transitions, read from the suffix of the alternating word and its cyclic join, are 2,2,2,2,4 respectively, for the applicable n≥Δ and n≥2. Thus except at Δ=1 the count yields s'≥n, so k≥n. The only remaining possibility is k=n−1 and s'=n−1, i.e. a set of distinct levels, each used once.

For those levels the integer S=Σ selected (−2)^j lies between
```
S_min = −2(4^(n−1)−1)/3    and    S_max = M/3.
```
The length of the interval for 2S is M−1. The congruence 2S≡2M/3+1 mod M therefore forces 2S to be its lower endpoint, since 2S_max+1−M=2S_min. This is possible only by taking every odd level and no even level. Let T_o be the actual denomination sum on those odd levels and W the even-level sum. The unreduced identity gives
```
3(W−T_o)=1+2(S_max−S_min)=M.
```
So W−T_o=M/3 is **not** zero mod M. Reduction to 2S mod M had temporarily forgotten this carry; the actual constraint for that equation lives mod 3M. This excludes the last possibility. Since the even-level code uses n coins, any optimum has k=n, and its unperturbed alternating transitions force n distinct denominations and hence n physical edges. Thus the subcubic construction has an explicit exact half-logarithmic optimal-support target at every n≥2.
