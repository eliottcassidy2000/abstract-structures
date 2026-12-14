# A projector sharpens the stopped Walsh-shell lower bound

For fixed-cut stochastic forecasting in the fair-parity iid cap-two fold, let rho=|1−2q|, and let D be the number of common forecast laws. For error epsilon uniformly over histories, worst cuts require
```
D >= epsilon^(-g(rho)+o(1)),
g(rho) = max_{0<=a<=1} h2(a)/(1+a log2(1/rho)).
```
Equivalently, 2^(-g)+2^(-(1+log2(1/rho))g)=1. At q=1/4 this gives the lower exponent log2(phi)=0.6942419136, versus the [Frobenius shell bound](https://github.com/eliottcassidy2000/math/commit/a0d42c7577b4519858e6a7a34177309bacfd7174) of about 0.6868. Combined with the [mismatch-conditioned upper bound](https://github.com/eliottcassidy2000/math/commit/a863c316b6a7f3dc50751044eb6c10f994807a87) the quarter-bias bracket is about 0.6942–0.8749. These concern uniform fixed-cut prediction of an iid model, not prime gaps.

**Proof.** Use the existing gate reduction: at length j and a cut of width at least j, select histories giving each possible j-bit old offset. Condition on no 1 in j future outputs and apply inverse Pascal. The exact channel T on the cube has Walsh eigenvalue lambda^k on weight k, with |lambda|=rho. Every row of the approximating matrix M differs in total variation from the true row by at most delta=2 epsilon 2^j, and rank(M) ≤ D. Conditioning does not increase rank: it reweights common state laws and the mixture coefficients.

Put n=2^j, k=floor(aj), B=binom(j,k). If D<B/2, take the orthogonal projector P onto the intersection of the weight-k shell with the right kernel of M. Its rank is at least B/2. The full shell projector has diagonal B/n because each character has squared magnitude 1/n everywhere. Since P is dominated by the full projector, its diagonal is at most B/n; by positive semidefiniteness each |P_xy|≤B/n. The trace tests all missing directions at once:
```
(B/2) rho^k <= |tr((T−M)P)| <= (B/n) sum_xy |T_xy−M_xy| <= 2B delta.
```
So D ≥ B/2 whenever delta < rho^k/4. Taking j asymptotic to r log2(1/epsilon) for r<1/(1+a log2(1/rho)) gives the exponent. To optimize, subtract g[1+a log2(1/rho)] from h2(a) and maximize over a: the maximum is log2(1+rho^g)−g. Set it to zero. At rho=1/2 the root satisfies 2^-g+2^-2g=1, so 2^g=phi. The improvement is that total variation pairs directly with an entrywise bound on the null-space projector, without paying a Frobenius dimension penalty.
