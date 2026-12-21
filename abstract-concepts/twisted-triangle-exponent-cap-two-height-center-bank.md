# Two-height blocks lower the exponent-capped twisted-center price

Improve the [scalar wrap bank](https://github.com/eliottcassidy2000/math/blob/b0984cdf30e7ca04424239979583547d453d4f8d/research/lagrange-twisted-triangles-exponent-capped-center-bank.md). For m=2^s triangles and 4≤e≤s+2, put r=2^(s−e+2). There is an exponent-2^e center of order
     
    2^[1+(2e−3)r].
     
For exponent cap 64 this is 1+9m/16 bits instead of 1+5m/8. At cap 32 it already beats the elementary-center budget, giving 1+7m/8 bits. These are upper bounds, not exact capped prices or unrestricted Aut-tower results.

## Local mixed-height return

Use C_(2^e)g ⊕ C_(2^(e−2))h, and define U by
     
    U(g)=g+h,     U(h)=4g+h.
     
The height difference of two makes both off-diagonal maps legitimate, and U is invertible (the matrix has odd determinant −3). It fixes z=2^(e−1)g. Write U=1+N with N²=4; after 2^t iterates write U^(2^t)=a_t+b_t N. At t=1, a_1=5,b_1=2. Squaring gives a_(t+1)=a_t²+4b_t² and b_(t+1)=2a_t b_t. For all t≥1, v₂(b_t)=t and v₂(a_t−1)=t+1: a_t≡1 mod 4 makes v₂(a_t+1)=1, and the correction 4b_t² has strictly larger valuation than a_t²−1. At t=e−2, the h-coordinate b_t of U^(2^t)g vanishes at its shorter height, while its g-coordinate differs by exactly z. Thus U^(2^(e−2))g=g+z. A single g orbit generates the whole block because Ug−g=h.

## Assemble the rotating bank

Use r of these blocks and identify their top involutions in the same even-sum quotient as Lagrange. Each block has 2e−2 bits and identification costs r−1; only one z is kept. Rotate the blocks and apply U upon wrapping. This permutation of the blocks with a seam automorphism respects the quotient, since U fixes the top involution. After m steps the starting g has taken m/r=2^(e−2) wraps, so the central return is exactly g↦g+z. The first 2r orbit positions generate the bank and are among the m central triangle products. Insert this center into the variable-square triangle presentation using the same substitution as in the [original construction](https://github.com/eliottcassidy2000/math/blob/7f31bc333257da3deb5fe9fe7d5f87f755cbc7c0/research/lagrange-twisted-triangle-non-elementary-center-linear-price.md): w_i=J^i g, x_i²=z+2w_i, y_i²=0, t_i=(x_i y_i)^−1w_i. The same construction works for an odd multiple of m by repeating the bank, since the bit returns an odd number of times.

The earlier one-height scalar bank needs twice as many blocks to supply the same return. Here the cheaper direction is two exponents shorter and disappears at the marked return, but it is essential in intermediate iterates. Determining the optimal mixed-height partition under a fixed cap remains open.

## Archive transfers

- [Cubic parity and the FCC/BCC/Petersen charts](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/riemann-cubic-parity-petersen-odd-even-metagraph.md): parity alone may not tell which order-four action survives. Here the two heights are needed for the wrap action, not just the mod-two stencil.
- [Pythagorean weighted winding](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/henriksson-weighted-pythagorean-square-sum-rotation.md): local transfers and the product around one orbit carry different data. Here the actual return is a power of U, not the first local transfer or the order of the block.
- [Prime-shape exponent boxes](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/05-knowledge/results/predecessor_prime_shapes_20261014b.md): the shallow squarefree directions can look unchanged while one deeper valuation controls the balance. Here the h-coordinate vanishes at the final boundary but its lower torsion height buys an extra bit of return period inside each block.
