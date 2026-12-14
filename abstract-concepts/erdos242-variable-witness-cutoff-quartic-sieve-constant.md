# A row-dependent witness cutoff improves the quartic sieve coefficient

The [rational-divisor quartic sieve](https://github.com/eliottcassidy2000/math/blob/bf9fa984a0e17aa2d7765de5707313cafcf0c8ed/research/erdos-straus-short-window-rational-divisor-quartic-sieve.md) uses all reduced ratios b/a with a,b≤S against rows m>3S². Its distinctness argument only needs the square cutoff **at that particular row**. Let a pair start at m≥3max(a,b)² instead. Every admissible pair in a given row still has both entries at most sqrt(m/3), so two distinct ratios have a nonzero cross-difference of magnitude <m. Making the cutoff local does not create a duplicate forbidden residue.

Let L=log log X, M=(log X)^A, S=floor((log X)^δ), with 0<δ<min(1,A/2). Use the same cells modulo 4 lcm(1,...,S), fixing ab|x by m≡−p mod 4ab. Prime weights still come from the [same Siegel–Walfisz estimate](https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/15.0_pp_358_396_Primes_in_arithmetic_progressions_II.pdf), with Y=exp((log X)^ε) and Z=exp(log X/L^6). The total reciprocal modulus mass of each pair is at least
```
log(M/(3max(a,b)^2))/(4ab) + O(1/max(a,b)^2)
```
by 1/φ(m)≥1/m and comparison of the one progression with an integral. The absolute errors summed over pairs are O(log S). No estimate of the original prime variable in arithmetic progressions is used.

Define W(T)=∑_(a,b≤T,(a,b)=1)1/(ab)=(log T)^2/ζ(2)+O(log T+1) by Möbius inversion. By partial summation in t=max(a,b), the total lower modulus mass is
```
(1/4)[ log(M/(3S²)) W(S) + 2 ∫_1^S W(t) dt/t ] + O(log S)
 = [(Aδ²−(4/3)δ³)/(4ζ(2)) + o(1)] L³.
```
The auxiliary reciprocal-prime range supplies (1−ε+o(1))L. For any fixed η below the resulting coefficient, trim the mass in each cell just above ηL^4 before applying upper Bonferroni at k=O(L^4). The overshoot is ≤M/Y, and the total CRT discrepancy is X^o(1) even after summing all cells, exactly as in the [cubic-log trimming argument](https://github.com/eliottcassidy2000/abstract-structures/blob/af2235eee01e5fbf07ce89a79aca7661a6dbf23c/abstract-concepts/erdos242-square-divisor-short-window-cubic-log-sieve.md).

It follows that the exceptional count in the given first-denominator window is O_(A,η)(X exp(−ηL^4)) for every η below
```
 A³/(48ζ(2))                    if 0<A≤2,
 (A−4/3)/(4ζ(2))                if A≥2.
```
Optimize by taking δ to min(1,A/2) from below and ε to zero. The two expressions agree at A=2. For A≤2, this coefficient from the elementary weight is 9/4 times the optimized elementary coefficient from a single cutoff m>3S² (even letting ε tend to zero in both). It is a certified lower coefficient for this sieve, not a sharp arithmetic constant or an all-prime result.

### Independent quartic witness bank from the square-divisor argument

For s|x, every d with minimal square guard s is legal: use e=dq as long as d|s² and q>S divides x. The exact minimal guard is s=∏ℓ^ceil(v_ℓ(d)/2), hence d belongs to precisely one guard and there are 2^ω(s) choices for that guard. If m>5s² for every admitted guard s, different positive d give different q=−1/(4d) mod m. Replace the harmonic guard count by ∑_(s≤S)2^ω(s)/s=(log S)^2/(2ζ(2))+O(log S+1), obtained by expanding 2^ω(n)=∑_(j²|n)μ(j)τ(n/j²) and summing harmonic weights. This independently gives the quartic order at half the displayed coefficient, using the second hyperbola type rather than the signed-ratio target. Combining the two constants requires accounting for their cross-bank collisions; no addition is claimed here.

### Chart-side comparison: threshold for the *whole* rank-r diagonal bank

Using the [joint-cell gcd criterion](https://github.com/eliottcassidy2000/abstract-structures/commit/cd13fe5576ab6822137e603e3ca338f703f1c807), if all distinct rank-r diagonal masks on g sites are offered, a bad surviving subfamily has at most max_{d>1,d|g,d|r} binom(g/d,r/d) masks (zero when no such d). Indeed any common divisor d of its membership cells lets each nonempty cell be partitioned into d-blocks. Every surviving mask is a union of r/d of these g/d blocks. Conversely all such unions for a fixed d-block partition form a bad subfamily of exactly that size. Thus one more survivor guarantees repair. For (g,r)=(8,4) this gives the seven-survivor guarantee for all 70 masks in the [eight-site census](https://github.com/eliottcassidy2000/math/commit/2ff9a8a0d53f07afd0d304a3eea07f3de428781c); it does not classify optimal sub-banks at smaller survivor budgets.
