# Negative source pairs rule out 50 same-sign packet edges

Conditional on a hypothetical degree-57 Moore graph and equality at 90 support sites in the mod-five eigenword bound. Keep the classes S,T,H,Z and the vector a of [the packet-edge budget](https://github.com/eliottcassidy2000/math/blob/6bc0932b0be7cae180af063df15453d935005da8/research/moore57-mod-five-equality-five-packet-edge-budget.md). Suppose the common number e of same-sign five-packet edges per sign is 50, so the defect budget is 20.

Define b by subtracting from a the baseline 1 on T and H, 2 on Z, and 0 on S. At a two-packet vertex v in H, the source gives (Aa)(v)=80−4a(v). Its neighborhood table gives removed baseline 2a+(42−5a)+2(13+3a)=68+3a. Consequently (Ab)(v)=12−7a(v). Every H vertex with a≥2 therefore needs incoming negative weight at least two.

The only b=−2 sources are zero-packets with a=0. Let z count them. They cost six apiece in the defect budget, and each has 45 H neighbors. Every b=−1 source costs two, so there are at most 10−3z. Each H vertex with a≥2 sees either a b=−2 source or two distinct b=−1 sources. A pair of b=−1 sources can serve at most one target, because the graph has no 4-cycle. The number of such targets is therefore at most 45z+binom(10−3z,2). For z=0,1,2,3 the bounds are 45,66,96,135.

On the other hand, H has 2025 sites and a-sum 2200. Any H vertex with a≥3 contributes excess a−2 beyond its single unit above baseline; its defect (a−1)(a−2) is at least twice its excess. The combined high excess is at most ten. H vertices with a=0 only increase the number of a≥2 vertices needed. So at least 2200−2025−10=165 targets need negative sources, contradicting 135.

Thus there are **at most 49 same-sign edges per sign**, and at most 368 cross-sign edges in the five-packet graph. This eliminates the boundary, not the equality word or Moore-57 itself. The reusable step is to price two distinct negative inputs by their *named pair*, not by their total mass. A charge of two on one input is a separate route.
