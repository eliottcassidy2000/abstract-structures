# Omit-one fractional pair guards: an exact formula for all weights

[Parmenides's near-equal price](erdos25-omitted-one-pair-bill-fractional-matching.md) normalizes the buyers to a fractional perfect matching on all n vertices; [Hardy's odd extension](https://github.com/eliottcassidy2000/math/commit/3c8e6ca54a223d8fd6ce7ef49503eb84aec28c5c) gives the central triangle correction for that matching. For arbitrary positive weights the optimizing purchase may discard vertices. It suffices to optimize over the **prefixes of the sorted weights**, and the prices of all prefixes are coefficients of one polynomial square.

Let n≥3, 0<w_0≤...≤w_(n−1), and require at least one unit of pair-guard weight in every (n−1)-subset. Pair ij costs w_i w_j. For m=3,...,n put
```
S_m = Σ_(i=0)^(m−1) w_i w_(m−1−i).
B_m = 0, if m even;
B_m = (w_j−w_(j−1))(w_(j+1)−w_j) if m=2j+1.
```
Then **the exact fractional bill is min_m (S_m+B_m)/(m−2)**. Given a minimizing prefix, take reverse-rank pairs of unit matching weight, replacing the middle three positions when m is odd by their three half-weight edges. Buy these with scale 2/(m−2), and nothing else. If Σw≤1, allowing singleton guards also does not change this bill, by the usual incident-pair replacement.

## Why an arbitrary purchase reduces to one prefix

Write T=Σ x_ij for the amount bought. Each omitted vertex gives exactly T−deg_x(i)≥1. Hence T>1, and y=x/(T−1) belongs to the fractional matching polytope (nonnegative, vertex degrees ≤1), with size s=Σ y>1. The purchase cost is c·y/(s−1). Conversely each y of size s>1 gives a feasible purchase x=y/(s−1), since T=s/(s−1) and the degree constraints are exactly those required. Even if a general point buys more than one at an edge, truncating that edge preserves the row constraints; the displayed optimizing purchases themselves have edge values ≤1.

The linear-fractional minimum occurs at an extreme fractional matching of size >1. To see it, let B be the least ratio c·v/(|v|−1) over such extreme points. Every other extreme point has nonnegative cost and |v|≤1, so c·v≥B(|v|−1) for it too; this inequality extends by convex combinations to every y. Extreme fractional matchings have disjoint unit edges and odd cycles of half-weight edges, with all other vertices isolated. For a quick proof, consider a positive, non-integral edge component. Every tight vertex in it has at least two edges. If there's a slack vertex, the edge count exceeds the number of tight vertices, so a nontrivial two-sided perturbation is possible. Otherwise the edge count is at least the vertex count; equality forces a cycle, and a larger count again permits perturbation. Even cycles allow an alternating perturbation and odd cycles force halves. Thus a relevant extreme point saturates precisely an integer m=2|v| vertices, m≥3. Replacing any used vertex by a lighter unused one preserves feasibility and size and cannot increase product cost, so it suffices to use the m lightest.

On those m vertices the minimum fractional perfect matching cost is (S_m+B_m)/2, by reverse-rank pairing and the middle half-triangle. A direct exchange proof for odd m: if the lightest a and heaviest z are not fully paired, exchange two edges a–b and z–c with b≠c for a–z and b–c; the saving is (z−b)(c−a)≥0. Work in half-unit steps in a half-integral optimum. The only blockage before a–z has full weight is a half-triangle on a,b,z. If at least two other vertices remain, take any positive edge d–e among them. Replace half of it and the two half-edges incident to b in the triangle by a half-edge a–z and half-edges b–d,b–e. The saving is half of (b−a)(z−b)+(d−b)(e−b), nonnegative since d,e are between the extremes. Repeat; only at odd size three is the half-triangle needed. For even size the process ends at a single pair. Replacing the central pair and the formal self-pair in S_m/2 by the triangle yields precisely B_m/2.

## The convolution read and a genuinely odd optimum

S_m is the coefficient of z^(m−1) in (Σ_i w_i z^i)^2, so after sorting all candidates come from one polynomial multiplication and a local correction. This is a square-matrix anti-diagonal read, not an asymptotic estimate. For the actual prime packet {11,47,53,59,67,127}, with weights their reciprocals, the optimum uses the **five** lightest. The successive prices for m=3,4,5,6 are approximately 0.000503953, 0.000401539, 0.000396481, 0.000676588. The omitted heavy prime 11 is not charged, and the middle triangle is retained. In the near-equal range m=n recovers the previous result.

This prices a finite fractional certificate for omit-one packets; it says nothing about logarithmic density or the integral guard cost in unrestricted #25.
