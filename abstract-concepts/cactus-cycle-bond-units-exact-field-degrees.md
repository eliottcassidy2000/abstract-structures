# Exact minimum field degrees for unit bond charges on small-cycle cactus graphs

The [general algebraic specialization](https://github.com/eliottcassidy2000/math/blob/db169afdc7be1ff5d273d3f706ef6c4869ea673c/research/integral-bond-charges-single-algebraic-specialization.md) makes every bond a unit by a product equation. Its field-degree cost need not be close to intrinsic. A cactus (each edge lies in at most one simple cycle) has an exact field degree when its longest cycle has at most seven vertices:

| longest cycle | minimum degree over Q |
| --- | --- |
| none | 1 |
| 3 or 4 | 2 |
| 5, 6 or 7 | 3 |

These bounds include positivity of every root-free bond sum at one distinguished real place. They do not ask for positivity at all real places, which is a [different obstruction](https://github.com/eliottcassidy2000/math/blob/5b000560f6ebf5c960d96d058b4d96b94ea32a05/research/integral-bond-charges-total-positivity-tree-obstruction.md).

## The circle dictionary

On C_v write the balanced charges as cyclic differences of v named prefix points b₀,…,b_(v−1). The bond shores are exactly the nonempty proper cyclic intervals. Their sums are exactly the differences of two distinct prefix points, up to sign. Thus the cycle can be charged over a field K iff O_K has a pack of v points with pairwise unit differences. At any real place order these points strictly increasingly, and assign the unique resetting difference to the marked root. All intervals avoiding the root now have positive sums at that place. At a prime over 2 the v points are necessarily distinct modulo that prime, so v≤2^f≤2^[K:Q].

For v≤4 use the four points 0,1,φ,1+φ in Q(φ), φ²=φ+1. All pair differences are ±1, ±φ, ±(φ−1), or ±(φ+1), which are units. For v≤7 use these seven points in the cubic field with t³=t²+2t−1:
```
0,  1,  2+t−t²,  2−t²,  2−t,  1+t,  1+t−t².
```
The polynomial is irreducible mod 2 and has a real root. All 21 pair differences have norm ±1, checked by the integral multiplication matrices below. A subset gives the smaller cycles. The mod-2 lower bound proves optimality for v=3,…,7. No claim is made for length eight.

## Assemble every block over the same field

Any two distinct edges of a bond lie on a cycle together: connect their endpoints by paths within each of the two connected shores. In a cactus a bond is therefore a single bridge, or the two edges bounding a proper interval in a single cycle. Give each individual bridge balanced charges ±1 and each cycle its balanced prefix-difference charges, using the same field for all blocks. At common articulation vertices sum the contributions. All blocks not split by a bond contribute zero to that bond sum; the unique split block contributes a unit. Root each block at its attachment on the side of the global root (or at the given root if it lies in the block). The root-free bond sum is then positive at the selected embedding. For the lower bound, every cut separating a cyclic interval of a given block extends to a bond by keeping each attached branch with its attachment vertex. Equivalently contract all branches to obtain the cycle and push forward the charges. This proves equality for arbitrarily many blocks, with no compositum degree cost.

For the cubic check, multiplication by a+bt+ct² in basis (1,t,t²) has columns
```
(a,b,c), (−c,a+2c,b+c), (−b−c,2b+c,a+b+3c).
```
Use the integer determinant for each difference of the seven tuples (0,0,0),(1,0,0),(2,1,−1),(2,0,−1),(2,−1,0),(1,1,0),(1,1,−1). Its absolute value is one in every case. In the quadratic field the same seven-point demand is impossible already after reduction above 2. This is an exact finite field-degree result for cactus graphs, not an estimate for Petersen, an arithmetic Frobenius action, or an integral descent.


## The degree optimum and one missing Frobenius lift are compatible

The cubic above is the maximal real subfield of the seventh cyclotomic field: take t=−(ζ₇+ζ₇⁻¹), which satisfies the displayed cubic by the sum of seventh roots of unity. The quadratic is the maximal real subfield of the fifth cyclotomic field. Thus the very same degree-optimal columns admit the canonical commuting lifts σ_p induced by ζ↦ζ^p at every rational prime except 7 (cubic) or 5 (quadratic). All bond units, including their lifts, survive the finite-place tests, including at the single omitted prime. Positivity was for the chosen real embedding of the original column; it does not assert that every conjugate column is positive there. The [one-exception construction](https://github.com/eliottcassidy2000/math/blob/49f38c2cac2478a6a089f5fecce1f5982ae7b286/research/cycle-bond-charges-one-prime-frobenius-exception.md) uses the full cyclotomic field in general. Here the real subfields achieve the field-degree lower bound as well as the optimum of one missing lift, by the [all-prime domain obstruction](https://github.com/eliottcassidy2000/math/blob/87434231604206b72f641a067a9790455f4f667c/research/full-frobenius-arithmetic-bond-charge-tree-criterion.md). For trees there is no exception, and the field is Q.
