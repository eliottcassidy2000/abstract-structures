# Exact Gaussian constants for capped parity blocks

The [capped-path law](https://github.com/eliottcassidy2000/abstract-structures/blob/d375233e38fc2d283e10db67e9964e4d6138c5a6/research/twin-chowla-one-live-prime-capped-path-law.md) leaves a short constrained block of m reports uniform on one parity class. The Hölder factor m/(m−1) is sufficient, but not sharp at lengths three and four. The exact universal factor is the following one-variable expression:

    K_m = sup_(x>0) 2 log(cosh(x)^m + sinh(x)^m)/(m x²).

More strongly, at every fixed tilt and squared-weight budget the greatest possible exponential moment is attained by equal absolute weights and the positive effective parity.

**Proof.** Write x_i=|t w_i|, and x²=Σ x_i²/m. The parity exponential moment is bounded above by ∏cosh(x_i)+∏sinh(x_i), with equality if the known product sign times the product of the weight signs is positive. Both functions u↦log cosh(sqrt u) and u↦log sinh(sqrt u) are concave for u>0. Their derivatives are tanh(sqrt u)/(2 sqrt u) and coth(sqrt u)/(2 sqrt u). The second decreases immediately; the first decreases because tanh(x)=∫_0^x sech²(v)dv > x sech²(x) for x>0. Apply Jensen separately to the two products. Continuity handles zero weights. Equal weights with the right effective sign attain the result, so the supremum is the least Gaussian variance multiplier.

In particular K_2=2 since cosh² x+sinh² x=cosh(2x). The previously proved [long parity-block bound](https://github.com/eliottcassidy2000/math/blob/b5bbaec9e3cd26ae643b0e1870dcad40d0177491/research/twin-chowla-two-live-prime-cycle-girth-sharp-gaussian.md) gives K_m=1 for m≥5. At m=3 and 4 the supremum is attained at a finite positive tilt: the small-x expansion rises above 1 (respectively 1+(2/3)x+O(x²) and 1+x²/3+O(x⁴)), and the expression tends to zero at infinity. A numerical scan, not used for the proof or as a certified optimum, gives approximately 1.21365 and 1.05675. For independent components, sum K_m times their squared-weight budgets, using factor 1 on independent blocks. This describes the random model, not deterministic Chowla cancellation.
