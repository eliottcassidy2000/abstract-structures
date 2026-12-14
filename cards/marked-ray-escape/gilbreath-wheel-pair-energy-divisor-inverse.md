# Common wheel probes recover all pair-energy coincidence classes integrally

The [single-seed wheel inverse](https://github.com/eliottcassidy2000/math/blob/4baac3201daf503379f2c139decd0102188f0995/research/gilbreath_wheel_provenance_inversion_integral_cokernel_20261214.md) needs denominator φ(W). There is a different, smaller transform for the quadratic read of [marked pair energy](gilbreath-shared-driver-pair-energy.md). Let W be squarefree. Give each **named unordered pair** (i,j) an integer weight w_ij, such as its height distance or fold loss. Write S_ij for the set of primes p|W where the two original seed marks coincide mod p. The goal is to recover the total E_S in each exact coincidence class S; this does not try to recover individual pairs within a class.

For each divisor d|W, sum—not average—the retained pair weight over all common phases of the d-wheel. Call this raw total F_D for the subset D of primes in d. The common-phase rule gives
```
 F_D = Σ_S E_S ∏_{p∈D} [p−2+1(p∈S)].
```
The local observation (absent prime / present prime) against (different marks / equal marks) is the matrix with rows (1,1) and (p−2,p−1). Its determinant is 1. Therefore the complete quadratic divisor read is integral and invertible, with **no denominator at all**. This contrasts with the original seed histogram, where every individual phase is needed and the inverse can spend φ(W).

Explicitly first recover cumulative coincidences G_A, the weight of all pairs agreeing at every p∈A, by
```
 G_A = Σ_{D⊆A} F_D ∏_{p∈A∖D} (−(p−2)).
 E_S = Σ_{A⊇S} (−1)^(|A∖S|) G_A .
```
This is ordinary Boolean inversion after removing the known local different-mark baseline p−2. If only average wheel readings are available, multiply each by its phase count first. No independent wheel phase at the two ends is permitted: doing that replaces p−2 and p−1 by a common scalar, destroying the determinant-one direction. The four-vertex XOR analogy is exact for each comparison of two marked seed residues; the mixed energy sums retain its relation to the pair's height weight.

For W=231 and one mark for each of 0,…,230, weighted by absolute mark difference, the raw sums in index order (none,3,7,21,11,33,77,231) are
```
2054360,2739044,10565016,14085456,18675580,24898720,96040560,128029440.
```
The recovered exact-class totals in the same mask order are
```
1071840,526680,172480,97020,101640,60984,23716,0.
```
The final zero is forced because distinct marks in a complete wheel never agree at all primes. The direct replay is to loop over i<j, classify by the primes dividing j−i, and compare the totals with the two inversions. This is a finite admissibility or programmable-phase statement, not a claim that every phase is represented by actual consecutive primes.
