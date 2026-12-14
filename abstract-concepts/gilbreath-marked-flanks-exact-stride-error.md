# Finite-stride Gilbreath cooling: keep the two flank records

Read [the invariant modulo-four grid](https://github.com/eliottcassidy2000/math/commit/c93d7247965385794568baaef9f89b67d85410f3) alongside [the exact single-block formula](https://github.com/eliottcassidy2000/math/blob/acc422c3edc6f58432db67c916f1fffb1767ed5d/research/fermat_gilbreath_sharp_finite_stride_endpoint_envelope_20261214.md).

- **Carrier:** two nonnegative endpoints a,b and a fixed interior. Each flank is a sequence of absolute folds, with sums S_L,S_R and compositions F_L,F_R.
- **Exact read:** the true apex is |F_L(a)−F_R(b)|. The smallest uniform absolute error compared with |a−b| for both endpoints at least A is max(S_R+F_L(A)−A,S_L+F_R(A)−A). One endpoint at the threshold and a sufficiently large other endpoint witness this.
- **Sharp asymmetric cap:** if the t−1 interior values lie between 0 and B, the worst unguarded errors have endpoints −tB and +(t−2)B. If both anchors are at least 2B, the worst absolute error is only (t−2)B. In the full subtractive regime record the signed debt S_L−S_R; the shared final driver cancels.
- **Boundary:** a one-block height bound is not a repeated arbitrary-stride invariant or a cap for the actual prime-3 wall. The oriented flank mark is needed to read the winning side.
