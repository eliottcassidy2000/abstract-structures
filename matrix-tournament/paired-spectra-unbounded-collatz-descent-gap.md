# Both paired spectral charts can miss arbitrarily long Collatz descent gaps

**Proved for deterministic finite prefixes of actual Hamilton-path counts.** Start from the two [13-vertex paired regular lifts](https://github.com/eliottcassidy2000/math/blob/7594d73949d915b209a9ebdae6ae16549a4ee313/research/paired_tower_reciprocal_spectrum_and_path_collision_20261213.md) with intrinsic apex and Hamilton counts A=3,669,767 and B=3,670,615. The skew spectra agree both before and after apex deletion. For any L>=13 one can build an equally sized pair retaining both spectral equalities and the intrinsic apex, such that one count stays above its start for L shortcut Collatz steps, while the other drops by step 12. One can also swap the roles, with the dropping bound 13. The padded witnesses are generally not regular as a whole, and this does not prove either large conjecture.

## An ordered sum preserves the two spectra

For a skew matrix M write D_M(z)=det(zI−M), C_M(z)=1ᵀ(zI−M)⁻¹1. The ordered sum with a second tournament matrix N has all orientation signs plus in the upper off-diagonal rectangular block. Its characteristic determinant is
```
D_M D_N (1 + C_M C_N).
```
This is a Schur complement with a rank-one term. The identities of rational functions give polynomial identities after clearing denominators.

A regular skew matrix S has C_S=size(S)/z because S1=0. Its apex deletion M also has a coronal determined by the two spectra. Write S in block form (0,bᵀ;−b,M); regularity gives M1=b. Then, with m=size(M),
```
D_S/D_M = z + bᵀ(zI−M)⁻¹b
        = z(m+1) − z² C_M .
```
Here use b=M1, skew symmetry, and M²(zI−M)⁻¹=z²(zI−M)⁻¹−zI−M. Thus adding a common ordered sum to the two original lifts preserves equality both before and after deletion of the original apex. The original lift is the only size-13 strongly connected component; the added components have sizes 3 and 4. Its apex remains intrinsic.

## Set the Collatz prefix with actual tournament factors

Directed triangles and the strong four-vertex tournament obtained by reversing the first-to-last edge of a transitive order have respectively 3 and 5 Hamilton paths. In the four-vertex case the reversed edge is used in four paths, by assigning each interior vertex to either side of it, and there is one path avoiding it. Appending copies in an ordered sum multiplies the Hamilton count by k=3^a5^b. The residues of 5 generate the subgroup 1 mod 4 in the odd units modulo 2^L (its order is 2^(L−2)); multiplication by 3 gives the other coset. Thus any odd k residue is attainable. A larger representative can be obtained by adding full periods to b.

Use the shortcut map T(n)=n/2 for even n and (3n+1)/2 for odd n. If kA≡−1 mod 2^L, then kA takes L odd steps and increases throughout. The same congruence fixes kB≡463 mod 4096, giving the word 111100110100 and
```
T^12(kB) = (2187 kB + 3227)/4096 < kB.
```
For the reverse direction take kB≡−1 mod 2^L. Then kA≡1327 mod 8192 with the word 1111010101100, giving
```
T^13(kA) = (6561 kA + 9841)/8192 < kA.
```
The residues follow respectively from k≡329 mod 4096 and k≡5785 mod 8192. The path-count factor h has not been varied by an arbitrary integer black box: it is explicitly a product of the two tournament components, and each matched pair receives exactly the same additions.
