# Dense chord distance down to twice the missing degree

The [exact dense-bank distance](https://github.com/eliottcassidy2000/abstract-structures/blob/d39b70c11ef93d67159f66193baf3db85ac52bcf/concepts/rooted-cycle-observations/circle-chord-banks-exact-adversarial-distance.md) remains n−Δ−3 under the weaker condition n≥2Δ+6, where Δ is maximum missing degree. For every even Δ≥2 there is a bank at n=2Δ+4 with **distance zero**. For those Δ, only the one intermediate size n=2Δ+5 separates the counterexamples from the uniform formula.

Use the same two-partition grid: rows/columns are x+y and x−y, and each cell contains s_ij≤2 marks. A queried chord disagrees iff its ends are in different rows and columns. Let k=Δ+2. A line of length r≥k+1 already gives at least (n−r)(r−k)≥n−k−1 disagreements, by bounding agreeing and missing cross-links per outside vertex. So assume all row lengths r_i and column lengths c_j are at most k. The complete-bank number E of agreeing edges satisfies
```
2E = Σ_ij s_ij(r_i+c_j−2) − Σ_ij s_ij(s_ij−1).
```
The second sum avoids double-counting the doubly occupied cells. Since (k−r_i)(k−c_j)≥0, we have r_i+c_j≤k+r_i c_j/k. Also Σ_ij r_i c_j=n². Consequently
```
2E ≤ n(k−2)+2n²/k − P,
P = Σ_ij (2−s_ij) r_i c_j/k + Σ_ij s_ij(s_ij−1).
```
For d≥5 doubled cells, P≥2d≥10. For d≤4, the first sum is at least (n²−d k²)/k (all nondoubled cells have factor at least 1), so P≥2d+(n²−d k²)/k≥16+4/k when n≥2k+2 and k≥4. After subtracting E and at most nΔ/2 missing queries from the complete bank, the number of disagreements is at least
```
L(n)=5+(n/2)(n−2k+3−2n/k).
```
At n=2k+2 this is n−k−1+1−4/k≥n−k−1. The difference L(n)−(n−k−1) is increasing thereafter: its unit increment at n=2k+2 is k−1−5/k>0, and its second difference is positive. The cases k=2,3 follow from the old threshold or the complete-bank theorem. The known single-label reflection gives the matching upper bound (two queried antipodes at a minimum-degree mark).

**Near-sharp counterexample.** For even k=Δ+2≥4, take a 2 by k/2 grid with two labels in every cell, querying every pair in one row or one column. Every vertex has k−1 neighbors in its row and exactly two more in its column, so n=2k, minimum degree k+1, and missing degree k−2. Both partitions are nonconstant, so generic row and column coordinates, with antipodal twins in each doubled cell, give two incongruent configurations with identical readings. This does not claim an obstruction at n=2Δ+5.

Three earlier pieces that matter: [Neményi’s degree-only mixed-fault range](https://github.com/eliottcassidy2000/math/blob/0209a2fc418cb1ce070be12b4cc00229a07131d1/research/dark-circle-mixed-fixed-bank-degree-only-sharp-range.md) motivates seeking a threshold in missing degree without conditioning on a clean anchor; [two cliques sharing antipodes](https://github.com/eliottcassidy2000/math/blob/124df7550ca314d99f1dde2075461b4733b6db90/research/dark-circle-rook-obstructions-need-many-rows.md) warn against capping grid size; the [four-hub wheel lower bound](https://github.com/eliottcassidy2000/math/blob/1d47aa498a87e6013ca918740c2fe55e60af7103/research/erdos-dark-circle-four-hub-wheel-bound.md) uses template reduction at sparse degrees, whereas this dense bound uses all row/column occupancies at once.
