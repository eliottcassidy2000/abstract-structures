# Frosted parity: the sharp fixed-subset fraction at prescribed size

The [middle-size Frobenius result](https://github.com/eliottcassidy2000/abstract-structures/blob/7980acf5cab67dabe70968a8ed6dec8b620a9d4b/cards/marked-ray-escape/frobenius-orbit-asymptotics.md) has a factor 1/sqrt(2). The [entropy exponent at each density](https://github.com/eliottcassidy2000/math/blob/2b15158792bfcac6b946a70b7cf25defecac0205/research/projective_subset_frobenius_even_square_fields_coset_closed_census_20261214.md) does not determine the subexponential term. Here is the relative asymptotic including that term and its limiting correction, using the [uniform coset cycle census](./quadratic-binary-frobenius-twisted-cycle-types.md).

Let q grow through powers of two, n=q²+1, f=q+1, and α=k/n. Assume min(k,n−k)/log q tends to infinity (in particular any fixed density bounded away from zero and one). Set u=sqrt(α)+sqrt(1−α), v=(sqrt(1−α)−sqrt(α))/u, and let H use natural logarithms. The fraction of projective k-subset classes fixed by quadratic Frobenius is

    (1+o(1)) qn / sqrt(2) · exp(−n H(α)/2) · u^f · exp(−v²/4).

Use the actual fraction k/n, not a rounded limiting density, in the entropy term. At middle size this reduces to the prior result. In the sparse regime α→0 under the stated size hypothesis, the extra limiting factor exp(−v²/4) tends to exp(−1/4). The factor u^f is a separate effective-size correction from the singleton cycles, not a prefactor independent of q.

## Domination at a prescribed size

By complement take k≤n/2. In the ordinary Burnside sum, evaluate at z=α/(1−α). Every nonidentity has at most two fixed points. For all cycle lengths ℓ≥2, (1+z^ℓ)^(1/ℓ)≤(1+z²)^(1/2), and the difference of its log from log(1+z) is at least c z for z∈[0,1]. Thus every nonidentity coefficient is at most the identity's exponentially tilted value times exp(−c' k). Stirling supplies only a polynomial factor when comparing that value with its coefficient. The number of summands is polynomial in q, so the identity dominates.

In the twisted Burnside sum use w=sqrt(z). The pure Frobenius class has polynomial (1+w)^f(1+w²)^g with g=(n−f)/2 and multiplicity qn. All other types have at most two fixed points and all but at most four points in cycles of length at least three. The same norm inequality bounds them using (1+w³)^(1/3) per point, whose log is smaller than log(1+w²)/2 by at least c w². Thus they are exponentially suppressed by exp(−c' k) even compared with the tilted pure class, and the coefficient estimate below loses only a polynomial factor. This also justifies using the same result when k grows subquadratically but faster than log q.

## The parity bit and the displacement cost

At w, extraction of the pure class coefficient introduces Pr(X+2Y=k), where X and Y are independent binomials with parameters (f, p=w/(1+w)) and (g, α). Its tilted monomial value is exactly exp(n H(α)/2) u^f. Typically X=fp+o(sqrt(k)): its variance is O(sqrt(k)) for k≤n/2. For any X in, for example, a window of width k^(1/3) about fp, the Y target (k−X)/2 (if integral) differs from its mean by (fα−X)/2. This deviation is O(sqrt(k)), with standardized displacement varying by o(1) across the window. The binomial local Gaussian estimate is uniform there by Stirling since both gα and g(1−α) tend to infinity. The X-parity matches k with probability 1/2+o(1), as fp tends to infinity and p≤1/2. The excluded X tail costs o(1/sqrt(k)) using the maximum binomial point mass. Consequently

    Pr(X+2Y=k) = (1+o(1)) exp(−f²(p−α)²/(8gα(1−α))) / (2 sqrt(2π g α(1−α))).

The denominator relative to the ordinary binomial mass supplies 1/sqrt(2), and f²/(2g)→1. Since (p−α)/sqrt(α(1−α)) = (1−w)/(1+w)=v, the remaining Gaussian cost is exp(−v²/4). This cost comes from using the same coefficient index on the two marked cycle inventories. It is a projective subset distribution, not a statement about semilinear phase aliases or Frobenius descent of an individual chart.
