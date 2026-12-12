# Reflexive and perpendicular tournament seams

**Encode:** the strict upper and lower halves of an n×n board are marked chord tilings of two (n+1)-tournaments. To include the diagonal, use two (n+2)-tournaments and identify their n length-two chord bits. Reversing just the column frame moves the seam to the anti-diagonal.

**Compose:** a matrix entry is an edge between consecutive shores. Multiply by summing weights of two-step paths through the same middle port. A changed middle matching inserts its permutation matrix: AB→APB. Under reversal the difference is a sum of ⌊n/2⌋ opposite-port contrast products, and that rank bound is sharp.

**Close:** the three omitted matchings f,g,u have relative permutation h=(gf)^(-1)u. Its conjugacy class is invariant under coherent relabelings. At four ports, the reflexive support is a torus; reversing just one seam leaves one circle and four 2-spheres. At five or more ports every such support is simply connected. Restoring every output return kills the four-port winding independently of h.

**Continue:** the visible output can hide any assignment on the n seam positions. A common subsequent product can read all n positions back, so n auxiliary field symbols are necessary and sufficient in the worst case.

[Proof, full small-width table, and exact replay](https://github.com/eliottcassidy2000/math/blob/85030ac0ce498d6fffaca2e7ead9d372b37ddcdf/05-knowledge/results/nemenyi_perpendicular_tiling_seam_and_twisted_triangle_complex_20261212.md). This is a finite marked contraction and a test for proposed gluing, not an absolute shtuka.