# Two-probe rank-one log-line pivot

## Intrinsic structure
Over a complete DVR, take two named observation vectors w,c in a free rank-two module, and a nonzero line generator h. Write A=det(h,c), B=det(h,w), ρ=min valuation of coordinates of h, D=det(w,c). The exact identity
```
(A−LB)w + B(Lw−c) = D h
```
prices any near-intersection of the line and a marked affine family c−Lw. If D is nonzero, the two observations cannot both be blind. If the first term has valuation >v(D)+ρ, then
```
v(B)=v(D)+ρ−min_i v(Lw_i−c_i).
```
This is independent of the size of a global generator. A tied scalar valuation must be resolved in the actual vector coordinates, not by assuming independence or cancellation. If multiple actual indices meet a high-precision congruence A−LB, their difference has valuation at least that precision minus v(B).

At a fixed precision, the map h↦(A,B) is a linear map with the same Smith exponents as the two-column matrix [w,c] (up to signs and swapping columns), hence a two-coordinate observation with an exact image lattice. Primitive h maps to the image lattice outside its uniformizer multiple. This separates the named two-probe joint image from two independent scalar distributions.

## Verified arithmetic instance
[All-skew-scale split-two nonblind pivot](https://github.com/eliottcassidy2000/math/blob/46fb229fc1c1172ba1ec1771abecaa35ca71783d/research/heraclitus-fermat-all-skew-scale-split-two-log-nonblind-exact-pivot.md) gives an explicit determinant valuation m+r+v₂(r) for the two odd-root logs of X³+2^r X²+bX−2^r with b≡7 mod8. The marked rational unit is obtained only after cubing in scale8, or taking the r-th power for general scale. Its bound on the remaining determinant is exact, including the tied valuation branch. This is a proved local/root-level observation plus an actual global rank-one unit condition, not a construction of a shtuka.

[Prior two-anchor Witt cross-ratio loss](https://github.com/eliottcassidy2000/math/blob/8902e7ad5eb9fd9062f7ee3af7f8fe65c600c689/research/weil-witt-two-anchor-cross-ratio-loss.md) is a related marked projection diagnostic. The arithmetic instance differs because it measures the determinant of two logs and the valuation of an affine vector, rather than a finite cross-ratio alone.

## Boundaries
Neither a nonblind log monitor nor an exact Smith image supplies cross-prime gluing, a global height functional, or the actual unpublished absolute-shtuka object. The residue-line certificate is a necessary test and a way to audit comparison maps. It does not prove Fermat primality or any of the announced global conjectures. The variable-modulus Jacobi theorem already rules out the particular positive integral dyadic values used as this example.
