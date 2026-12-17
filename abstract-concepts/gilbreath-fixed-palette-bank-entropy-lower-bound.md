# The fixed palette bank has a stricter entropy lower bound than the alphabet bound

The [sharp alphabet count](https://github.com/eliottcassidy2000/math/blob/02551a1088cc086975d90fae6d7bad0671f90dce/research/gilbreath-guarded-palette-exact-integer-alphabet-asymptotic.md) gives about 0.27403 log M reads even with feedback. A **fixed** bank admits a stronger bound: at least **(log 2 / E + o(1)) log M**, with E about 2.34, so the coefficient is about **0.296**. In contrast to counting alphabet symbols, this calculation uses their actual multiplicities under a uniform random input mask.

Use natural logs. Let h_j be the Shannon entropy of Binomial(j, 1/2); put a_r(j)=4(j−1)+r and
```
E_r=4 Σ_(j≥1) h_j (1/a_r(j)−1/a_r(j+1)),    r=1,2,3,4;
E=(E_1+E_3)/2.
```
The maximum entropy of an exact row is (E+o(1))M/log M; the odd-factor families attain this asymptotically. No modulus reduction can increase entropy.

## Count binomial exponent entropies

Under the completely uniform mask the site bits are independent. A prime p>√(4M) occurs to the first power in each eligible factor and never shares that factor with a second prime above √(4M). Thus the large-prime exponents of the returned product are independent Binomial(m_p,1/2), where m_p counts the active sites carrying p. Their joint entropy is exactly Σ h_(m_p). The remaining small-prime coordinates contribute O(√M log M) at most, as for the alphabet bound. Turning on more guards cannot lower any of the m_p contributions: adding an independent Bernoulli variable to an integer variable never lowers its entropy (condition on the added variable). Likewise choose the last address in each residue class.

At maximum address for any fixed j, the number of large primes with multiplicity exactly j is asymptotically the corresponding prime count between 4M/a_r(j+1) and 4M/a_r(j); in an odd family average the two residue classes of primes. This proves the constant for a fixed truncation using the prime number theorem in arithmetic progressions as in the alphabet calculation. For the tail, all levels with multiplicity at least J correspond to p≪M/J; split their multiplicities into dyadic bands [2^i J,2^(i+1)J). Chebyshev's bound at thresholds above √(4M) counts O(M/(2^i J log M)) primes in each band, and h_j≤log(j+1). Thus the normalized tail is O(log(2J)/J), uniformly in M. The weights 1/a−1/(a+4) are strictly convex decreasing for a>0, so (E_1+E_3)/2>E_2>E_4. For a numerical evaluation, a binomial recurrence through J=4096 gives the truncated E=2.3422972; sum the explicit tail bound log(j+1)·4(1/a−1/(a+4)) to bracket the coefficient. Strict improvement over the alphabet bound also follows directly from h_j<log(j+1) for j≥2.

## Fixed-bank consequence and scope

Injectivity forces joint entropy M log 2. By subadditivity, R reports have total entropy at most R(E+o(1))M/log M. If distance D is required, puncture any D−1 rows; the same argument shows
```
R ≥ D−1 + (log 2/E + o(1)) log M.
```
The input must be uniform over all masks and **the bank must be fixed before any reply**. An adaptive row sees the input conditioned on its prior answers; the disjoint-list exponents then need not be independent binomials. Hence this proof does not improve the adaptive constant. It also does not estimate the distribution of masks on actual prime tapes.
