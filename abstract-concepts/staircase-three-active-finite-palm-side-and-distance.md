# A far cofactor retains a linear sign mark and a quadratic distance mark

**Exact finite law in the three-active staircase model**, refining the [polynomial quotient limit](https://github.com/eliottcassidy2000/math/blob/54d672ad127b925a96ec3eb57ca564eef3cff497/research/hadamard-staircase-far-near-polynomial-quotient.md). Center the active points at −2,0,2 and condition on inclusion of a specified odd inactive point j. For the other point l the exact probability is

```
 P_j(l) = (l−j)^2 w(l)/(j² S0+S2),
 w(l) = 1/[l²(l²−4)²],
 S0 = 3π²/128,  S2 = π²/32.
```

The formula includes l=j with weight zero. The augmented Cauchy determinant gives the numerator up to a factor depending only on j; the mixed term sums to zero by symmetry. For the constants, the active contrasts (1,−2,1) and (−1,0,1) yield reciprocal sums with magnitudes 8/|l(l²−4)| and 4/|l²−4|, respectively. The reciprocal frame is isometric after multiplication by sqrt(C), C=4/π². Thus 64C S0=6 and 16C S2=2.

Two observations of the same near register have different convergence rates:

* Keeping the sign of l distinguishes escapes at +j and −j to order 1/|j|. Conditional on |l|=1, the bias toward the side opposite j is exactly |j|/(j²+1) above 1/2.
* Forgetting the sign gives a mixture: the limiting absolute-location law with weight j²/(j²+4/3), and its l²-size-biased version with weight (4/3)/(j²+4/3). The TV error is therefore exactly O(j⁻²), with a nonzero leading coefficient, not just the general O(j⁻¹). In particular the probability of an internal partner is
  **256/(27π²) · (1−1/(3j²+4))**.

If conditioning also requires exactly one escape beyond radius R, with |j|>R, the extra TV error is uniformly O(R⁻⁵). Indeed the tail of the formula is bounded by a constant times sum over |l|>R of (1+l²/j²)/|l|⁶. This distinction is useful when deciding which sign data a split read must retain. It is not a law about prime gaps.
