# The tribonacci return clock loses its extra factor of three

The hypothesis “irreducible, p ≡ 1 mod 3, and state order p²+p+1” in the [three-coset note](https://github.com/eliottcassidy2000/math/blob/66187eaaccd745a89fdac7a80245fd47af7810a9/research/euler-chan-pak-tribonacci-projective-cubic-cosets.md) never occurs for the Chan–Pak return polynomial. Its projective incidence theorem is still useful: at the largest **actual** possible order, each projective point is visited once, not three times. There is one singular phase in the exceptional coset on the natural period, not three. Here “singular” means the value and normalized first marked derivative both vanish modulo p; it does not imply that the phase lifts.

## The polynomial identity

Let θ be a root of f(X)=X³−X²−X−1, and let w=1+θ⁻¹. In the cubic ring,
    
    θ⁴ = 2θ²+2θ+1,     (θ+1)³ = 2θ⁴,     w³ = 2θ.

At an irreducible odd prime, N(θ)=1 and N(w)=−f(−1)=2. Put M=p²+p+1 and take p ≡ 1 mod 3. Then
     
    θ^(M/3) = w^M / 2^(M/3) = 2^(1−M/3) = 1,

because M/3−1=(p−1)(p+2)/3 is a multiple of p−1. This is an exact identity at every eligible prime, not an order census. Since M is divisible by 3 but not 9, the actual state order T divides M/3 and is coprime to p−1 (the gcd of M and p−1 is 3). Hence its projective order is T too. No two distinct states on the genuine mod-p orbit are scalar copies. For p ≡ 2 mod 3 the older maximal-period assertion is unaffected.

## What survives in the incidence argument

The projective quotient is the cyclic group of order M. Let d=M/T, put the coset indices in Z/d, and let n_i be the zero-line occupancies. The unique quotient of an ordered pair on the line gives the full coset autocorrelation:

    Σ_i n_i n_(i+j) = M/d + p·[j=0],
    Σ_i (n_i−(p+1)/d)² = p(1−1/d).

At j≠0 there are exactly T possible nonidentity quotients in that coset; at j=0 there are T−1 nonidentity quotients and p+1 identical point pairs. This uses the projective difference property proved in the linked note. At d=3 the previous squared-difference law remains exactly valid. The counts n_i themselves, not 3n_i, are the zero-phase counts per genuine period.

With β_T=(θ^T−1)/p mod p nonzero, its trace is zero and it cannot be scalar. The value and derivative lines have exactly one intersection; exactly one coset therefore has one singular phase and all others have zero. Two independent reads likewise have joint counts 1,0,0 on the three natural clocks at d=3. This corrects the period normalization in the [exact unordered count argument](https://github.com/eliottcassidy2000/math/blob/6ff9cbb4ebeb70d5ccdaa652eb5489e31c17910b/research/littlewood-chan-pak-cubic-clock-exact-unordered-phase-counts.md), not the unordered projective counts.

Even at higher precision the old M clock only pads the natural one when T=M/3. Put A=θ^T in the unramified p-adic cubic ring. The marked read at residue t+jT of the old M period, j=0,1,2, is exactly F_t(3u+j), where F_t(v)=ℓ(θ^t A^v x). Indeed θ^M=A³. Thus the three evaluations have identical lifting behavior after an invertible p-adic change of parameter. In particular β_M=3β_T; binomial quadratics at padded residues change coordinates, not their number of roots.

## Replay on the three tournament return seeds

Counts modulo p on period T, and modulo p² on period pT, respectively. Choosing the same phase origin for each read is enough for this census. The four cubics have no roots modulo p; division of T by any prime factor fails the order check. The three seeds come from the [projective phase theorem](https://github.com/eliottcassidy2000/math/blob/4f7b72463ee7b1121e0d88c276f4202d8c9ed320/research/chan-pak-tribonacci-return-projective-root-phases.md).

| p | T | II | IP | PP |
|---:|---:|---:|---:|---:|
| 31 | 331 | 12 → 12 | 13 → 13 | 7 → 6 |
| 37 | 469 | 16 → 16 | 16 → 16 | 16 → 16 |
| 67 | 1519 | 21 → 20 | 21 → 20 | 21 → 20 |
| 97 | 3169 | 28 → 28 | 28 → 28 | 28 → 28 |

Replay pseudocode: start v at (81281,95481,190337), (82467,97335,193995), or (83673,99225,197721). Reduce modulo q before reading, count v[0]=0, then set v=(v[1],v[2],sum(v) mod q). Use q=p for T reads and q=p² for pT reads. The order results can be checked by reducing X^e modulo f for e=T and e=T/r for each prime divisor r of T.

This is a local correction and an exact period bound for the Chan–Pak construction. It does not settle prime attainment or prove which primes attain T=M/3.
