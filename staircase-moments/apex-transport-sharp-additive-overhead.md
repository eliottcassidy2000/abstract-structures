# The exact distance law forces a sharp additive overhead bound

Use the [apex-only distance formula](https://github.com/eliottcassidy2000/math/commit/df66816f98bf8535a0fa6d8d726d26f416b1fdf3): for near-regular tournaments on 2m labeled vertices the move distance is H+2(M−ν), where H counts disagreeing arcs, M counts monochromatic disagreement components, and ν is matching size in their legal high-to-low buffer graph. Then

    distance − H ≤ 2 floor((4m−2)/9)    (m≥2).

The bound is attained for every m=9s+5, s≥0. So for infinitely many orders it is the exact maximum surcharge over the direct disagreement count, not merely a bound on how far a seam can be moved.

Take a minimum vertex cover of the bipartite buffer graph. By the matching theorem it has ν vertices. Let h and l count the physical high and low vertices in the uncovered locked components. There is no legal arc from those h highs to those l lows. If h>0, summing the high outdegrees and subtracting the maximum outgoing arcs to other highs gives at least h(h+1)/2 outgoing arcs to lows. All must land in the other m−l lows, so h+2l≤2m−1. Applying the same argument to incoming arcs to the uncovered lows gives 2h+l≤2m−1 if l>0. Therefore if both types occur, h+l≤(4m−2)/3; if just one occurs then h+l≤m≤(4m−2)/3. Each uncovered locked component uses at least three vertices, so 3(M−ν)≤h+l. This proves the bound.

For equality set m=9s+5, h=6s+3 and r=m−h=3s+2. Split the high and low classes into H₀,H₁ and L₀,L₁ of sizes h,r and h,r respectively. Set all intergroup arcs as

    L₀ → H₀ → H₁∪L₁ → L₀.

On each of H₀,L₀ put a regular tournament obtained by blowing up a regular tournament of odd order h/3 with directed triangles. On H₁∪L₁ place a near-regular board with H₁ high, L₁ low (delete an apex from an odd regular board and relabel). The outer arcs give the intended global degree classes: H₀ scores (h−1)/2+2r=m, L₀ scores (h−1)/2+h=m−1, and each inner score is its local score plus h. To form the target reverse every triangle inside the blowups but change nothing else. The only disagreements are those 2h/3 individual triangles, all locked. Their buffer graph has no edges, because every arc between H₀ and L₀ points low-to-high. Thus the surcharge is 4h/3=2 floor((4m−2)/9), and for this family the total distance also attains the 5H/3 ratio.

The proof identifies when the additive cost is large: not just many cycles, but large collections on opposite shores whose direct buffer directions are all wrong. This is a statement about apex-move distances, not a Hamilton-path-count bound.
