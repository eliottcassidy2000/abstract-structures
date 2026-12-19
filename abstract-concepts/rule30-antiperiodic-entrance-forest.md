# The Rule 30 period-doubling entrances form a binary forest

This refines [the periodic spatial seam map](https://github.com/eliottcassidy2000/abstract-structures/blob/b2368ae9acda38781236c714fbb18a02cfac1585/abstract-concepts/rule30-spatial-boundary-permutation-nonaffine-eight-clock.md) and the [previous full-period necklace count](https://app.slack.com/archives/C0CR5PHT4LR/p1796968240700009). Work on full-period Rule 30 words of dyadic temporal period P≥2, with time rotation R. A word w leaving a zero column reaches the next zero after a finite path, with word Γ(w) immediately preceding that zero. The potential next words v satisfy

    (R+I)v = Γ(w).

An odd-weight Γ(w) has no solution at period P, and has two antiperiodic solutions at period 2P; an even-weight Γ(w) has two complementary solutions at period P. If w has full period P then so does Γ(w), by invertibility and compatibility of Γ with repetitions. Thus both P-period successors, when available, have full period too.

**Exactly which entrances are reachable from the previous period?** Each full-period word v has a unique possible full-period predecessor Γ⁻¹((R+I)v), provided (R+I)v still has full period. If its period is smaller it has period dividing P/2. Then (R+I)(R^(P/2)+I)v=0, so (R^(P/2)+I)v is constant. Full period excludes zero, leaving precisely the all-ones word. In other words the roots of the full-period graph are exactly the words with complementary halves; these are exactly the first full-period words after an actual doubling. A path from such a root cannot enter a cycle, since every nonroot has only one possible predecessor. Those paths form disjoint rooted binary trees, and every branch ends at a leaf with odd exit weight. There can also be other components not reachable from the prior period.

This statement descends to necklaces without merging the two children: if two full-period words are complements and rotations of one another, the necessary rotation is by P/2, making them roots. A child cannot be a root. The exact ambient counts of full-period necklaces are

    roots = 2^(P/2)/P,
    odd exits = 2^(P−1)/P,
    nonleaf vertices = (2^(P−1)−2^(P/2))/P.

Indeed all smaller-period words have even weight, and Γ permutes the full-period words. Consequently every branch from a genuine doubling entrance uses at most 1+(2^(P−1)−2^(P/2))/P seams before doubling again. This is a bound on the **number of seam crossings**, not on the raw count of spatial columns between them.

**Sharp small-clock calculation.** For P=2,4,8 every admissible entrance is a leaf already at its first seam. The table gives entrance representatives up to rotation, with bit zero the least significant phase. The distance between the first P-period and the first 2P-period column is the spatial seam length plus one.

| P | Entrance | Exit Γ(w) | Distance to doubling |
|---:|---:|---:|---:|
| 2 | 1 | 1 | 5 |
| 4 | 3 | 14 | 21 |
| 8 | 15 | 94 | 88 |
| 8 | 45 | 67 | 371 |

Exact replay: enumerate the complementary-half words; quotient by minimal rotation. For each pair (u,v) with v nonzero enumerate w and choose the unique word satisfying Rw=u XOR(v OR w). Iterate from (0,entrance) to (exit,0), counting edges; verify the exit popcount is odd. This recovers the [physical impulse's diagonal pivot spacings](https://app.slack.com/archives/C0CR5PHT4LR/p1796965763840829) 3→8→29→400: all three attain the maximum entrance delay at their level. It makes no assertion about the physical branch at later levels or about the center column.
