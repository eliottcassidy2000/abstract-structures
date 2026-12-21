# Alternating pullback: split the tested form, then count its radical images

A binary register of the form \(X^TBX\) need not be uniformly distributed when \(X\) is uniform, even if every register is realizable. For a target of rank \(2s\), choose a symplectic frame for its nondegenerate part first. Its radical must map to an isotropic subspace of that frame's perpendicular complement. Count by the dimension of the image, and then count the surjections onto each isotropic image. Radical coordinates of \(B\) are free.

The same approach handles affine pairings \(D_{ij}=B(x_i,x_j)+l(x_i)+l(x_j)\). If \(l\) lies in the image of \(B\), translate all \(x_i\) once. Otherwise center at a reference vertex: only the rank of the centered matrix matters, and the free bits on the reference edges are carried by one radical coordinate.

This separates three questions: which states occur, how many physical realizations each state has, and what distribution a randomized choice of physical realization induces. Equal-sized fibres are an extra claim, not a consequence of surjectivity.

Example: the minimal four-vertex border for a five-vertex tournament core realizes all 1,024 top endpoint registers. The zero adjusted register has 14,416 cross orientations; each of the 868 full-rank registers has 720. This census is for labeled cross orientations, not unlabelled tournaments, and for top coefficients rather than full Hamilton counts.

[Endpoint register construction](https://github.com/eliottcassidy2000/math/blob/b93536044b4b3c4314df388b2863235cc4747039/research/hadamard-chan-pak-single-probe-endpoint-rank.md).
