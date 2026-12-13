# At order fifteen, variance and boundary pages share one budget

The [degree–book identity](degree-book-linear-ledger-and-three-slacks.md) has a useful cancellation below Mantel. At cap two and order fifteen it becomes Σd²+U+B/2=14m, with U counting undominated triangles and K₄ incidences, and B charging outside vertices missed by one-page edges. For 52 edges this is Σ(d−7)²+U+B/2=7. The one-page edges form an Eulerian graph, and that small integral budget forces them to form a single five-cycle.

The [analytic exact benchmark](https://github.com/eliottcassidy2000/math/commit/a54bdbc11824f9d2d2e4ebbaf30c8c8549186dc2) then inspects a degree-six vertex: its eight nonneighbors must form K₄,₄, which forces six distinct one-page edges in its neighbor cycle. This contradiction is unrestricted, with no tripartite assumption or search. The 51-edge cyclic tripartite witness attains the upper bound. This is an order-specific extremal proof and does not establish the asymptotic Erdős #600 gap.
