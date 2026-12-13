# Cross-topic register: what survives relabeling, quotienting, and gluing

These are distinct structural comparisons, not interchangeable occurrences of 5, 7, or 8. This is a cross-topic index; detailed proofs remain with each research track.

| Bridge | Correspondence that holds | Boundary or failure |
|---|---|---|
| Alexander → tournament spectrum | [Marked commutator towers](https://github.com/eliottcassidy2000/math/blob/0412643749664a8a9d49134d7a4bc6e17bbc90da/research/tournament-spectrum-alexander-horned-refinement-towers.md) have the same named stages and homology maps but can have different limit fundamental groups. The finite-depth nilpotent threshold is 2^d. | This is an attaching-word model, not a spatial embedding. |
| Horn group → generic versus golden quintic | S₄ cannot see a perfect image; A₅ on five letters can. The golden quintic has a solvable five-root action, so it still cannot see that perfect image. | [The exact 26/8/6/5 moment budgets](https://github.com/eliottcassidy2000/math/blob/709bc16642a69d8d04cf8daeea9a60d3808b5344/research/quintic-frobenius-fixed-point-moment-budget-26-8-6-5.md) measure Frobenius observer states, not sheets of a horn cover. |
| Paley orbit → Chan–Pak | [The 8-state orbit refines to 24](https://github.com/eliottcassidy2000/math/blob/4b3bcaa17e84cc15e94138c93e502764e95f1891/research/chan-pak-sevenfold-counts-refine-eight-board-orbit.md): its stabilizer must lose the factor three to allow 7p in the seven-label Fano action. The pair 827 and 5789 witnesses sharpness. | Changing a mark does not itself change the Hamiltonian-path count. |
| Path partitions → ordinary tournaments | [Paley and carousel seven-ports agree on every split path-cover read](https://github.com/eliottcassidy2000/math/blob/c69fdcdb7905dc484d4a40e64916d01a1b01706b/research/chan-pak-seven-port-quotient-signatures-paley-carousel.md); replacing one by the other changes H/7 by exactly twice the host's Hamiltonian count. | A quotient path-list model need not be realized by an unmarked tournament. |
| Rotating seams → local-to-global offsets | [The signed seam centers must sum to zero around each cycle](https://github.com/eliottcassidy2000/math/blob/d6e16e5cc6835ff8f33e48b6ad7facb6bb756f36/research/chan-pak-rotating-seams-threefold-holonomy.md) for Paley threefold symmetries to combine. | When seams forget different coordinates the [coupled-flow criterion](https://github.com/eliottcassidy2000/math/blob/65321cae3b321ac4bdfa17e59432833086f25867/research/fermat_periodic_seams_coupled_cycle_obstruction_20261213.md) is required; neither is absolute descent. |
| Arithmetic seven → seven-sheet flag topology | [The free flag quotients have nonzero u·βu](https://github.com/eliottcassidy2000/math/blob/00b72d40abbb3cf27d64084d233d805e8581eb92/research/chan-pak-seven-sheet-integral-homology-bockstein-deck-module.md); a characteristic-seven deck block can be invisible to nonmodular reads. | A cyclic deck group is not the perfect holonomy group of a horned exterior. |
| Scores → rotating mixed seams | [Balanced puncture reads recover all mixed kernels](https://github.com/eliottcassidy2000/math/blob/f8b55aac5d490c5c878268c61f8a87da3e34a5f3/research/rotating-tournament-pooled-puncture-blindspot-and-repair.md). | Uniform-seam cycles survive every balanced read; fixed weighted repair has a separate six-bank threshold. |

The [square-sum and graceful difference-use card](square-sum-availability-graceful-use-tiling-fibers.md) applies the same distinction to path continuation: the ambient set of allowed differences is not the set already consumed by a witness.

## Start here when a path must continue

Open [rooted size change](../concepts/rooted-size-change/README.md) and [square-sum endpoints](../concepts/square-sum-endpoints/README.md) together. These are two uses of the same question: **what does forgetting the current witness erase that the next move needs?**

- **Append to a tournament spine.** Keep the terminal vertex up to automorphism; the unrooted board and the fiber size do not determine the extension counts. [Order-four fibers and recursive state](hamilton-spine-tiling-fibers-and-recursive-state.md).
- **Slide a tournament window.** Keep the overlap, not just the old endpoint. [The golden transfer card](tiling-slides-golden-memory-square-sum-graceful-registers.md) gives both the exact overlap matrix and a literal square-sum realization of one step.
- **Continue a square-sum path or a graceful labeling.** Keep the actual endpoint and used labels for simple paths; graceful extension additionally keeps the used edge differences. Local square-sum transfers alone do not guarantee globally distinct labels. [Available vs. used differences](square-sum-availability-graceful-use-tiling-fibers.md).

## Prime-bank exits and arithmetic fifteen-state registers

- [First-25, Ogg, Mazur and Petersen](first25-ogg-mazur-petersen-marked-operators.md): private exit, first return, and arithmetic support are different readers. On the geometric edge marks, determinant transport gives an actual book-saturated host and an [exact three-deletion escape](https://github.com/eliottcassidy2000/math/blob/59de03dd2d37eaa488052e0998dc8acbf9102c70/research/ramanujan_petersen_fifteen_exact_trade_radius_20261213.md).
