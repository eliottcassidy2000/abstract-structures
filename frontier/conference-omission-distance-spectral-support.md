# Conference color trades need square-root many active vertices

For two distinct conference colorings of K_n, n=4k+1 and k≥3, identify a coloring with its global complement. Their monochromatic triangle supports differ in at least
```
2 m0 δ,    m0 = ceil((3 + sqrt(4n−3))/2),
δ = k−2 for k=4,6; δ = k−1 otherwise.
```
This strengthens the four-partial-site argument to order n^(3/2). It is a distance lower bound, not an exact distance or a decoding algorithm.

## Spectral support argument

Use Seidel matrices S and S' with zero diagonal and entries −1 on red edges, +1 on blue edges. The conference parameters imply S1=S'1=0 and S²=(S')²=nI−J. At a vertex, the two regular colorings change equally many red and blue edges. Call a vertex partial if some but not all incident edges change. Fully changed and unchanged vertices cannot coexist, as their common edge would have to both change and not change. Complement S' if necessary so there are no fully changed vertices. Then D=(S'−S)/2 is nonzero and supported on the principal block A of m partial vertices.

Since SD+DS+2D²=0, the rows of SD outside A vanish. Pick a nonzero column d of D. It has zero sum, is supported on l≤m−1 entries in A, all ±1, and Sd is supported in A. Consequently
```
n l = ||Sd||² ≤ (m−l)l² + l(l−1)² = (m−2)l²+l.
```
The upper bound uses the absent diagonal term at each of the l supporting rows. Thus n≤(m−2)(m−1)+1 and m≥m0.

## Translate active vertices to triangle distance

At each partial vertex v, both old color neighborhoods split into changed and unchanged spokes. In each neighborhood graph the local degree is k−1 on 2k points. If the smaller shore has s<k vertices, crossing count is at least s(k−s)≥k−1. For a balanced split, if t edges cross then either k-vertex shore is missing t/2 edges from a clique, so it has a clique of size at least k−t/2. Adjoining v gives t≥2(k+1−floor(sqrt(n))). The clique bound sqrt(n) follows by applying S to a clique indicator centered by its mean (and using the reversed sign for the blue graph). These lower bounds give δ as stated.

Each destroyed old monochromatic triangle is counted at exactly two local cuts: its old color was uniform, and a nonconstant three-edge change pattern has two mixed corners. Thus at least mδ old marks are lost. The two supports have equal size, doubling this bound for their symmetric difference.

The named marked-cut count, the earlier edge-erasure argument, and the Fano squared-degree charge play different roles: the spectral support bound ensures many sites, and the triangle charge makes each such site contribute in both colors.
