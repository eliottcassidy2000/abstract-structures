# Mate capacities after the wedge grammar

Take a triangle-free K_(2,3)-free support H with the [exact wedge grammar](https://github.com/eliottcassidy2000/math/blob/60c0d9af85e60af1c69b7e294215f64ddea83bba/research/hadamard_erdos151_exact_wedge_blocker_grammar_20261214.md). Prescribe remaining additional blocker capacities m_a on mates, but no representative capacity. This stripped model retains the mate-side obstruction of the uncapped degree-nine proof and makes it exact.

Each four-cycle commits exactly one slot at each of its four mates, irrespective of which way its checkerboard choice turns. To see this, if the representative on incoming edge a-b pays corner b, it uses mate of the next vertex c. Advancing around the square is a permutation of the four vertices. Also exactly one slot is committed at each of the four representatives. Subtract these charges; a negative remaining allowance rules out all choices.

For every wedge not in a square, put one edge in a new graph J between its endpoint parents. Two wedges with the same endpoints would themselves form a square, so J is simple. Assigning a blocker is then just directing this edge toward the mate paying its slot. If residual mate capacities are t_a, the exact criterion is

    |E(J[S])| <= sum_{a in S} t_a for every subset S of parents.

Necessity is immediate. For sufficiency give each edge a node with one unit, connect it to both endpoint nodes, and give each endpoint t_a slots. A capacitated Hall obstruction from a set of edge nodes can be enlarged to all edge nodes inside its set of touched endpoints, giving precisely the displayed inequality. Integral max flow gives a blocker choice. Each such orientation lifts to exactly 2^s minimal wedge assignments by flipping the independent square turns.

Likewise, with only prescribed representative capacities, subtract its square slots and orient the graph whose vertices are support edges and whose edges are uncovered wedges joining the two representatives. The two Hall tests separately are exact; their allowed choices need not agree. For example take H=C_6 on x_0,...,x_5, with subscripts modulo 6. At each wedge center x_i assign the blocker whose **mate** is x_(i+1), or whose mate is x_(i-1). With all mate capacities one, the even and odd vertex triangles of J can choose their orientations independently, giving four choices. With all representative capacities one, the edge-orientation graph is a single six-cycle, giving two choices; these are precisely the two globally consistent choices, with direction by wedge center the same for all six centers. Thus matching separate feasibility verdicts is not a test of how much freedom survives both reads. A square spin itself is invisible to either capacity check.

This is a local proof device. No statement about fitting both sets of bounds at once, or solving the marked Erdős #151 branch, is implied.

## Transfer to a marked center

Let I be the isolated link sites. Retain I in the selected set and build the support/mate chart only from outsiders with no contact to I. Every wedge or square exchange from this restricted chart is disjoint from, and nonadjacent to, the retained I. Both the joint representative/mate tests and the simpler mate-only Hall criterion transfer without new blockers. The [pruning and leaf-shadow proof](https://github.com/eliottcassidy2000/math/blob/d9eb73a94243052f73434fc60e57047a742d3a8a/research/erdos151_marked_center_pruning_and_leaf_shadow_20261214.md) provides a separate incidence test for when this restriction alone is already enough.

On a [support forest](https://github.com/eliottcassidy2000/math/blob/fbf34cd82cca8f19c487aa17061e1eb6a220664b/research/erdos151_joint_wedge_capacity_tree_messages_20261214.md), the joint test is exact by passing an ordered pair of loads across each tree edge. One goes into the reciprocal support cap and the other into the mate receipt cap. The six-site positive-budget tree has four mate-only assignments and two representative-only assignments with empty intersection. This extends the capacity dictionary beyond the [cyclic transfer](wedge-capacity-cycle-transfer.md).
