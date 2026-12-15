# Marked Gram determinants recover the Smith polygon

**Move.** A conventional Gram product can hide a precision loss or create a spurious one by cancellation in residue characteristic p. Give *each physical row and each physical column* an independent diagonal mark before taking the Gram determinant. This retains exactly the information needed for all determinantal divisors, without enumerating all matched subsets.

Let A have m rows and n columns over a discrete valuation ring R, and write X=diag(x_i), Y=diag(y_j) for independent row and column marks. If e_1<=...<=e_r are its finite Smith exponents, form the n-by-n determinant

    G(t) = det(I_n + t Y A^transpose X A).

The coefficient of t^k is

    sum_(|I|=|J|=k) det(A[I,J])^2 product_(i in I) x_i product_(j in J) y_j.

Indeed expand by principal minors and use Cauchy–Binet. No two displayed terms have the same marked monomial. Over the Gauss valuation (the minimum valuation of a polynomial coefficient), v([t^k]G)=2(e_1+...+e_k) for k<=r and infinity for k>r. Thus the lower Newton polygon has slopes 2e_j. This is exact over mixed characteristic and at p=2, not an assertion that an unmarked Gram product faithfully prices the reads.

**One finite random specialization.** Choose all marks independently and uniformly nonzero in a finite residue extension of size Q, and lift them to units of an unramified extension when working over a complete local ring. For each k with a nonzero coefficient, divide its polynomial by the uniformizer to the power 2(e_1+...+e_k) and reduce modulo the maximal ideal. This leaves a nonzero polynomial of degree 2k. The elementary polynomial zero bound on the nonzero grid gives failure probability at most 2k/(Q-1). A single determinant gives all r finite exponents simultaneously with probability at least 1-r(r+1)/(Q-1), assuming enough working precision to see those coefficients. Every specialized valuation is an upper bound on the true valuation, and increasing the available precision only addresses truncation, not cancellation. No random test is needed when retaining the marks formally.

**Sharp sanity check.** At p=2 the single unweighted signless edge has row (1,1). Its only Smith exponent is 0, but unmarked G=1+2t has slope 1. The marked coefficient x_1(y_1+y_2) has Gauss slope 0. For the [weighted triangle collision block](https://github.com/eliottcassidy2000/absolute-shtuka/blob/48ee5acbdf9d246c4cc9f6523285737926fcc671/notes/project11-boolean-singleton-pair-graph-smith.md) with exponents (15,15,19), the marked coefficient valuations are (30,60,98). Its odd-cycle factor 2 is squared in the marked Gram polynomial and recovered exactly on dividing the final slope by two.

**Dictionary.** In the graph slice, the formal coefficient is a generating polynomial for marked rooted trees and odd unicycles, with weight 4 per odd cycle before applying any row or column scale. Switching signs on physical rows or columns leaves every squared minor invariant. For higher Hasse blocks the formula stays valid although the rooted-pseudoforest interpretation may fail. This is a certificate for a supplied integral comparison map, not source arithmetic gluing. It also explains why comparison after collapsing all row and column labels can be too coarse even for a single edge.
