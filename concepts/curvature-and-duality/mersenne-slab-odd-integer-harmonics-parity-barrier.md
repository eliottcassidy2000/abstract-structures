# Mersenne slabs have odd integer harmonics in every Johnson layer

[Littlewood](https://github.com/eliottcassidy2000/math/blob/24dd7ac333f4a25b9fedf2c0fed39de349c4f9c2/research/littlewood-shifted-two-adic-face-higher-boolean-gauge-cutoffs.md) independently closes the even cubic cases by averaging the integral 0/1 indicator and leaves quintic half-weights 7 and 15. [Hardy's all-face sieve](https://github.com/eliottcassidy2000/math/blob/43cbf685822b7bbbbcb06f4b63ecc4d9aa11d26c/research/hardy-slab-pure-higher-sign-gauges-all-face-sieve.md) leaves them as well. There is a uniform reason why linear integrality tests do not close these rungs: for every Mersenne half-weight m=2^k−1, every pure Johnson layer contains an **everywhere odd integer** harmonic. This is an integer relaxation, not a Boolean construction.

Fix an m-set B and choose d disjoint pairs (a_i,b_i) with a_i inside B and b_i outside. The product H(x)=∏(x_{a_i}−x_{b_i}) is pure degree d: a monomial of lower degree misses at least one pair, whose swap negates H and fixes the monomial. Average H under the permutations preserving B and its complement. At distance r from B the answer is

    h_d(r) = ( Σ_j (−1)^j C(d,j) C(m−d,r−j)^2 ) / C(m,r)^2.

For a nonzero contribution every chosen pair must have exactly one selected name. Choose j reversed pairs, then choose r−j removals and additions independently among the unused names. This proves the formula and establishes purity of the average.

When m=2^k−1, all C(m,r) are odd. The numerator is also odd: modulo two the signs drop, the square collapses, and Vandermonde makes the sum C(m,r). Hence clearing denominators by one odd multiplier gives an everywhere odd integer function F of pure degree d. For d>0 the integer function Y=(1+F)/2 has mean 1/2 on **every** face fixing fewer than d names, and has exact degree d. The integer Bier basis gives an integral multilinear representative. Thus any relaxation using only degree, linear orthogonality, and F≡1 mod 2 cannot exclude a gauge at any Mersenne half-weight: this witness meets those constraints over the integers, not just modulo a finite power of two. Higher congruences imposing F²=1 are not covered.

## The first quintic

At (m,d)=(7,5), the zonal witness F from multiplier 49 is
    49, −1, −1, 1, −1, 1, 1, −49
at distances 0,…,7. Its failure is concentrated in just two antipodal cells. In fact degree five and antipodality already rule out changing only those two cells: the correction would be a nonzero multiple of δ_B−δ_(B^c), whose inner product with x_i is nonzero for i in B. Candidate corrections therefore must reach at least one other shell. Independently, the same construction at (15,5) gives a witness with an odd denominator before clearing. It is not a near-Boolean certificate of existence.

## Three archive connections

- [Half-time Gilbreath carry](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/research/weil-gilbreath-half-time-carry-exact-kummer-read-budget.md): exact divisibility of the linear stencil still leaves the nonlinear late-comparison input. Here exact degree and an odd integer lattice still leave the Boolean square relation.
- [A000568 parity under the Gilbreath update](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/research/nemenyi-a000568-gilbreath-parity-mrb-masked-drift.md): the prime-power sector has a retained bit only after normalization; here an entire zonal harmonic becomes a single constant bit modulo two despite having nontrivial integer shells.
- [Equivariant boundary parity completion](https://github.com/eliottcassidy2000/math/blob/ffb363dbab64a686527d582c8dc3cbdb640638a2/01-canon/theorems/THM-2685-equivariant-kummer-boundary-parity-completion-and-divisor-residue-gate.md): distinguish an integral lift of linear residue conditions from a lift satisfying the stronger boundary law. This is a structural analogy, not a transfer of that theorem.
