# Large-modulus prime-difference runs without a height cap

For k=(log X)^theta, depth d log 2 ≤ (1−theta−eta) log log X, and q≥2^d(log X)^(2theta+2eta), the proportion of actual prime starts having k consecutive depth-d cells in one residue mod q is O((log X)^−eta). This remains true when q, the residue and d are chosen at each start. The any-modulus assertion does not include fixed small odd primes or parity.

The temporary cap G=(log X)^(1+theta+eta) is not an input assumption. Charge all raw gaps exceeding G to their disjoint prime intervals and to the at most k+d starts behind each gap. Do this once before taking any union. On the remaining starts every absolute-difference height is ≤G, giving at most 1+G/q integer values per residue. Uniform finite-palette estimates make the union over those short-height cases negligible.

[Proof](https://github.com/eliottcassidy2000/math/blob/fb772a403984e06d200aa114186e3c3193f007d1/research/weil_gilbreath_actual_prime_unrestricted_large_modulus_runs_20261214.md).
