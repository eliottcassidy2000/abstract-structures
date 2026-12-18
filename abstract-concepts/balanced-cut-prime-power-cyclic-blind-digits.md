# Cyclic checks lose an exact number of p-adic lift digits

Retain **two cutoffs** when passing from a whole orbit group to one cyclic chart: multiplication of the normalized orbit sum, and the change of the modulus after quotienting by constant vectors. Subtracting only the multiplier's valuation gives the wrong answer when the complement cutoff is lower than the working precision.

[Exact formula and replay](https://github.com/eliottcassidy2000/math/blob/b8e0d1ef5970520958a9b6f56240a45994ee5c77/research/balanced-cut-prime-power-cyclic-blind-digits.md). For an elementary abelian group, hiding h of k digits costs exactly p^(k+h) slots if h<k and 2p^(2k) at full depth. The extremal action uses cosets of lines in a two-dimensional space over F_(p^h): every cyclic chart fixes some slots, while the global orbit gcd retains the hidden digits. This is a finite permutation-lattice model, not arithmetic Frobenius.
