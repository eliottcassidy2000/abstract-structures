# Selberg squares reach k = log X / log log X on actual prime cold runs

The [truncated Bonferroni tradeoff](https://github.com/eliottcassidy2000/math/blob/edd1b8fde062ac3a4f1372e5921f5364d3bd195d/research/gilbreath_cold_near_log_tail_bonferroni_tradeoff_20261214.md) controls long cold runs by restricting the number of primes in an intersection. Replace that restriction by the product size in a positive Selberg square. The number of labels per launch can then be pushed past the most recent constants in that tradeoff.

**Theorem.** Put L=log X and k=floor(λL/log L), with λ>0 fixed. Let ρ be a certified sign-menu base, for example the [rational upper bound 123/100](https://github.com/eliottcassidy2000/math/blob/deae40c54336f82e2c48aaebe9594b39d7a1551f/research/gilbreath_cold_sign_wheel_integer_weights_20261214.md). If

    0 < η < (1/2) log((1+1/(4λ))/ρ),

then there are O_(λ,η)(X exp(−ηk)) actual prime starts in [X,2X] with at least k−2 exact successive step-two full-gap changes. No first-gap cap is assumed. For example λ=1 and η=1/200 work; take b=249/100 and a=99/200 in the proof below. This is a bound on the number of actual starts, not the maximum run or a prime-2 wall bound.

**Fixed offset tuple.** Choose fixed b>2 and a with λ(b−2)<a<1/2. Use the primes L²<p≤L^b and write g_p=ν_p/p for the forbidden fraction, where ν_p is the number of distinct offsets of the k labels modulo p. These numbers are strictly below one. Let I_p(n) be the forbidden-residue indicator and set h_p=g_p/(1−g_p). On the local Bernoulli space the variable f_p=h_p−(1+h_p)I_p has mean zero, variance h_p, and equals h_p on a surviving residue. For a squarefree product d of selected primes let f_d=product_(p|d) f_p and h_d=product_(p|d) h_p. Use R=X^a and

    Φ(n)=sum_(d≤R) f_d(n),   H_R=sum_(d≤R) h_d.

An integer surviving all chosen primes satisfies Φ(n)=H_R. Independent auxiliary Bernoulli variables give E Φ²=H_R: different products are orthogonal and the diagonal contributes h_d. This is used only for the continuous CRT main term, not as an independence assertion about primes.

**Uniform interval error for the square.** Expand each f_d f_e in products of forbidden indicators I_p. For p in only one of d,e, the weighted absolute coefficient sum is at most h_p+(1+h_p)ν_p ≤3k; if p divides both, use f_p²=h_p²+(1−h_p²)I_p and the same bound. CRT counts each indicator product with discrepancy at most a constant times its number of forbidden classes. Therefore the total discrepancy on squaring and summing over the interval is bounded by a constant times

    Σ_(d,e≤R) (3k)^omega(lcm(d,e))
      ≤ (Σ_(d≤R) (3k)^omega(d))²
      ≤ R² product_(L²<p≤L^b) (1+3k/p)²
      = R² exp(O_b(k)).

The middle inequality is Rankin with exponent one, using squarefree d supported only on the specified primes. This is the essential new step: it avoids both a prime-count truncation and a worst-case cost of k for every divisor prime in every term. Thus the number of survivors is ≤X/H_R+O(R² exp(O_b(k))/H_R²).

**Enough divisor weight below R.** Let H_∞=product (1+h_p). The quotient H_R/H_∞ is exactly the probability that an independently selected squarefree prime product is at most R, when p is chosen with probability g_p. Its mean log product is at most

    k Σ_(L²<p≤L^b) log p/p = (λ(b−2)+o(1))L

by [Mertens' first theorem](https://terrytao.wordpress.com/2013/12/11/mertens-theorems/). The strict margin to log R=aL gives H_R≫H_∞ by Markov. For a tuple whose offset span is O(k(exp(ηk)+k)), the pair product D has log D=O(k³). As before, Σ(k−ν_p)/p ≤log D/(L² log(L²))=o(k). Mertens' second theorem now gives H_∞≥exp[(log(b/2)−o(1))k].

**Sum over actual launches.** First gaps g>exp(ηk) cost at most X exp(−ηk)+1 by disjointness. For the rest there are O(exp[(η+log ρ)k]) marked offset tuples, and all actual labels exceed the sieve primes. Choose b satisfying 2ρ exp(2η)<b<2+1/(2λ), then a as above. The survivor main terms give O(X exp(−ηk)); the aggregate square error is X^(2a+o(1)), smaller than that. All choices are allowed whenever the displayed inequality on η holds. In the concrete example λ=1, η=1/200, the expected log-product coefficient is 0.49<0.495 and log(2.49/2.46)>0.01.
