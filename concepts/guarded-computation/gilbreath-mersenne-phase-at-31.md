# The Mersenne phase at 31 is not one quadratic character

The [seven-clock quadratic phase](https://github.com/eliottcassidy2000/math/commit/ad0f876eeaf1fd74b8140a27fa7bf37b972e89ac) comes from the fact that powers of two are all quadratic residues modulo 7. At 31 they are only one third of the residues. The exact replacement is a six-valued phase on nonzero labels, grouped into three opposite pairs; the coefficient is controlled by an integral cyclotomic unit.

Put ζ=e^(2πi/31), H=<2>={1,2,4,8,16}, and D(a)=∏_(h∈H)(1−ζ^(ah)). For a≠0, conjugating gives D(−a)=−D(a). Moreover
```
 ∏_(a∈F31*/H) D(a) = 31.
```
Each nonzero exponent occurs once, so this is the value Φ_31(1). Thus the three pairs have magnitudes with product sqrt(31), but none can have the same absolute value as a different pair. To see this, D(a)^2 lies in the real cubic subfield (fixed by ±H). An equality in two of its three conjugates would force all three equal, since the quotient Galois group has order three. Their product is −31, which is not a rational cube. Hence all six D-values are distinct, as are all six Fourier coefficients 1/(31D(a)); the function cannot be one quadratic character. Indeed the Fourier transform of a nonzero multiple of that character has only two distinct coefficients on the nontrivial frequencies.

There is a detail worth keeping: the **ratios** D(a)/D(b) are algebraic units, because each ratio of factors (1−ζ^u)/(1−ζ^v) is a cyclotomic unit. It is the ratios, not D(a) itself, that carry the integral unit structure. Multiplication of the phase label by any unit outside ±H permutes the three squared values, whereas the sign flip preserves their magnitudes. Thus the literal 31-clock refinement of the 7-clock uses a ternary magnitude label and a binary sign. This is about the coefficients of the abstract partition count, not its occurrence on a prime diagonal.
