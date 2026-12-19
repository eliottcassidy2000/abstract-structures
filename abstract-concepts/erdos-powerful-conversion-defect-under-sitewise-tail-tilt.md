# Erdős 367/935: the conversion deficit under the sitewise tail tilt

Fix window width k. Write P and Q for the sitewise and whole-window powerful products, R=Q/P, and M_k=max R. First take the natural-density conditional limit given P≥T as T→∞, using the [prime-by-prime half-moment law](https://github.com/eliottcassidy2000/math/blob/2a3700f7cae4986822c03fd1bee91fa49eb2f339/research/riemann-erdos367-935-extreme-window-congruence-tilt.md). In that tilted law put D_k=log(M_k/R). Then let k→∞. Both the typical deficits and the exact maximum probability have new scales:

    E[D_k] ~ μ k,              μ = ∫₀¹ E_x[D] dx ≈ 1.359,
    Var(D_k) ~ v k log k,      v = ∫₀¹ Var_x(D) dx ≈ 0.345,
    (D_k−E[D_k])/sqrt(v k log k)  =>  N(0,1),
    log Pr(D_k=0) = −(J+o(1)) k/log k.

The ordinary uniform-phase mean deficit is smaller, about 0.884 k. This is a law under extreme sitewise sampling, not an upper bound on the maximum individual powerful product.

## The local count is only three-valued, but prime-square marks survive the tilt

Let x=p/k, q=floor(1/x), and a={1/x}, away from integer reciprocal points. For fixed x∈(0,1), the local deficit D=maxΔ−Δ in the exponent of p has the following limiting probability-generating polynomial:

    G_x(z) = [a +(a(q+1)+1−a)z + (1−a)q z²]/(1+q+a),   q≥2;
    G_x(z) = [a +2a z +2(1−a)z²]/(2+a),                 q=1.

Each is normalized at z=1. To derive them, condition on the count c of multiples of p in a mod-p class. That count is q or q+1, with probabilities 1−a or a. Since p²>k in any compact scaled band, at most one site can be a square hit, with probability c/p in the class. If it is hit, the conditional half moment of the p-power is p+sqrt(p). The unnormalized tilted masses of b=0,1 therefore tend to 1,c. When q≥2 the deficit is (q+1−c)+b. When q=1 and c=1 the deficit is 2 regardless of b, because the conversion has no extra p at a unique hit. For q=1,c=2 the deficits are b. The two formulas follow. In the uniform law b usually vanishes in this band; its deficit mean at x is 1−a for q≥2, and 2(1−a) for q=1. The tilted mean is larger almost everywhere.

For all p<k, the local deficit lies in {0,1,2}: if all classes have c≥2, both c and b vary by at most one; otherwise c is 1 or 2. Thus the contribution from p≤εk to the mean or variance is O(εk) or O(ε k log k) respectively. On compact scaled bands the prime number theorem gives the two integrals (using weights log p or (log p)²). The reciprocal-integer points have measure zero; the actual primes dividing k have negligible weight. Bounded summands of magnitude O(log k) make the Lindeberg condition automatic, proving the stated normal law centered at the exact tilted mean.

## Deviations and the exact maximum

The same argument yields the entire logarithmic moment function at speed k/log k:

    lim (log k/k) log E[exp(t D_k/log k)] = Λ(t) = ∫₀¹ log G_x(e^t) dx

for every fixed real t. Indeed each prime contributes log E[p^(tD/log k)], the compact bands converge as above, and the primes p≤εk cost at most 2|t| Σ log p/log k. Exponential tilting and the same variance bound give a matching lower rate at each interior value Λ′(t), and Chernoff gives the upper rate. Hence for 0<d<2 the local large-deviation rate of D_k/k is sup_t(td−Λ(t)). The bounds on each G give Λ′(−∞)=0 and Λ′(+∞)=2.

The event D_k=0 is more precise than a limiting open neighborhood. At p>k/(log k)², its tilted local probability is exactly

    ρ(1−m/p)/(1+(k/p²)(p+sqrt(p)−1)),

with m=ceil(k/p) and ρ the Haar frequency of c=m (take ρ=1 if p divides k). The resonance estimate from the [tail-ratio note](https://github.com/eliottcassidy2000/abstract-structures/blob/528c10f2d6e2e77d5f464b6646170d3101443b82/abstract-concepts/erdos-367-935-tail-ratio-square-root-extremal-conversion.md) justifies averaging its log as p/k varies; the limit is the integral of log G_x(0). For the smaller primes, a maximizing residue class exists modulo p². Choose h minimal with p^h≥k, h≥2. Across classes modulo p^h, the valuations truncated at h contribute exponents differing by at most h, since their sum is 2c₂+c₃+…+c_h with c_j the count at level j. The excess beyond h comes from at most one site and multiplies the half moment by at most 1+1/sqrt(p). As h log p=O(log k), the tilted mass of any fixed mod-p² class is at least exp(−O(log k)). Summing these logarithmic costs over p≤k/(log k)² gives o(k/log k).

Therefore Pr(D_k=0)=exp[−(J+o(1))k/log k] with

    J=−∫₀¹ log G_x(0) dx
     =∫₀¹ log((1+1/x)/{1/x}) dx ≈ 2.64404.

The equality with the tail-constant loss is meaningful: at this logarithmic scale, Pr(D_k=0) and E[exp(−D_k/2)] have the same exponent. It does not claim their ratio tends to one. The latter is A_Q/(A_P sqrt(M_k)); the former counts literal maximizing CRT phases under the sitewise tail tilt. Compare the [unweighted conversion large deviations](https://github.com/eliottcassidy2000/math/blob/3745a4f807bfd7901434f02cb23442be339b5d8d/research/gauss-erdos-powerful-conversion-large-deviations.md) and the different [Gaussian square-only law under cubic conditioning](https://github.com/eliottcassidy2000/math/blob/a6b3b91a6dfd2e7ccabc1d8f0fa05f118b09de4a/research/erdos367-935-growing-width-square-cube-crossover-gaussian.md), whose leading primes are of order sqrt(k), not k.
