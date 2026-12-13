# Let evolution happen before choosing fixed sites

For the 144 **valid** Selfridge covers, [raw XOR reading](https://github.com/eliottcassidy2000/math/commit/af915487667c7723e9bf245b3c808848d69811df) needs 24 predetermined positions. [Adaptive reading](https://github.com/eliottcassidy2000/math/commit/665cc1629b24985edf2d4b06e858978416b6f72d) needs eight. There is another sharp number: **13 fixed sites after two known Rule 90 rounds**.

* **Carrier:** the 144 scalar-XOR masks after evolution, not all possible arithmetic seeds.
* **Move:** two rounds take the two shifted copies two sites away and XOR them. Each initial same-triple two-site difference becomes a four-site difference on one output rail.
* **Read:** at least three probes per rail are necessary. Every arrangement of exactly three on each rail misses some joint comparison, so the minimum uses one extra probe.
* **Count:** 3,240 optimal sets, in 44 dihedral orbits of size 72 and two of size 36. Fourteen extra rounds just shift the optimal schedules by 18.
* **Scope:** this finds which valid class was used, not whether an arbitrary seed represents a cover. Named time and spatial phase are retained.

[Proof, optimal witness and exact replay](https://github.com/eliottcassidy2000/math/blob/8bcecbfd5ba8151643a09ca4d62c42e7acf0716c/research/selfridge_rule90_two_round_fixed_probe_minimum_20261213.md).
