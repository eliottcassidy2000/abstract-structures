# The thirteen-clock: three real frieze planes, six rational ones

Use the labeled tournament on Z/13 with forward steps H ∪ 7H, where H={1,3,9}, 7H={7,8,11}. A weighted comparison matrix is strictly positive on those steps, negative on their opposites, and skew. Require translations to preserve all weights; the optional stronger symmetry is multiplication by 3. Count planes in a determinant chart F(i,j)=Σ det(v_m(i),v_m(j)): the minimum is half the skew rank, by skew normal form over the coefficient field. Each plane separately obeys the four-point Plücker frieze relation; the sum need not. All row sums are zero, so this preserves the centered score vector.

**Result.** The minimum for strict arc signs plus translation symmetry is three planes over R and exactly six over Q. The three-plane construction already lives over Q(√13) and retains multiplication by 3. With that added symmetry the minimum-rank strict weighting is unique up to positive rescaling. This is not an edit-count result without translation symmetry and does not preserve the unit margins.

## The construction and exact coefficient

Write A=Σ_{h∈H} sin(2πh/13)>0 and B=Σ_{h∈7H} sin(2πh/13)<0. For positive weights a on H and b on 7H, the imaginary Fourier eigenvalues divided by 2i on those frequency orbits are aA+bB and aB−bA respectively. Indeed 7²H=−H. Thus (a,b)=(-B,A) kills exactly ±H and leaves ±7H alive. The other cancellation is impossible at positive weights. Signs can also be read from the rational sine brackets below.

In fact a/b=(3+√13)/2. To check: the cyclic convolution of the unit sign row with itself is −12 on zero, 3 on the nonzero squares, −1 on the nonsquares. This follows by expanding the six positive and six negative step indicators. Thus S²=−13I+J+2Q, with Q the circulant quadratic-character matrix. Its nonzero-frequency eigenvalues are √13 and −√13 in some order: the character sum has norm squared 13 (its autocorrelation is 12 at zero and −1 at nonzero shifts, by the substitution x/(x−t)). Hence the two numbers 4(A+B)² and 4(B−A)² are 13±2√13 in some order. Adding and subtracting gives A²+B²=13/4 and AB=−√13/4. The sine brackets also give |B|>A, which selects the larger root of r+1/r=√13.

## No two-plane translational chart, even without multiplication by 3

Any real skew circulant of rank ≤4 is supported on at most two frequency pairs ±k,±l, with 1≤k<l≤6. A one-pair support can be padded by a zero coefficient. Its signed first six comparisons would be dot products of one coefficient vector with
w_j=(sgn(j) sin(2πkj/13), sgn(j) sin(2πlj/13)).
Here sgn(j)=+1 on {1,3} and −1 on {2,4,5,6}. The following certificate gives three j's a,b,c for each pair; det(w_a,w_b), det(w_b,w_c), det(w_c,w_a) have the same nonzero sign. Their cyclic determinant identity is a positive dependence after a common sign change, ruling out all three strict inequalities.

```
(k,l): a,b,c; determinant sign
1,2: 1,2,3 +
1,3: 1,2,3 +
1,4: 1,3,4 -
1,5: 1,2,6 +
1,6: 1,2,5 +
2,3: 1,2,3 +
2,4: 1,2,3 +
2,5: 1,2,6 +
2,6: 1,2,5 +
3,4: 1,3,4 +
3,5: 1,2,6 +
3,6: 1,2,5 +
4,5: 1,4,6 +
4,6: 1,3,5 +
5,6: 1,5,6 -
```

For an entirely rational check replace the six sines by (465,823,993,935,663,239)/1000 and extend by sine oddness modulo 13. Each error is <1/1000, using 3.14159<π<3.14160 and the sine series through x^19 with error ≤3^21/21!, since 0≤x<3. The resulting determinants all have magnitude >0.24; replacing the rounded sines incurs <0.0041 error per determinant.

## Why no rational symmetric repair works

For a rational circulant, a vanishing primitive Fourier mode makes its rational row polynomial divisible by Φ_13. All nonconstant modes then vanish by conjugation. Its constant mode is already zero by skew symmetry. Thus every nonzero rational skew circulant on these thirteen vertices has rank 12, regardless of the signs. In particular the existing rational and 13-adic sparse circulation repairs cannot also retain exact weighted translations. This separates three different read models: a genuine real sign chart, an exact rational symmetric chart, and an exact rational sparse edit allowed to break symmetry.

## Archive transfers

- [Scalar chord Boolean quotient](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/01-canon/theorems/THM-2197-scalar-chord-coverage-has-a-boolean-deficiency-quotient.md) distinguishes equivariance from an oriented realization. Here the obstruction is arithmetic instead of a reflection, and adding real weights makes a positive equivariant realization possible.
- [Order-27 Artin character test](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/05-knowledge/results/absolute_artin_order27_nonabelian_tame_character_test_20261210.md) organizes local obstructions by entire character packets. This translates to the primitive Galois packet that blocks a rank drop over Q, versus two real packets after restriction of coefficients.
- [Cayley–Delannoy tournament toolkit](https://github.com/eliottcassidy2000/math/blob/cbb51e9e815d6635bcf4713171753caaec0b5353/04-computation/README_cayley_delannoy.md) distinguishes signed entries and their real weights before taking a tournament statistic. Here keeping strict signs and zero row sums but varying margins produces the square-root weighting, so no unit-margin comparison or Hamiltonian count is inferred.

Compare the [all-digit rank-six repair](https://github.com/eliottcassidy2000/math/blob/24aa7611e08b26b05ff95aabf7d915dd610f2ff3/research/cyclic-thirteen-six-edge-exact-integral-rank-six-repair.md) and [score-preserving triangle circulation](https://github.com/eliottcassidy2000/math/blob/aa8b994fc4c186210581a000151e43589b0c280a/research/cyclic-thirteen-score-preserving-lift-sparse-triangle.md). The result concerns the named tournament's skew comparison geometry, not an answer to the geometric Mondrian puzzle or a complexity-class separation.
