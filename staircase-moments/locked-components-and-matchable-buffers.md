# Locked components and matchable buffers

A scalar disagreement budget misses which components can start legal local moves. On a near-regular tournament the high role travels along a reversed high-to-low arc. A directed path transports the role without altering the other roles; a mixed cycle can run once and return all roles. A monochromatic cycle needs a temporary role loan. In the full difference graph this cost is attached to nontrivial weak components, not individual cycles. One legal cross arc can lend opposite roles to two monochromatic components at once.

The exact marked-apex distance between specified boards is H + 2(M − ν), where H counts disagreements, M counts monochromatic nontrivial weak components, and ν is a maximum matching of their initially legal cross arcs. The invariant is exact rather than a cost for a particular greedy schedule. The lower bound contracts the disagreement components and charges each connected cluster of borrowed edges, so extra loops cannot improve the matching discount.

[Proof on math/main](https://github.com/eliottcassidy2000/math/commit/df66816f98bf8535a0fa6d8d726d26f416b1fdf3). This extends the [two-flip role transport](odd-even-apex-two-flip-transport.md) from controlling the boundary to specifying the full tournament. It does not imply Hamilton path count monotonicity.
