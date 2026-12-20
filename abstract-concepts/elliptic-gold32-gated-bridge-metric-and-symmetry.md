# The Gold32 bridge register is a gated corridor

The [forced bridge register](https://github.com/eliottcassidy2000/math/blob/a6884d2b0b5cd0805273769d138170e8b6f134da/research/elliptic-gold32-minimal-geodesic-bridge-register.md) has a metric decomposition independent of how the named orders were generated. For starts 56 and 57 the register is the same 42-vertex graph. At 55 it is that graph times an edge. The core has **81 edges, Wiener index 3049, radius 6, diameter 9, and automorphism group C₂×C₂**. The 84-vertex graph has **204 edges, Wiener index 13960, radius 7, diameter 10, and automorphism group C₂³**.

## Why the corridor is gated

Adjacent swaps inside three permutable labels give C₆ (the six-vertex permutohedron), and two labels give K₂. The large optimum component is therefore L=C₆□C₆. The small one is S=K₂□K₂. In L, the optimal neighbors of bridges have the first permutation fixed and the first member of the other triple fixed; the order of its last two members supplies a gate edge B. In S, the first pair order is fixed and the second pair supplies another gate edge B. Each bridge order has one neighbor in each of these copies of B, and its only between-bridge swap is the free pair swap. Thus the intervening corridor is B□P₃, with its two end copies of B identified with the gates in S and L.

A set is gated if every vertex has one gate through which a shortest route to every set member can be taken. An edge is gated in any bipartite graph: each vertex's two endpoint distances differ by one, so the nearer endpoint works for both. A product of gated sets is gated coordinatewise. Hence both gate copies in this dictionary are gated. The shared terminal pair at 55 is independent of all these swaps, which gives the extra K₂ factor.

## All distances by multiplication, not a search

Write C=1+2x+2x²+x³ for the cycle distance profile from a single C₆ site, and let F=1+x. For a fixed gate endpoint, the generating function for distances **to the gate** from vertices projecting to it is A=C(1+x+x²) on the large side and F on the small side. In C₆ the three vertices projecting to one endpoint of an edge are at distances 0,1,2 from that endpoint; the other endpoint has the same profile.

Let D count ordered pairs of vertices by distance. For the 42-vertex core,
```
D = 36 C² + 4 F² + 2 F [1 + 2x(A+F) + 2x² A F].
```
The first two terms are within L and S. The bracket counts within the middle corridor edge, between a side and that edge (one step to a gate), and between opposite sides (two steps). The factor 2F counts ordered orientations of the two-point gate. Expanding yields `[42,162,320,416,376,248,124,52,20,4]`. At 55 multiply by 2F, giving `[84,408,964,1472,1584,1248,744,352,144,48,8]`. Half the first derivative at 1 is the Wiener index; the coefficient of x divided by two is the edge count.

A large-side vertex whose distance to its gate is h has eccentricity max(6,h+4): its furthest target on the small side adds two corridor steps, one gate flip and one small-side step. The two middle vertices have eccentricity 7. A small-side vertex at gate distance h has eccentricity 8+h. Core eccentricity counts at 6,7,8,9 are **18,12,8,4**. The tail factor adds one to every eccentricity and doubles each count.

## What the unlabeled graph remembers

Vertices of degree at least four are exactly L; its two degree-five sites pick out B. In C₆□C₆, an automorphism fixing the gate set cannot exchange the two factors (one projection is a point and the other an edge). It may independently reflect the first cycle fixing that point or the second cycle preserving that edge. Both reflections extend uniquely across the corridor and small square. Thus the core automorphism group is exactly C₂².

The extra tail direction at 55 cannot be exchanged with a core direction. One intrinsic way to see this is to link opposite edges of a square and adjacent edges that do not belong to any common square. All core edges lie in one class: within each C₆ direction, opposite-square links and successive cycle edges connect its copies; at a gate endpoint the corridor edge has no common square with a first-factor edge nor with the second-factor edge pointing away from the gate. This merges both cycle directions and extends the class across the small square. In the product with the tail edge, opposite squares connect all tail edges with each other and no link connects a tail edge to a core edge. The classes have different sizes (42 and 162), so they are invariant. An automorphism consequently acts on the core in the same way in the two layers, and may independently flip the tail.

This transfers the [tournament root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) from an edge-marking problem to a gate-marking one: the free orientations are not just a small register, but carry a whole metric factor. The result concerns finite graphs of orders, not a trace-bank optimum or a global curve invariant.
