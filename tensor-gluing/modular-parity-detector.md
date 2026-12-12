# The mod-3 seam factor is a rank-one comparator

This gives a direct physical read of the three-cycle bank in the [even-registration Smith table](https://github.com/eliottcassidy2000/math/commit/4cbc97a933cb8e73a074ea605012170a7e855ddc) and explains why that read has no degree-one analogue on a five-cycle bank.

Let p be an odd prime and P a permutation of p ports. Over F_p, let W be the sum-zero subspace of F_p^p and let 1 be its all-ones vector. The descended map on
```
Q = W / F_p·1,     dim Q = p−2
```
has determinant sgn(P). Indeed P acts trivially on the constant line and on the sum quotient of the original permutation module. Multiplicativity of determinants in that two-step flag gives the result. Choose a basis and sections of Q once: the entries of the descended matrix are linear in the original permutation-matrix entries. Its determinant is therefore a polynomial probe of degree p−2.

**Sharpness even with arbitrary polynomial probes.** Suppose a polynomial of degree d<p−2 in the permutation-matrix entries were equal to sgn(P). Restrict to permutations fixing one port, multiply by sgn(P), and sum over the remaining S_(p−1). On the left each monomial's signed sum vanishes: if consistent, it specifies no more than d distinct row assignments among the moving ports, so at least two moving rows remain free. Pair completions by swapping those two rows. On the right the signed square sums to (p−1)!, a unit in F_p. Contradiction. This is a separate statement from the sign of a permutation being computable over other rings or from recovering the entire unknown registration.

**Three-port explicit detector.** At p=3 put v=(1,−1,0), with coordinate sum zero. Then
```
sgn(P) = 2 v^T P v   in F_3.
```
The vector spans the one-dimensional quotient, and its pairing with itself is 2. The rank-one reporter uses two signed differences of literal coordinate reads, so each signed difference is synthesized from binary masks. The functional on differences, 2 v^T(P−I)v, is 0 on every even frame and 1 on every odd frame. On a bank of three equal odd Frobenius cycles, first take the orbit-total *per block* transition so that it is the block permutation matrix (read one fixed representative source row and sum over the target cycle, rather than summing every source row and dividing by the cycle length). The reporter then reads that bank independently of internal shifts, even when the cycle length is divisible by 3. In a pair of active banks whose parities must agree, it recovers the same mod-3 sign class on either permitted view that has a three-port bank. In the integer linear quotient this is the missing 3 reported in the Smith table.

**General dimension ladder.** The sign has degrees 1,3,5,9 for p=3,5,7,11. It is literally a volume on the quotient, with two degrees removed by remembering the shared constant direction and the shared sum direction. The collapse of linear parity reports for p≥5 is compatible with full even-frame linear saturation. Higher-degree probes can still distinguish the legal frames; integral saturation never meant the finite sets were identical. This is a finite tensor-port result, not a construction over Spec Z.
