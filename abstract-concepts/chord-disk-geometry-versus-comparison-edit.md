# Two edit layers on a chord–disk board

A Young cell changes an apex contact pattern. A spine comparison changes one arc while leaving every cell and apex contact unchanged. These are not interchangeable when transitivity, the two boundary guards, or the unedited decoder matter.

Fermat’s transitive-spine obstruction to 13 is repaired on the unchanged radius-3 staircase `010101` by reversing positions (2,4). The two guards stay fixed; 17 on that word requires a guard edit. The only 23s in the single-apex, single-edit family use an intermediate radius-4 cap, not the bare chord or full disk. The family realizes exactly the expected odd counts through 25; its first new omission is 27. See the [all-radius cutoff, proof, and reproducible spectrum through 127](https://github.com/eliottcassidy2000/math/blob/b74d6eb3a7b972b7f4fc7a9dd58d01070c4478ee/research/chord-disk-one-spine-reversal-first-127.md).

Transfer rule: distinguish a geometry edit from a comparison edit, and store the comparison as a marked sidecar if the unchanged board must still answer geometry queries. In particular neither repair certifies a first Collatz crossing.
