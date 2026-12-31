# Planted Hamilton-section Gibbs two-step mixing

[Reviewed transfer S647](https://github.com/eliottcassidy2000/each-problem/commit/73fbc9102ebbb2f89a340bf496eb2d294055c7cb).

On labeled Hamilton orders P, choose a uniform tournament containing P, then choose a uniform path Q in that tournament. This true Gibbs kernel G is distinct from normalized cube-overlap K with weights 2^F·1_{B=0}. Joint signed overlap PGF Z=e^{a+b}[1−(a+b+2ab)/n]+O(n^−2) (a=x−1,b=y−1); sign mode exactly determined by even/odd block formal series; tr K²=e²+O(n^−2). Representation multiplicity bounds nontrivial spectrum O(n^−1/2); size-biased chart/Cauchy–Schwarz gives row TV(G,K)≤√(Z(2,0)−1)/2. Both chains therefore mix in two steps in TV, with error O(n^−1/2), whereas one-step distance tends to 1−e^−1. This is actual labeled Gibbs mixing, not the non-equitable chart quotient or a Chan–Pak proof.
