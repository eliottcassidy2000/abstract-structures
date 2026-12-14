# One central half-gap defect produces a Pascal-counted reset word

At even width 2m an admissible palindrome is trapped by the mod-3 reflection. Replace the two middle gaps of a constant row a by a−b,a+b. The first difference row is palindromic and the second has a four-cell binary seed. The common driver word, stripping zeros, is a followed by K repeats of b, where K=2^(bitlength(m)−popcount(m)). The prime offsets change at exactly one place.

**Exact local wheel.** Odd primes q≤m must divide a; for m<q≤2m+1 the test is q|a or q∤b. Set a=Kb+p+1 for a chosen normalized parity p, and choose b by CRT so the odd wheel primes all divide a (and b is odd if p=1). This merges the first two normalized heights to one with a primitive positive row at every width. [Proof](https://github.com/eliottcassidy2000/math/blob/12f4b73a12d773abe0949e47bb9db9df1b41b611/research/gilbreath_central_defect_pascal_driver_admissible_all_even_widths.md).

**Boundary.** It is a physical integer difference triangle with no local wheel obstruction, not a guarantee that a prescribed gap row appears among consecutive primes. The binary seed explains the exact edge reads; it does not linearize arbitrary prime-gap triangles.
