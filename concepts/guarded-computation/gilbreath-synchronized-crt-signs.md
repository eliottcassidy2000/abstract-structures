# Shared comparison signs are the CRT gluing data

Start with the [middle-out Pascal zero frontier](gilbreath-middle-out-periodic-zero-frontier.md) and the [four-zero seed and curried boundary](https://github.com/eliottcassidy2000/math/blob/fc9d398fc3355d1f7844c5ad36219fa55f32d602/research/gilbreath_four_zero_tile_curried_pascal_boundary_20261213.md).

- **Carrier:** an absolute-difference cone of prescribed depth and a top residue word.
- **Mark:** use one comparison sign at each interior cell, shared across all odd quotient clocks. Modulo 2 the two signs coalesce.
- **Inverse:** a zero-frontier modular solution with a common sign tape lifts to a literal zero frontier on increasing integer labels: integrate each signed row upward and choose its integration constant large enough. This does not lift to prime labels.
- **Read:** at depth three all second differences must lie in ±D for one common D. The word (1,1,2,7) mod 15 gives differences 1 and 4; both local screens pass but the synchronized screen refuses. With D a unit the synchronized exponential rate is about 1.408263, versus phi times about 1.699191 for independent signs. Other D branches have different rates.
- **Use:** the finite shared-state automaton excludes named shallow traps. Transferring it to all required scales on consecutive primes remains open.

[Proof and exact integer replay](https://github.com/eliottcassidy2000/math/commit/1607276d7bd3d5a938d8f38fa3252a8bee9c06e5).
