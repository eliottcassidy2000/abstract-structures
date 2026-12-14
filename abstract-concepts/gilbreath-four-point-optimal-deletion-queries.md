# Three fixed deletion masks are optimal on five positions

Continuation of [the one-spare theorem](gilbreath-prime-tags-and-all-subset-obstruction.md) and [Cauchy's three-adaptive/four-fixed certificate](https://github.com/eliottcassidy2000/math/blob/d1c327d718a24b64a79285d2486c034f374dbcf1/research/gilbreath_one_spare_sharp_all_subset_winner_masks_20261214.md). Compare also [the guarded selection compiler](https://github.com/eliottcassidy2000/abstract-structures/commit/c2b8982966a0bbe04c554e40b1a8093b065c0502). This result concerns which comparisons suffice inside a five-entry real pool, not prime occurrence.

Label five ordered inputs 0 through 4. A query omits one input and reads the three-mark mask on the resulting four: the two first-row comparisons, then the apex. A collection certifies homogeneous direction if agreement on its queries implies that the common answer is all-left or all-right. This does not assert agreement on the unqueried masks.

**Exact query count: three.** They can be fixed in advance: omit 0, 2, and 4. Even two adaptive mask-only queries do not suffice.

Let the original four gaps be a,b,c,d>0. The endpoint deletions compare (a,b,c) and (b,c,d); agreement makes the first comparison row constant. If tied, a=b=c=d; the middle omission sees (a,b+c,d), whose first comparison is strict right. Reflect the tape to reduce the strict case to a<b<c<d. If the common apex is left or tie, then d−c≤c−b≤b−a<b. But now the middle omission sees d<b+c in its second comparison, contradicting the common first-row right mark. Thus the three fixed queries force one direction.

For optimality below, a row fixes the first omitted index and the returned mixed mask W. Each table entry gives a different positive-integer four-gap tape on which that first answer and the chosen second answer are both W. For first index 3 or 4 reflect the index-1 or index-0 witnesses (reverse the gaps; reverse each row and exchange L/R). L/R means the larger parent is on the left/right. Every witness uses strict comparisons. Reading only the first mask gives the same information across the row, so it cannot pick a universally distinguishing second omission.

| First omission | W | Second 0 | Second 1 | Second 2 | Second 3 | Second 4 |
|---:|:---:|:---:|:---:|:---:|:---:|:---:|
| 0 | LLR | – | 1,5,4,1 | 8,4,3,1 | 9,8,5,1 | 7,6,4,1 |
| 1 | LRR | 1,2,1,4 | – | 3,1,1,5 | 2,1,1,4 | 3,2,4,6 |
| 2 | RLL | 1,1,3,2 | 1,1,4,3 | – | 1,4,1,2 | 1,3,2,2 |

Replay each entry by dropping the first/last gap at an endpoint omission, and merging the two adjacent gaps at an interior omission. This is a finite adversarial lower certificate, not an estimate from a search. The open query-design question is whether three fixed omissions suffice at every m; three adaptive ones already suffice.


## Necessary form of a fixed three-query certificate at every size

For every m≥4 any fixed certifying family must contain **both endpoint omissions**, even if only strictly mixed masks are considered. This uses the [outlier construction](https://github.com/eliottcassidy2000/abstract-structures/commit/08aebb13a06d0a16d437982a2a0e2848e8a93ead): take a tail whose gaps grow geometrically so that every selected tail wins exclusively right. Prepend a point so far left that every fold touching it wins left (only the first-column parent contains its contribution; over finitely many cones one separation beats all the sibling debits). All omissions except the left endpoint then agree on the strict mixed pattern of an all-left first column and all-right remainder. Reflection supplies the right-end witness.

Two fixed queries therefore have to be exactly the two endpoint omissions. But these fail at every size: give the full pool the m gaps g_i=K(i+1)−2^i for i=0,...,m−1, with K>2^m. Both consecutive windows have the row word R,L,R,R,..., since the first differences are positive and strictly decreasing, the second unsigned differences are consecutive powers of two, and those produce strictly right comparisons at every further depth. So at least three fixed reads are necessary at every m≥4. When three fixed reads are enough, they have the form {0,d,m}; the general search is over the interior d only. Four fixed reads (or three adaptive) give the known upper bound.
