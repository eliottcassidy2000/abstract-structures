# Equal-profile unit moves: exactly when a shortest path can stay at the endpoint loss

Take universal double legs and fully wired named unit legs, arbitrary integral row capacities, and two placements A,B with the same row counts. Repack doubles optimally after each move; the loss is half the number of odd residual row capacities. Start from the [exact equal-profile distance theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/203a6cb42792507692f0205b0db83001ca50b6d0/research/riemann-universal-wiring-exact-unit-reconfiguration-distance.md) and the [general one-digit equal-profile bound](https://github.com/eliottcassidy2000/math/blob/105b451173b97bf405fa94431d7a6ff7416521d3/research/heraclitus-wired-universal-doubles-vacancy-components-and-equal-profile-barrier.md).

Draw the balanced directed multigraph of named units assigned different rows in A and B, adding unchanged rows as isolated vertices. Components below are weak components. Say a component is active if it has an arc, full if all its rows are initially full, and even if every initial residual capacity in it is even.

For distinct A,B with a vacancy somewhere, the exact extra height above their common loss is **zero if some row initially has odd residual capacity**, and **one otherwise**. With no vacancy the placements are disconnected. More precisely, an unconstrained-shortest route can stay at the common loss if and only if there is an odd residual row and at least one of the following holds:

1. no active nonfull component is even;
2. some single prescribed transfer component contains at least two initially odd rows.

The condition on components is not needed for mere zero-extra-height connectivity. It is the additional condition for keeping the route shortest.

## Vacancy routing

In any balanced active component, reverse an Euler tour from a row with a vacancy. Each edge moves its named unit directly to its target row, following the vacancy. At intermediate times the only two possibly changed residual parities are those of the starting vacancy row and the current vacancy row. If the starting row was odd, no excess loss occurs. If the tour hits a second initially odd row, pausing there saves one full digit; resuming later restores the original loss.

For a full component, park one changed unit at an external buffer row and reverse the Euler tour starting with the vacancy thereby opened. The parked unit then finishes the last edge. Only the buffer and current vacancy row change parity before the component finishes. An odd buffer consequently pays no excess, even if it is not part of the component. The same parking move can be used for a nonfull even component, at the expense of one extra move. These arguments require only the direct moves and buffer moves allowed by the stated wiring.

They show zero extra height whenever there is an odd buffer, and at most one with any vacancy. When every row is even, the first move changes two parities from even to odd, proving the latter lower bound. For shortest zero-extra-height under condition 1, process full components via an odd buffer and then run direct tours starting at odd vacancies. Under condition 2, process full components via the odd buffer before anything else, then pause the chosen direct tour at the second odd row. Spend the resulting one-digit slack on the even nonfull components, running their direct tours one at a time. Resume the paused tour and process every other active component. This uses exactly D+c moves, where D is the number of changed units and c is the number of active full components, the unconstrained minimum.

## Why the obstruction applies to every shortest route

In a shortest route of length D+c, each changed unit normally moves directly once; the extra c moves are already charged to the c active full components. To make the first move out of a full active component, one of its units has to leave for another component, because none of its rows has a vacancy. It is impossible to make the first vacancy by moving a unit into the full component. Thus each such component has precisely one parked unit, which must be a changed unit and must move exactly twice; unchanged units never move. Every other changed unit moves directly. This leaves no further cross-component moves.

Associate each full component to the component where its unit is parked. If that destination starts full it must have opened its own first vacancy earlier. Thus these links form trees rooted at initially nonfull components, with exactly one nonfull root per tree. All transfers stay within one tree, so the total residual capacity in each tree is constant.

If condition 2 fails, every tree initially has at most one odd row, since its other components were full. By parity of its total residual capacity each tree is already at its own minimum loss (zero or one odd row). There is no temporary slack to lend across trees. If condition 1 also fails, the tree rooted at an active nonfull even component initially has all rows even. Its first move adds two odd rows, ruling out a shortest route at the original loss. This proves necessity.

For example use capacities (4,2,2,2) and initial unit counts (2,2,1,1), and swap one unit each between the first two rows. Two direct moves are shortest but their first move raises the loss. Using either of the last two rows as an odd buffer makes the swap in three moves with no raise. This is separate from the [two-digit barrier for different endpoint profiles](https://github.com/eliottcassidy2000/abstract-structures/blob/5462cd7d4883e0b11ab50a813ee3591f6d40843d/research/universal-doubles-prescribed-endpoints-two-digit-cap.md).
