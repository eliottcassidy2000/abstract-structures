# Exact named-unit reconfiguration distance with full wiring

The [universal-double vacancy result](https://github.com/eliottcassidy2000/math/blob/105b451173b97bf405fa94431d7a6ff7416521d3/research/heraclitus-wired-universal-doubles-vacancy-components-and-equal-profile-barrier.md) bounds the loss needed to move between specified placements. Here the unit legs as well as the double legs can reach any row. For equal endpoint row counts in capacity-two rows, the exact number of local unit moves is determined by a directed graph of named transfers.

Fix start and target. Draw an arc i→j for each unit which starts in row i and must end in row j≠i. Let M be the number of arcs; do not include units already in their target row. Let h be the number of weak components with at least one arc in which every row starts full. Assume there is a vacancy somewhere (if there is none, distinct placements are disconnected). Then

    exact shortest number of moves = M+h.

The same shortest path can be realized with at most one extra binary-loss digit relative to the endpoints, allowing the universal doubles to be repacked after each move.

**Lower bound.** Each of the M units must move. In each initially full active component, the first move touching it must send a unit from the component to the outside: no unit can yet enter a full row, and there is no vacancy for an internal move. It is a detour because no target arc leaves that component. If that unit had no arc at all it must come back to its old row; in either case it costs at least one move beyond the count M. The units giving these first departures have distinct initial components, so the extras are independent.

**Upper bound.** Equal endpoint counts balance the arcs at every row. Each nontrivial weak component therefore has an Euler circuit. If the component has a vacancy, start the circuit at a row w with one. Execute the circuit backwards, each time transferring a unit directly to its prescribed target. The vacancy follows the backwards tour and returns to w.

In a full component choose one arc w→v and park that named unit in an external vacant row z. The other arcs admit an Euler trail v→w, obtained by deleting the chosen arc from a cyclic Euler order. Execute that trail backwards with the vacancy at w. The vacancy ends at v, and the parked unit can now move from z to v. This realizes the component with one detour, returning the external vacancy. Doing one component at a time gives M+h.

**Barrier.** In a nonfull active component the chosen initial vacant row contains one unit (a row containing no units cannot have a nontrivial arc under equal row counts). During a backwards circuit, relative to the start of that circuit, w has gained one unit and the currently vacant row has lost one; only those two parities can differ. Since w was odd, the singleton count never rises. For a full component, exactly one internal row is temporarily singleton, and the external storage row toggles parity. This raises the number of singleton rows by at most two, or one digit. If the external vacancy is in a row with one unit, even that temporary charge vanishes.

Example: two full rows have to exchange one named unit each and the third row is empty. M=2 and h=1, so exactly three local moves are necessary. The first move must make the storage row and one original row singletons. Disjoint exchanges across k disjoint pairs of full rows can reuse the same empty row: the distance is 3k while the loss barrier stays one. The formula relies on unrestricted unit wiring; the vacancy reachability obstruction remains in the sparse case.
