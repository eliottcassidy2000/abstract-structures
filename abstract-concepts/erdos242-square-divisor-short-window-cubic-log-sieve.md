# Erdős–Straus: a cubic-log saving in a polylog first-denominator window

**Theorem.** Fix A>0. For some c_A>0, all but O_A(X exp(−c_A (log log X)^3)) primes p in [X,2X] admit a representation 4/p=1/x+1/y+1/z with x the smallest denominator and 0<4x−p≤(log X)^A. This is a restricted exceptional-set bound, not an improvement claim for the unrestricted exceptional set and not a proof for every prime.

The [single-target sieve](https://github.com/eliottcassidy2000/math/blob/149465a8b9a3935fc96d4214045d24db0e34a24f/research/shannon_erdos_straus_polylog_short_first_denominator_20261214.md) gave a saving exponential in (log log X)^2. The [two-target refinement](https://github.com/eliottcassidy2000/math/blob/ccbe9a02286bbb9aa2bf5546ebf590b95b88e8fa/research/shannon_erdos_straus_short_window_two_targets_20261214.md) increases that exponent's coefficient. Here one fixed hyperbola type supplies a growing number of auxiliary-prime classes in each row by keeping a square divisor.

## The extra forbidden residues

For p≡1 mod 4 and m≡3 mod 4 choose x=(p+m)/4. If s divides x and an auxiliary prime q>S≥s divides x, the integer e=s²q divides x². Put b=px. If q≡−(4s²)^(-1) mod m, then t=p²e satisfies t≡−b mod m because p≡4x mod m. Also t divides b²; since gcd(b,m)=1, b²/t≡−b mod m as well. Hence y=(b+t)/m and z=(b+b²/t)/m are positive integers, both larger than x for p>m, and satisfy the reciprocal identity. This is the second row target in factor coordinates. It does not require primes p to be equidistributed in the final CRT moduli.

## Counting in the cells

Write M=(log X)^A, L=log log X. Pick 0<δ<min(1,A/2), S=floor((log X)^δ), H=ceil(5S²), and B=4 lcm(1,...,S). Then B≤4 S^S=X^o(1). Work one cell p≡r mod B at a time, with r≡1 mod 4 and gcd(r,B)=1; excluded non-coprime cells contain no prime in [X,2X] once X>S.

Keep only rows H≤m≤M and choices 1≤s≤S with m≡−r mod 4s. Thus m≡3 mod 4, s divides x, and gcd(m,s)=1. For a fixed m, each such s gives a distinct nonzero auxiliary-prime class modulo m: if the inverse-square residues agreed, m would divide s²−s'², whose absolute value is less than m. For a fixed q>M, different m forbid different residues p≡−m mod q. These two disjointness facts apply in opposite summation orders and are both needed.

Take Y=exp((log X)^ε) with 0<ε<1 fixed, and Z=exp(log X/L^5). The [uniform prime-in-progressions estimate](https://personal.science.psu.edu/rcv4/personal/Publications/MNTI/15.0_pp_358_396_Primes_in_arithmetic_progressions_II.pdf), in precisely the Siegel–Walfisz range used by the single-target sieve, gives a reciprocal-prime sum ((1−ε)L+O(log L))/φ(m) for each (m,s), with summed error o(1), since m≤M≤(log Y)^(A/ε) and MS is polylogarithmic. Consequently, uniformly in r, the full expected forbidden mass μ_r satisfies
```
μ_r >= ((1−ε)L+O(log L)) Σ_(s≤S) Σ_(H≤m≤M, m≡−r mod 4s) 1/m + o(1)
    >= [(1−ε) δ(A−2δ)/4 + o(1)] L³.
```
The last line follows by comparing each progression sum to the integral: its value is log(M/H)/(4s)+O(1/H), uniformly in the residue. We used 1/φ(m)≥1/m. All auxiliary q exceed S and are coprime to B.

## Truncation without an upper bound on the raw mass

Choose a small fixed c>0 so that μ_r≥2cL³ in every coprime cell. In each cell retain whole auxiliary primes in increasing order only until the retained mass first reaches 2cL³. The overshoot is at most M/Y=o(1), as a single q forbids at most M residues. The resulting expected mass is O(L³), regardless of how large the raw mass was.

Apply the upper Bonferroni argument from the single-target sieve with an even truncation k=O(L³) chosen with a sufficiently large constant. The independent upper main term is exp(−2cL³), and the next elementary symmetric term is at most μ^(k+1)/(k+1)! and can be forced smaller. The CRT discrepancy in each cell is at most (1+(M+1)Z)^k=X^o(1), because k log Z=O(log X/L²). Summing the errors over at most B=X^o(1) cells is still X^o(1); summing the main terms multiplies X/B by at most B. Thus the exceptional set in the class 1 mod 4 is O_A(X exp(−c_A L³)). For p≡3 mod 4, m=1 works directly. This proves the stated restricted result.

## What is still missing

The sieve excludes most inputs by aggregating many rows and auxiliary primes. It does not force a witness for each individual coprime cell element. The square divisor s is a preserved register, not a further independent random event.
