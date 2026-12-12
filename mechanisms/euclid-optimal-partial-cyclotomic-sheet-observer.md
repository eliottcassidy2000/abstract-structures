# Which cyclotomic sheets should a limited observer keep?

Take equal port orbit lengths p^a with a≥1. A sheet means evaluation at one primitive p^j-th root, retaining its full cyclotomic coefficient ring modulo the rational integer p^k (one sheet for each j=0,…,a). A hidden correction is a commuting matrix vanishing on every observed sheet. Count each retained sheet as one unit, irrespective of its degree. This is not a byte or scalar-read budget.

**Exact optimum.** If 1≤r≤a sheets can be kept, their best possible maximum surviving product length of hidden corrections is **ceil(k/r)**. Keep the top r conductors to attain it. In fact, write N_r=1+x^(p^(a−r))+⋯+x^((p^r−1)p^(a−r)). For these r sheets, at each L≥2 the L-th hidden power is precisely p^(r(L−1)) times the norm ideal (N_r), entrywise for matrices. If all a+1 sheets are kept the ideal is square-zero, as in the [full-sheet theorem](https://github.com/eliottcassidy2000/math/blob/262056b5ced678ccc07267555b74cbb4fbbdb58c/05-knowledge/results/littlewood_prime_power_cyclotomic_seam_hidden_digits_20261212.md).

## Attainment by the top consecutive sheets

Put N_j=(x^(p^a)−1)/(x^(p^(a−j))−1), with N_0=1. Divide by the monic top cyclotomic factor. The remainder vanishes mod p^k if the top sheet is hidden, and the quotient is tested on each lower retained sheet at precision p^(k−1), because the top factor evaluates to p there. Repeat r times (a precision of zero imposes no condition). This gives generators p^max(0,k−j) N_j for 0≤j<r, and the unscaled N_r.

The subgroups giving these norms are nested, so N_jN_h=p^min(j,h) N_max(j,h). In an L-fold generator product let J be the largest norm depth used. The final valuation is the sum of the individual costs (scalar exponent plus depth), minus J. If J<r, a factor of depth J pays at least J and every other factor pays at least k; for L≥2 the product vanishes. If J=r and r≥k, all other factors pay at least k and it again vanishes. If J=r<k, every factor costs at least r; taking all factors equal to N_r attains valuation r(L−1). Arbitrary polynomial multiples give the full norm ideal. No nonzero multiple claimed here depends on cancellation: N_r itself has coefficients equal to 1 on its support.

## No other choice improves the lifetime

If an r-sheet bank is not the top r, it omits a level ell≥a−r+1. Put C_ell=Phi_(p^ell)(x) and let H=N_(a−ell)(p−C_ell). This is an integral matrix entry supported on exactly the omitted sheet: evaluations above ell vanish by the norm, those below vanish by the second factor, and the ell-th evaluation equals p^(a−ell+1). Therefore H^L=p^((a−ell+1)(L−1)) H in the integral group ring (evaluation at all sheets is injective). H is primitive: take the coefficient −1 from one of the nonconstant terms of p−C_ell, with no overlap across the norm translates. Since a−ell+1≤r, H^ceil(k/r) survives modulo p^k and is invisible to every sheet of the chosen bank. Putting the witness in a single diagonal orbit block works for any positive number of equal orbits.

For example, at precision p^5 on a length-p^4 orbit, two top sheets allow a product of three hidden corrections but not four. No two-sheet subset can do better. To make hidden products of two always vanish, the minimum per-orbit sheet budget is min(k,a+1). This counts whole sheets; optimizing weighted read cost or mixing unequal orbit lengths is a different problem.

The generator-power formula was independently replayed for p=2,3,5, a=1,…,5, k=1,…,7 and each proper nonempty top bank (315 cases). This complements the [mixed-port full-sheet power calculation](https://github.com/eliottcassidy2000/math/commit/2f558a21b9534c69772b239ab3033d97995bf6be): even at equal orbit lengths, omitting sheets can make two or more hidden corrections interact.
