# How many erasures can hide several independent Pascal directions?

The [no-carry response spectra](../concepts/guarded-computation/gilbreath-no-carry-response-spectra.md) identify the ternary tensor bank with the n-fold tensor product of the binary even-weight [3,2,2] code. Erasing cells hides an r-dimensional source uncertainty exactly when its set contains the support of an r-dimensional subcode. This is the generalized Hamming-weight question (see [Wei–Yang's foundational product-code paper](https://zenodo.org/records/1260631/files/article.pdf?download=1#page=9)); the additional point here is the shape and count of all minimum deletion masks in the Pascal bank.

Let d=2^n with n≥2. The minimum sizes for dimensions of uncertainty 1,2,3,4 are
```
dimension   cells erased    shape in the ternary address grid
1           d              two choices on every axis
2           3d/2           free on one axis, two choices elsewhere
3           2d             3×3 minus one cell on two axes, two choices elsewhere
4           9d/4           full 3×3 on two axes, two choices elsewhere
```
The respective numbers of optimal sets are 3^n, n·3^(n−1), binom(n,2)·3^n, binom(n,2)·3^(n−2). In particular at depth 16 it takes 24,32,36 erasures to hide two, three or four independent directions, not 24,28 or 32 inferred from individual response weights.

**Lower bound and rigidity.** In an r-dimensional binary subspace U the sum of the individual weights of its 2^r−1 nonzero words is 2^(r−1) times its support size. Pure tensors have weight d, and every nonpure tensor has weight at least 3d/2 by the cited spectra. A 3-space contains at most five pure vectors and a 4-space at most nine. To prove these bounds, slice at any axis not already fixed on all of U. For the three possible nonzero factors at that axis, let U_i be the subspaces with that factor (including zero). They have pairwise zero intersections. In dimension 3, either all three dimensions are at most one, or one is two and the other two are at most one. This bounds the pure count by 3 or 5. In dimension 4, a dimension-three slice contributes at most five pure vectors by the previous bound, leaving at most two others. Otherwise each slice contributes at most three, for a total at most nine. Fixed axes are stripped; an everywhere-pure two-dimensional space can vary on only one axis, because a sum of two pure tensors differing on two axes has rank two on one of them.

For equality in dimension 3 one must have slice dimensions (2,1,1) with all slice words pure. For factors e₁,e₂, write the first two slices as e₁⊗A, e₂⊗B. They span U; the third slice is (e₁+e₂)⊗(A∩B), forcing B⊂A. The two-dimensional A varies on exactly one more axis. Thus U is a 3-space within a two-axis matrix factor, with normal functional equal to a pure tensor. It evaluates to zero at exactly one of the nine two-axis points throughout U. In dimension 4 equality forces (2,2,2), and the same argument shows A=B, giving the full two-axis factor. These explicit spaces attain the weight bounds. The two-dimensional case follows from the same weight sum and the pure-space characterization. The shapes count directly and determine their subspaces.

**Check.** Enumerated the 255, 10,795, 97,155 and 200,787 subspaces of dimensions 1 through 4 at n=3, using reduced row-echelon bases. The minimum support sizes were 8,12,16,18, with 27,27,81,9 attaining subspaces, respectively. The result controls lost linear parity information, not the missing integer comparison signs or consecutive-prime heights.
