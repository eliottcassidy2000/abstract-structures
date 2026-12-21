# Local primorial-wheel count down to exponent 0.70542

The elementary symmetric method in [Cauchy's 0.706 note](https://github.com/eliottcassidy2000/math/blob/23ede89cee36f40d247bef029b79a26f4046fb3c/research/cauchy-gilbreath-primorial-short-gap-uniform-706-per-thousand.md) reaches 0.70542 by moving the split and the weight jointly. In that note's precise model (H a power of two, B=P(H+1), endpoint tape B^H A B^(H−1)), the same asymptotic CRT density holds uniformly in every interval I in (0,B) of length at least exp((0.70542+η)H) for fixed η>0. This is not a lower bound on the optimum exponent, a prime occurrence claim, or a Gilbreath proof.

Set s=349/250, z=369/50, k=15471/50000. Keep all acceptable early classes through sH; their modulus contributes (s−1+o(1))H to log Q. In each early class take adjacent Bonferroni levels rounding kH/log H. For the tail use e_r ≤ z^(−r)∏(1+zρ_p), ρ_p=(2H+2−p)/p. After dividing by the independent density, the log relative error is at most (H/log H)(J−k log z+o(1)), where

    J = ∫_s^2 log[(2z+(1−z)x)/(2x−2)] dx
      = [F(2z+(1−z)s)−F(2)]/(z−1) − [F(2)−F(2s−2)]/2,
    F(t)=t(log t−1).

The strict comparison is J<0.61844665<0.61846053<k log z. For these decimal rational endpoints, expand each log via 100 terms of 2∑ u^(2j+1)/(2j+1) with u=(t−1)/(t+1), and use the absolute remainder 2|u|^201/[201(1−u²)]. The total CRT interval rounding error in one early class is at most exp((k+o(1))H); the main term there is ≥exp((k+η+o(1))H). Summing the uniform relative estimates over all early classes recovers the full CRT density. The two exponents add to s−1+k=0.70542; since log B∼H this gives A≤B^(0.70542+ε) for any fixed ε>0 and all sufficiently large H. This tuning only establishes the stated bound.