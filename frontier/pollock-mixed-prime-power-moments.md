# Mixed Pollock lifts: four simple critical classes

For T_x=x(x+1)(x+2)/6 and O_y=(2y³+y)/3, let D_e(t) be the count of mixed representations modulo p^e divided by p^e, with t uniform and p≥5. The [mixed genus-two variance](https://github.com/eliottcassidy2000/math/commit/59034e418bea4e6b003f7b954bd0c1e0b895fe57) divided by p² is Var D_1. The all-depth continuation is
```
Var D_e − Var D_1 = 4·1[χ(3)=χ(−6)=1]·(p^(-2)−p^(-e−1)).
```
For the density limit, write q=1/p and R=D∞−D_1. When the same indicator is one, choose roots r²=1/3 and s²=−1/6 in F_p. Then
```
E R³ = 4q² + 2(1+χ(−1))χ(−s/r) q³.
```
Otherwise it is zero. The sign expression is independent of the chosen roots. At primes congruent to 3 modulo 4 the four tangent forms split two-and-two; at primes congruent to 1 modulo 4 all four share the same sign, which can be either type (73 split, 97 nonsplit).

## Proof

Multiply the target by 6 and translate the tetrahedral index by 1 to obtain F(x)=x³−x, G(y)=4y³+2y. Smooth residues have constant normalized density above their target digit. Singular pairs require both critical roots. Their critical values are F(±r)=∓2r/3 and G(±s)=±4s/3. The four possible sums are distinct modulo p: an equality would force r=0, s=0, or r²=4s², none of which is possible. Thus each critical target class has *one* singular pair, unlike the homogeneous double hit at zero.

At each pair the two tangent coefficients are 3(±r) and 12(±s). The analytic square-root changes of variable and quadratic counts from the [homogeneous lift](./pollock-local-variance-all-prime-powers.md) apply without change. The variance increments for the four classes are therefore identical, each q²−q^(e+1), and add. For the third refinement moment the four terms are q³ times their split signs on top of the common 4q². The signs are χ(−4s/r) on two pairs and χ(4s/r) on the other two, giving the formula.

Nineteen full mixed histograms at primes 5 through 97 and at precisions with p^e≤1500 verified the variance by integer convolution. The four-sign classification was directly checked at 11, 59, 73, 97.

The earlier FCC/BCC figurate comparison anticipates why mixing changes the critical collision pattern. The 27/125 scale comparison similarly requires preserving actual multiplicities, not just the finite-field image size. The marked elliptic-pencil comparison motivates keeping the mixed trace and the paired tangent types as separate invariants. None of these local statements gives the global Pollock conjectures.
