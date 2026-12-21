# Odd-prime Gilbreath shared fold tensor

**Carrier and marks.** An integer half-gap row, its signed fold sources, and two adjacent outputs at depth H=p^k. Reduce the contraction modulo odd p but keep cell addresses and signed coefficients. Counting only negative comparisons loses where and by how much they occurred.

**Exact bridge.** The raw linear stencil is the difference of its two endpoints modulo p. The remaining fold stencil is the digit tensor from Lucas's test. Each output has B^k raw source addresses for B=p(p+1)/2; the neighboring output shares C(B^k−1)/(B−1) of them, C=p(p−1)/2. A subtract-one borrow is exactly the overlap controller. This is the shared-index mechanism, not an application of the arithmetic tensor geometry preprint's asymptotic norm bound.

**Witness and scope.** Two spans of six consecutive primes have the same span, ordered prime residues mod 12, and sign counts in each row, but their adjacent depth-three output vectors are (1,1) and (2,1) mod 3. Raw coordinate minimality is proved for independent inputs; actual consecutive-prime correlations remain unknown. This is not a proof of Gilbreath.

[Exact proof and prime witnesses](https://github.com/eliottcassidy2000/math/blob/f09153776de0e061a213953250e9bf752b50e83c/research/weil-odd-prime-gilbreath-two-apex-lucas-carry-tensor.md) · [Arithmetic tensor geometry](https://github.com/openai/math/blob/main/preprints/Arithmetic-tensor-geometry-December-11-2026/build/main.tex)
