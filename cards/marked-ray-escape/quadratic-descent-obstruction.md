# Quadratic descent can fail only on the translated Frobenius class

Compare the [explicit F16 obstruction](https://github.com/eliottcassidy2000/math/blob/3a86186ce559f56d6a2323c78681e3b318c048d0/research/grassmann_F16_frobenius_stable_orbit_nonsplit_descent_20261214.md) with the [even-field quadratic coset cycle index](https://github.com/eliottcassidy2000/math/blob/2ba6d94d72545e1d4222637582a27f5e9e432984/research/pgl2_quadratic_frobenius_coset_exact_even_field_cycle_index_20261214.md). Let q be a power of 2, F=F_(q²), G=PGL₂(F), and σ fourth-power Frobenius when q=4, more generally x↦x^q. A stable projective class has at least one lift T∈Gσ preserving a representative. It descends over F iff its lifts include a conjugate of pure σ.

* A pure lift immediately descends. A torus lift is conjugate to gσ with g∈PGL₂(F_q) of odd order d; taking its dth power produces a conjugate of pure σ which still stabilizes the bank. Thus every lift of an **obstructed** class belongs to the one translated coset class.
* In particular the size must be 0 or 1 mod 4, because translated Frobenius has one fixed point and q²/4 four-cycles. Its square is a nonidentity linear involution, so an obstructed bank always has even linear stabilizer. In the complement this residue restriction is unchanged since q²+1≡1 mod 4.
* The smallest extension containing F that repairs any such obstruction is F_(q⁴). Over F no repair exists by definition. Over F_(q⁴), choose a lift in translated form x↦x^q+a with a∈F and a+a^q=1. The polynomial b^q−b=a is soluble there: the image of the F_q-linear map b↦b^q−b is the trace-zero subspace (kernel F_q), and the trace of a from F_(q⁴) to F_q is zero. Conjugate the lift by translation by b to obtain pure σ. In fact the same argument works on any containing extension of even relative degree and none of odd relative degree: if a repairing projectivity existed, its conjugate of σ would have a linear component over F whenever the bank has at least three points. Its restriction to F has order four, which must divide the order of σ on the extension. The smaller banks are already unobstructed.

## A sharp counting envelope for where the obstruction can occur

Let O_s be the number of stable classes of size s with no invariant chart over F. Each such class contributes exactly |G| pairs (B,T), B a representative and T a stabilizing lift, all in the translated type. Indeed each representative has |Stab_G(B)| lifts and there are |G|/|Stab_G(B)| representatives. The translated coset class has weight 1/q. Counting all its fixed subsets, including possible unobstructed classes, gives

    O_s ≤ (1/q) [t^s] (1+t)(1+t^4)^(q²/4).

This upper bound can overcount, and does not say every bank invariant under a translated lift is obstructed. In total O≤2^(1+q²/4)/q. Relative to the stable classes, the [pure-class leading term](frobenius-orbit-asymptotics.md) gives the bound

    O / (# stable classes) ≤ (q²−1) · 2^(−q²/4−q/2).

The displayed relative inequality is exact: the pure-class term alone lower bounds the stable denominator. In particular the outstanding descent obstruction is even rarer than stability, and no middle size congruent to 2 or 3 mod 4 can exhibit it.
