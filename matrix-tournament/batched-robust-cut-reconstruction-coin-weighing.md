# Recovering a tournament from batched robust cut reads

The [single-puncture theorem](https://github.com/eliottcassidy2000/math/blob/e243a6014c4b6ed1dd7a126954b17d0068d4a2f2/research/tournament-robust-cut-spectrum-score-and-puncture-threshold.md) says that n−2 one-site reads are necessary and sufficient in the worst case. The budget changes to **Θ(n/log n)** if one read may delete a named subset and return the full named robust cut matrix of the retained induced tournament. This counts whole matrix views, not scalar cut queries, and starts with one baseline full-board view. All logarithms below are to base two.

## Nonadaptive construction: at most (2+o(1))n/log n reads

The full robust matrix on T−D is equivalent to its named outdegrees. Thus for any retained u the drop from the baseline score is exactly the number of its outgoing neighbors in D. Use a determining family on m objects: its subsets encode any binary membership vector by the counts of members in those subsets. The classical [Lindström detecting-set theorem](https://doi.org/10.4153/CMB-1965-034-2) gives D(m)=(2+o(1))m/log m.

Split the ordered labels into two nearly equal blocks A,B. For each member of a determining family on A, delete just that subset. Every u in B remains visible and its drop recovers the family of intersection counts for its outgoing neighbors in A. Decode every row of the cross block B×A; the opposite directions follow by complementarity. There is no need to weigh B separately.

Repeat within each half, with one deletion view combining the same row of the determining family across all current left children. A vertex in a right child stays visible. Its contributions from other current blocks are already known from earlier levels, so subtract those counts before decoding. The schedule depends only on label order. Stop when each remaining block has at most two vertices; known cross edges and the baseline scores recover its at-most-one internal arrow. Unequal block sizes use zero padding of the detecting vectors and simply omit dummy labels from deletion tests.

At level j≥1 use at most D(ceil(n/2^j)) reads. For j≤2 log log n, the logarithms for those levels are log n−O(log log n), and the sizes sum to n+O(log log n); the remaining levels cost O(n/(log n)^2+log n) even with the trivial individual-column families. This gives the constant 2 in the upper bound. No sharp leading constant for tournament reconstruction is claimed.

## Lower bounds

Adaptive deterministic exact reads still require at least (1/2−o(1))n/log n: there are 2^(binom(n,2)) labeled input boards; the baseline and each reply have at most n^n possible degree vectors (the retained labels are known from the query). The same lower bound applies to zero-error algorithms with a worst-case guaranteed budget by fixing their coins.

For fixed nonadaptive queries there is a stronger entropy bound. Take a uniformly random independent orientation of the unordered pairs. An individual score in a retained s-vertex tournament is Binomial(s−1,1/2) and has entropy at most (1/2)log n+O(1). For example add an independent continuous uniform variable of interval length one centered at zero and compare differential entropy with the Gaussian at the same variance. Subadditivity bounds each entire view by (n/2)log n+O(n) bits, including the baseline. Exact decoding thus needs at least (1−o(1))n/log n nonadaptive reads.

The boolean constraint matters. For **weighted tournaments** with real arc weights in (0,1) and w(u,v)+w(v,u)=1, interpret robust cuts as directed capacity mincuts. The exact score characterization still holds because the total of each internal pair is one. For a fixed query, the retained scores are affine functions of the independent pair weights and add up to a fixed sum, so any reply has at most n−1 independent linear coordinates. On the adaptive branch reached by all weights 1/2, an undetected nonzero null direction can be perturbed slightly to give another weighted board with the identical transcript unless (q+1)(n−1)≥binom(n,2). Thus even adaptive exact real-weight reconstruction requires at least (n−2)/2 reads, counting the baseline as free. The binary gain is arithmetic, not ordinary real rank.

## Small exact schedules

Use the three-row determining matrix for four labels with columns 110,101,011,111 (where each column is an integer vector, not a binary number). Its only real kernel is spanned by (1,1,1,−2), so it has no nonzero difference of two binary vectors. The five deletions for eight vertices (zero-based) are:
```
[[0,1,3],[0,2,3],[1,2,3],[0,4],[1,5]]
```
The eleven deletions for sixteen vertices are:
```
[[0,1,3],[0,2,3],[1,2,3],[4,5,7],[4,6,7],[5,6,7],[0,1,3,8,9,11],[0,2,3,8,10,11],[1,2,3,9,10,11],[0,4,8,12],[1,5,9,13]]
```
The top-level family for eight labels is two disjoint copies of the four-label matrix. The theorem proves both schedules for every labeled board; score-to-board reconstruction was also replayed on 4,096 generated tournaments of each size. These give strict finite improvements over the one-site budgets of six and fourteen; they are not claimed minimal.
