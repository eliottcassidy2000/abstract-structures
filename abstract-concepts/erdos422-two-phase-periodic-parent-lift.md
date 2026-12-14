# Periodic state does not mean periodic parent addresses

**Reusable move.** Center an affine-periodic solution before reducing to finite coordinates. Record not only the residue driving each read, but also the phase by which one period moves its addresses. Once those addresses are fixed, substitution leaves an exact integer linear system; a cheap first quotient can already obstruct it.

**Hofstadter Q.** Eventual periodic increments force average 1/2 and even period p. A shift by p swaps the two address phases, separated by p/2 modulo p. After fixing the centered residues modulo 2p, the parity lifts require the same adjacent equation in both phases and an even sum around the cycle. [Proof and exact replay](https://github.com/eliottcassidy2000/math/blob/6a8d61433f98d57b5bee4d0c5d310ed1c7336741/research/erdos422_hofstadter_q_periodic_increment_first_lift.md) excludes periods 1 through 13 with no amplitude bound. No conclusion about higher periods, omissions, or global legality.

Compare [stopped parent drift](gauss-stopped-parent-drift-sparse-jump-cost.md): the same marked addresses carry a different invariant here. Next test: identify an all-period obstruction or a higher-period integral counterexample using the exact linear system.
