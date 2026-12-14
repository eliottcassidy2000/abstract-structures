# A size surcharge absorbs an arbitrary free-edge budget in Erdős #151

The [two-free-edge receiving-link theorem](https://github.com/eliottcassidy2000/math/commit/b151390efc9f53909dd76e9dc53af39292372406) extends to any upper bound k≥2 on the number of free (triangle-free) edges, if the graph has
```
n ≥ floor(d²/2) + k − 2,   d ≥ 8.
```
Some maximum-degree neighborhood has a safe one-vertex extension, i.e. the resulting d+1 vertices contain no ambient maximal clique of size ≥2. This is a restricted #151 result, not a theorem at the original size boundary for k>2.

**Free edges meeting a maximum-degree center.** If j≥1 free edges touch v, their endpoints are isolated in its link. The remaining q=d−j link vertices have minimum link degree at least one, so send at most q(d−1)−2ceil(q/2) exterior incidences. At most k−j exterior sites meet a free edge into the link. If there is no safe extension, every other site must see a link edge and costs two incidences from the q vertices. At our n the lower bound 2(n−d−1−k+j) is at least the lower bound used for two free edges at n=floor(d²/2). It increases with j and the upper bound decreases with j; the same j=1 comparisons (d even at least 8; d odd at least 9) contradict. Hence all free endpoints are below full degree.

**Common budget.** Suppose no max-degree neighborhood extends safely. At any full-degree v use the link/exterior notation of the source: b counts exterior sites with a free contact, D is link ambient degree deficit, E is exterior excess over two contacts at nonexceptional sites and the full contact count at exceptional sites, and q=e(link)−ceil(d/2). Comparing exterior incidences as in the source now gives
```
D+E+2q ≤ 6 + 2b − 2k ≤ 6.
```
Also D≥1 and E≥b when b>0 since free contacts go to low endpoints. This implies q≤1: for q≥2 and b>0 one needs 1+b≤2+2b−2k, impossible as b≤k and k≥2. For b=0 and q≥2 the right side for D+E is ≤2−2k<0. For q=1 we get D≤2: if b=0 then D=0; if b>0 the inequality D≤4+b−2k≤4−k≤2 suffices. The receiving high-leaf count is E−b as in the source. For q=1,b>0 it is at most 3+b−2k≤3−k≤1; for q=1,b=0 it is zero. For q=0, D≤4 (if b=0 use 6−2k≤2, otherwise use 6+b−2k≤4). The absolute D+E≤6 also preserves the exclusion of an isolated three-vertex path, since d−1≥7.

These bounds are precisely the hypotheses needed in the remaining link-shape and sending argument: uncrowded links are even matchings, crowded links have residual four-vertex trees (even d) or triangles/five-vertex trees (odd d); there are ≥u−E thin exterior sites, using the same or larger u than before. The lower bounds on thin sites at isolated edges and the low-endpoint capacities are therefore unchanged. Every max-degree vertex sends at least two witness arrows while each receiver has at most one high leaf and hence indegree at most one, contradiction. The surcharge operates before the counting, not by adding auxiliary vertices to an existing graph.
