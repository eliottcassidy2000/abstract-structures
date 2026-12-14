# Pairing directions forces a short arc

**Find this when:** many binary switches can be grouped, but each extra distinct output needs an actual disjoint witness. Here a switch picks one prime-factor copy or does not, while the readout is the product residue.

**Operation:** join two switches exactly when their actions are not equal or inverse. A matched pair upgrades the growth contribution from two to three. As long as the product has no opposite pair, its stabilizer is trivial once a nonsquare occurs, so the extra contributions are additive. A shortage of disjoint pairs forces a single majority inverse direction. This is an exact sparse charge, not a density heuristic.

**Gauge read:** mark a generator from that majority, subtract the contiguous progression contributed by its copies, and keep the residual subset sums on the same circle. If they all fit the short arc imposed by no opposite pair, they lift simultaneously to signed weights. The sum of absolute weights is the certificate. Choosing least residues independently without proving the shared arc would not justify it.

**Transfers consulted:** [divisor symmetry](README.md) for choosing a marked unit quotient; [sparse exception charging](../sparse-exception-charging/README.md) for charging disjoint defects; [rooted size change](../rooted-size-change/README.md) for retaining the inverse class, not merely its size. These are reusable proof moves, not equivalences of the host theorems.

**Failure test:** in the safe-prime case the [inverse theorem](https://github.com/eliottcassidy2000/math/blob/ece3a12acb3284c2cf3dd8c861188c2c54c76fcc/research/erdos-straus-safe-prime-short-arc-inverse-theorem.md) applies when the deficit is at most one third of the half-order. Five copies with logs (1,1,8,8,8) modulo 22 fail the port although no generator yields the short total-weight certificate. None of this forces a successful port for an arbitrary prime input of Erdős–Straus.