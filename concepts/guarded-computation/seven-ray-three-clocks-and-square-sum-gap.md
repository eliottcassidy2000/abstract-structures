# Seven ray: what survives keeping the marked adjacent entries

Let S_k=7·3^k and mark the consecutive pair ((S_k−1)/2,(S_k+1)/2). The first sums are 7,21,63. Three observers have different notions of birth:

- **Signed affine observer.** The lower and upper rails carry 3x+1 and 3x−1. Only alternating rail marks are odd, so the affine identities do not describe two simultaneous shortcut orbits.
- **Binary divisibility observer.** The sums 21 and 63 are first seen as divisors at exponent 6 in 2^n−1; only 63 is itself the exponent-six value, and it brings no new prime. Only 7 and 63 of the sum ray are Mersenne values.
- **Tournament observer.** 7 and 21 are missing as Hamilton path counts, 63 has a strong eight-vertex witness, and ordinal joining with a cyclic triangle continues the scalar ray without supplying an inverse.
- **Square-sum observer.** No lower entry can occur on an edge. Only even upper rungs can connect; the first three pairs give exactly 4+32=6². A large edge from rung k≥4 must jump to at least (2 log 3/log 28)k²−2k. The proof uses a long ternary square-root receipt and a real height bound for the *same* integer.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/c82ce2a42de01384dea56f3b003ee9cc52b86951/research/collatz-seven-ray-square-sum-quadratic-gap-and-mersenne-clock.md). Related: the [Pythagorean 21–63–147 corner](https://github.com/eliottcassidy2000/math/commit/d3a94b8e289856e3db9ea5960defaa88edbb8c44) encodes a different pair of arithmetic directions. Do not infer a common inverse or a descent theorem just because an observer preserves ×3.
