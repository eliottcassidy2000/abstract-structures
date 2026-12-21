# Prime-indexed failures of the adaptive sphere count for even pools

[Gauss's ten-name branch proof](https://github.com/eliottcassidy2000/math/blob/cd195319146a170d194666baeed6642525e8fa75/research/gauss-ten-name-even-pool-adaptive-lies-and-erasures.md) is not only a small example. There are infinitely many even-pool slab sizes passing the ordinary counting bound but failing the first branch (name only), or the second branch (unknown overall reporting sign), already for one wrong reply.

## Universal branch inequality

Write S_e(r)=sum_{j=0}^e C(r,j), interpreting negative e as zero. In a binary adaptive tree with r remaining replies a candidate at discrepancy i requires S_(e−i)(r) distinct continuations (choose future lie positions). These transcript sets must be disjoint. Spent physical copies can only add restrictions. The sizes considered are n≡2 mod 4, so every even pool and its complement have sizes differing by at least two.

For the name only, after the first answer one branch keeps at least n/2+1 names at discrepancy zero and puts the rest at discrepancy one. Its required transcript count is at least

    n S_e(q)/2 + C(q−1,e).

Thus a necessary condition is 2^q − n S_e(q) ≥ 2 C(q−1,e).

With unknown calibration, fix either first reply: for every name exactly one calibrated label agrees and the other disagrees. The second physical pool may depend on this first reply. Its XOR with the selected first pool is still even. For each name, one second-answer branch has one label at discrepancy zero and one at two; the other branch has both labels at one. If a names are of the first type on the selected branch, the weight is

    a [S_e(q−2)+S_(e−2)(q−2)] + (n−a) 2 S_(e−1)(q−2).

The other branch replaces a by n−a, and both are even. Therefore

    2^(q−1) − n S_e(q) ≥ 2 |C(q−2,e)−C(q−2,e−1)|.

For one wrong reply these deficits are respectively at least 2(q−1) and 2(q−3). The signed first split itself does not show the loss.

## Infinitely many actual odd-slab sizes

**Name only.** For any prime p≡1 mod 4, p≥13, set q=p−1 and n=(2^(p−1)−1)/p−1. By Fermat's little theorem n is integral, and reduction mod 4 gives n≡2. The ordinary deficit 2^q−np=p+1 is positive but less than 2(p−2). The first lower instance is 314 names at twelve reads.

**Name plus calibration.** For any prime p≡3 mod 8, p≥11, set q=p−1 and n=(2^(p−2)−(p+1)/2)/p. Again n is integral since 2^(p−2) is inverse to 2 mod p. Because (p+1)/2≡2 mod 4 and p≡3 mod 4, n≡2 mod 4. The ordinary deficit 2^(q−1)−np=(p+1)/2 is positive but less than 2(p−4). Already 46 names pass the ten-read sphere count but some second branch requires 260 continuations in only 256 slots.

For infinitude in the first residue class, take x even and divisible by any finite list of primes 1 mod 4; an odd prime divisor of x²+1 is new and 1 mod 4. For the second take x odd and divisible by any finite list of primes 3 mod 8. Every odd prime divisor of x²+2 is 1 or 3 mod 8 by the quadratic character of −2, and their product with multiplicities is 3 mod 8, so there is a new prime 3 mod 8. The families are explicit lower bounds, not one-extra-read upper bounds and not claims about unrestricted questions meeting volume.

The [normalized Pell address sieve](https://github.com/eliottcassidy2000/math/blob/12605ae97fc47ff1d7dac4500bb9c981d987e859/01-canon/theorems/THM-3858-negative-pell-normalized-three-adic-two-cube-address-sieve.md) supplies a historical example of a residue obstruction to a candidate address; the [dyadic missing-two slab](https://github.com/eliottcassidy2000/math/blob/e2a43c6cd3aab6973162664623bdae67fdb2be05/research/riemann-odd-slab-even-pool-physical-read-budgets.md) is the corresponding clean fixed-budget parity witness; the [Gilbreath marked half-rails](https://github.com/eliottcassidy2000/math/blob/5da4cc3a7bd465232cb4996ccaf4b751e2d5767b/05-knowledge/results/absolute_dyadic_completion_moore_half_rails_20261209.md) distinguish changing a global sign from holding the individual addresses fixed. Here only the reporting model is being analyzed.
