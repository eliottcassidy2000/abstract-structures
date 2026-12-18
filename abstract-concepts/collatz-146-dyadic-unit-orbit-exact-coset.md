# The Collatz 146 dyadic pin is an exact orbit coset

Start from the [four ideal targets and shared ternary clock](https://github.com/eliottcassidy2000/math/blob/041002b7592c75a82eed51fac0e345edf0238c43/research/littlewood-collatz-146-four-ideal-targets-shared-ternary-clock.md). This note concerns only the final dyadic search in a fixed legal unit phase. It neither finds an ideal generator nor settles the word.

Let D be odd, let α=X+Y√D have integral coordinates with X even and Y odd, and set β=A+B√D, a norm-one integral unit with b=v₂(B)≥2 finite. Replace β by −β if necessary so that A≡1 mod 4. This changes signs only and preserves every squared phase and divisibility test in the cited problem. Write X_n for the √D-free coordinate of αβ^n. Then for distinct integers n,m,

    v₂(X_n−X_m)=b+v₂(n−m).

Indeed, norm one gives v₂(A−1)=2b−1. Repeated squaring raises the B valuation by one, since B_2=2AB and A remains odd; it retains A≡1 mod 4. An additional odd power retains the valuation of B: in the binomial expansion the leading term is k A^(k−1)B, of valuation v₂(B), while the remaining terms have at least triple that valuation. Negative powers are handled by conjugating the unit. So for β^(n−m)=a+c√D we have v₂(c)=b+v₂(n−m) and v₂(a−1)=2v₂(c)−1. As multiplication preserves coordinate parities, X_n−X_m=(a−1)X_m+D c Y_m has valuation exactly v₂(c).

Consequently the map n mod 2^k ↦ X_n mod 2^(b+k) bijects those exponents onto the full residue coset X mod 2^b. In particular:

- If b<76, the dyadic pin is soluble exactly when X≡0 mod 2^b, and the solution is one class modulo 2^(76−b).
- If b≥76, it is soluble precisely when X is already zero mod 2^76, and in that case every exponent works.

Apply it only after choosing the common ternary phase and landing in the integral suborder with the correct parities. In the setting of the source, β can be the cube of the norm-one unit once its stated suborder and coefficient conditions are met. After that, the existence question for the dyadic pin is just the initial congruence; the bit lift serves only to find an explicit exponent. The positive-norm ideal and legal initial phases still require their own checks.
