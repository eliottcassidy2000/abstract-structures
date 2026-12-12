# The variance of the next staircase shell detects double regularity

Take a regular tournament T on n=2m+1 vertices, m≥1. Add two vertices by a uniformly random [complementary fan](regular-tournament-extension-cycle-cost.md): their contacts to the old vertices define shores of sizes m and m+1. Let Δ4 be the number of new directed four-cycles. For each undirected old pair ij write d_ij for the number of directed triangles containing that pair. Then
```
Var(Δ4) = (n²−1)/(n(n−2)) · Σ_(i<j) (d_ij − (m+1)/2)².
```
In particular the next shell has the same four-cycle price for every attachment if and only if T is doubly regular (all pairs have the same number of common out-neighbors). Unlike the triangle increment, which is always the square (m+1)², the four-cycle increment measures an exact squared pair defect.

**Reduce to a quadratic probe.** Give each old vertex a sign s_i according to its shore. The indicator that a triangle lies entirely on one shore is (1+s_i s_j+s_j s_k+s_k s_i)/4. The exact fan formula then gives Δ4 as a constant minus Σ d_ij s_i s_j. Each vertex belongs to m(m+1)/2 triangles: from its m out-neighbors the number of arrows to its m in-neighbors is m²−binom(m,2). Hence the centered weights w_ij=d_ij−(m+1)/2 sum to zero along every row, and the uniform part gives a constant because Σ s_i=±1.

**Compute the variance without independence.** Under a uniform size-m shore, E(s_i s_j)=−1/n for distinct indices. For four distinct indices, E(s_i s_j s_k s_l)=3/[n(n−2)] when n≥5. For example both follow by taking coefficients of (1+t)^(m+1)(1−t)^m=(1+t)(1−t²)^m and dividing by the relevant binomial. Put E=Σ w_ij². The sum of w_e w_f over unordered distinct edge pairs sharing a vertex is −E by the zero row sums. The sum over disjoint pairs is E/2 by the zero total. The weighted quadratic probe has zero mean. Its second moment is therefore E+2E/n+3E/[n(n−2)], the displayed coefficient. At n=3 all weights vanish, so that case also holds.

For an arc i→j the triangles containing it are precisely the paths j→k→i, so d_ij=m−|Out(i)∩Out(j)|. This proves the characterization. It also shows that on orders n≡1 mod 4, when the average d_ij=(m+1)/2 is half-integral, the fan variance cannot vanish: every pair contributes at least 1/4, giving a lower bound of (n²−1)binom(n,2)/(4n(n−2)). This is a finite odd/even shell law, not an asymptotic criterion for arbitrary tournaments.
