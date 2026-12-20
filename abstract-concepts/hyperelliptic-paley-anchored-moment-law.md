# Anchored Paley moments for every split hyperelliptic branch degree

Extend the [elliptic projective Paley Gram](https://github.com/eliottcassidy2000/math/blob/fbca6d9a87d93baca21c28052d5051a66667a195/research/elliptic-projective-paley-anchored-twist-gram.md) to any even branch size d≤q−1 in P¹(F_q), q odd. Let d=2s, and choose a uniform d-subset D of the q points other than a fixed anchor u. The double cover with branch set D has two twists; take the one whose fiber over u splits. Write S=#C(F_q)−(q+1) for its signed trace sum and L=q+1−d. Set
     
    A = (−1)^s · binom((q−1)/2,s) / binom(q,d).
     
Then **E S=1+qA** and **E S²=L(1+qA)**. In genus one d=4 this gives the earlier q−3/(q−2) second moment; in genus two d=6 it simplifies to (q−5)·(1−15/[(q−2)(q−4)]). For trace convention a_q=q+1−#C, negate the first moment.

**Paley read and first two moments.** For x not branched read the quadratic character of ∏_{r∈D} det(x,r)/det(u,r), and count a branch vertex as zero. The even branch degree makes rescaling vertex lifts invisible, and the anchor selects the twist. Summing gives S since a nonbranched fiber has 1 plus its character many rational points. In tournament fields odd arrow signs give this product; in graph fields use the signed quadratic-character relation.

For fixed x≠u the ratio, as r runs over P¹ excluding x,u, is a projective bijection with F_q^×. Its signs split equally. Summing products over all d-subsets is the coefficient of t^d in (1−t²)^((q−1)/2), so the expected sign at x is A. For two different x,y≠u the anchor cancels in their product. Among potential roots omit x,y,u. The balanced signs for (x,y) are missing exactly one sign, the one at u. The coefficient of t^(2s) in (1−t²)^m/(1±t), m=(q−1)/2, is (−1)^s binom(m−1,s), independent of the removed sign. Normalizing gives A(m−s)/m. Diagonal entries away from u contribute q−d in total. Adding the anchor 1, cross-anchor 2qA and other cross terms q(q−1)A(m−s)/m gives the formula.

**Why the mean reads a second moment.** If instead choose all branch sets and both twists uniformly, with count S₀, then the anchored law is its exact tilt by 1+S₀/L. Projective invariance makes a fixed anchor conditioned off the branch equivalent to a uniform unbranched point; the fraction of unbranched points splitting is (L+S₀)/(2L). The unanchored twist mixture has symmetric S₀, so anchoring leaves every even moment unchanged and turns each odd moment into the next even moment divided by L. This conceptual lift works at every split branch degree, not just in the elliptic case.

Independent enumeration of every branch set up to q=13 and d≤8 at q=17 confirmed both formulas. For example at q=11,d=6 the 462 sets give ΣS=352 and ΣS²=2112; at q=13,d=8 the corresponding totals are 1482 and 8892 over 1287 sets. These are local trace statistics, not rational rank, BSD, or a cryptographic claim.
