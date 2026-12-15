# Exact relaxation spectrum of the two-shore matching clock

In the [marked F=U+S matching chart](https://github.com/eliottcassidy2000/math/blob/761dcd18071dcf0cdeb1c4809dc62b4a56c10f93/research/fus-two-shore-matching-nine-clock-joint-law.md), retain two shores of m labels each. Each matching is joined to the two alternative re-pairings of any two existing pairs. Let k be the internal pair count on either shore. The full graph is regular of degree D=m(m−1). For m≥2 the projected random-neighbor chain is reversible, with stationary law proportional to (m!)²/(4^k (k!)² (m−2k)!). This is the exact clock with the shore labels kept but individual pair identities averaged out. The underlying matching walk is studied by [Diaconis and Holmes](https://www.maths.tcd.ie/EMIS/journals/EJP-ECP/article/view/105/0.html).

**Spectrum of the shore clock.** The positive-semidefinite projected graph Laplacian has the complete spectrum
```
λ_j = j(2m+1−2j),     j=0,1,…,floor(m/2).
```
The one-step eigenvalues are 1−λ_j/D. The j-th eigenfunction is the unique monic degree-j polynomial orthogonal to lower powers in the stationary law. In particular the centered shore imbalance relaxes exactly at the factor 1−(2m−1)/D per step. For m=3 the projected nonconstant eigenvalue is 1/6, even though the six clean and nine mixed charts have extra internal directions.

**Proof.** Let b(k)=binom(m−2k,2) and d(k)=2k². Write the negative Laplacian as b(k)(f(k+1)−f(k))+d(k)(f(k−1)−f(k)). Here b−d has degree one and linear coefficient 1−2m, while b+d has leading coefficient 4 in degree two. For f=k^j the leading terms are j(b−d)k^(j−1) and binom(j,2)(b+d)k^(j−2). The combined leading coefficient is −j(2m+1−2j); all later terms are lower degree. Thus the polynomial filtration is preserved and is triangular with the stated diagonal. It spans all functions on the finite clock, and reversibility turns the successive monic orthogonal polynomials into eigenfunctions. Endpoint evaluation uses b(floor(m/2))=d(0)=0.

**What survives forgetting.** For a named pair e let I_e indicate that it belongs to the matching. If e is already present, 2(m−1) switches delete it. If absent, exactly one switch creates it. Consequently I_e−1/(2m−1) is a full-graph eigenfunction at the same λ_1. The centered shore statistic is a sum of these observables for e in one shore. Thus the quotient does not invent its relaxation rate, but it does forget which pair produced it. This parallels the [Petersen 11-edge overlap](https://github.com/eliottcassidy2000/math/blob/53c7f61e1c7c1abadbe5c55fdb1996cb8ad42b00/research/paley-nine-conditioned-petersen-seam-divisor-box.md), where the same total retains zero or 25 common trees, and the Rule 90 marks, where a projection may retain an exact evolution law without retaining the configurations that evolve.

This is a finite marked walk identity. It does not extend the arithmetic equality F=U+S to other prime shapes or prove anything about prime-gap correlations.
