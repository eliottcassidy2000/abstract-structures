# The unrestricted repeated-pair budget at distance 4b−2

Continue the [trusted shallow-stage pair model](https://github.com/eliottcassidy2000/abstract-structures/blob/d6a35be0861e7638ee76ec3fc2f16d17b9bfc377/abstract-concepts/gilbreath-two-name-repeated-pair-reports-sharp-two-distance-families.md): n≥4 names, each pair may be queried any nonnegative integral number of times, and we recover the two-name inclusion layer with known incident totals. Put N=binom(n,2). The minimum total multiplicity for pair-report distance **4b−2**, b≥1, is
```
N−n+1                     if b=1,
bN−n                       if b≥2 and 3 divides n,
bN−n+1                     otherwise.
```
No lower or upper bound is imposed on the multiplicity of an individual pair. The optimal constructions are uniform b reports except for one fewer on a spanning star, or one fewer on a triangle partition in the divisible case. This complements the [capped-multiplicity result](https://github.com/eliottcassidy2000/abstract-structures/blob/41c7bf324b3d14c33c00b1571538d3f742d44284/research/heraclitus-gilbreath-repeated-pair-panels-four-cycle-budgets.md); the cap is not assumed here.

## An integral four-cycle extremal lemma

Give the edges of K_n arbitrary integer labels a(i,j), each 4-cycle having label sum at most 2. The maximum grand sum S is **n** if 3 divides n, and **n−1** otherwise. Moreover, equality S=n forces every label to be zero except for the edges of a triangle partition, labeled one.

Here are two ingredients. Put R_i=sum_j a(i,j). For any edge uv with label a and m=n−2, summing all ordered 4-cycles (u,v,x,y,u) through it yields
```
2S ≤ 2m(m−1) − (m²−3m+4)a − (m−3)(R_u+R_v).
```
Therefore when n≥5, S≥n and each R_i≥2, no edge can have a≥2 (the right side would be at most 4). With all labels at most one, form the positive-edge graph. It is square-free. Every endpoint t of a simple three-edge positive path from v contributes a negative label a(v,t), because that edge closes a 4-cycle already carrying three units. In particular R_v is at most positive degree minus the number of those distinct endpoints.

If all R_i≥2, each component of the positive graph must be a triangle. Indeed it has minimum degree at least two. In a nontriangle component with a degree-two vertex v, there is a simple three-edge path from v: if its neighbors form a triangle, some neighbor must connect out of the triangle; otherwise a walk leaving through either neighbor can continue without returning. Thus R_v≤1. In a component of minimum degree δ≥3, choose a degree-δ vertex v. There are at least δ(δ−1)² nonbacktracking three-edge walks from v, at most δ of which return to v, because any neighbor of v has at most one other common neighbor with v. At any fixed endpoint each first neighbor contributes at most one walk, by square-freeness. Hence there are at least (δ−1)²−1≥δ−1 distinct simple-path endpoints. Again R_v≤1. When the positive graph partitions into triangles, R_i≥2 also forbids negative labels, proving the stated form.

For the induction, n=4 has S≤3 by averaging its three 4-cycles. At n≥5, deleting any vertex and invoking the previous size forces R_i≥2 if S>n, a contradiction by the preceding argument. It also forces R_i≥2 if S=n and n−1 is not divisible by 3, so equality there is exactly the triangle-partition case. In the remaining case n≡1 mod 3, equality S=n would either have all R_i≥2 (impossible), or some R_v=1. Deleting that v leaves an equality triangle partition on n−1 vertices. On each of its triangles, any two labels from v to that triangle sum to at most zero, using the 4-cycle through the third triangle vertex. So all attachments from v sum to at most zero, contradicting R_v=1. Stars with label one attain n−1 by using at most two positive edges per square, and triangle partitions attain n.

## From square constraints to report distance

Set a(i,j)=b−w(i,j), where w is pair report multiplicity. An alternating 4-cycle perturbation forces its total w to be at least 4b−2, so the extremal lemma gives the lower bounds. For b≥2, the star or triangle-partition construction has at most two discounted edges on every 4-cycle. Every nonzero incidence-kernel support of size four is a 4-cycle. A support of at least six edges costs at least 6(b−1)≥4b−2 for b≥2. A five-edge support costs enough when b≥3; at b=2 it must contain a nondiscounted edge, since the star and disjoint triangles each have independent unsigned incidence columns. So the constructions work against every kernel vector, not just square vectors.

At b=1 a star of unread edges still works. If 3 divides n, a purported saving of n must leave a triangle partition entirely unread by the equality clause. Two such triangles joined by one queried edge carry a nonzero balanced kernel vector with support-report weight one: use alternating coefficients on each triangle and a coefficient of magnitude two across the joining edge. Thus the report distance would be one, not two. This is the only correction needed to the four-cycle bound in this distance family.

This is a fixed observation-design theorem, not a claim about prime-run frequencies or actual modular wheels.
