# One wrong projective read with a deep binary register and a large odd prime

For `N=2^k q`, k≥3 and q odd prime, let `m=2^(k−2)`, `g=3m`, and `b=q+1`. There are three mod-2 branch cylinders, m sister panels in each branch, and 2g binary leaves in total. If **q≥37 and b>2g−3**, the exact minimum number of fixed physical masks at distance three is
```
(g+4)b + 3g − 9.
```
It is attained at the minimum possible coefficient height `2^(k−2)q`. This extends the [4q count-height joint optimum](https://github.com/eliottcassidy2000/abstract-structures/blob/584090591e603c6c7b249289bd53f232f587eccb/research/project03-one-error-mod-four-times-odd-prime-sharp-height-and-budget.md) to arbitrarily deep binary coordinates in the stated range. The new economy is that a branch-by-column read is shared by all its panels, while pure panel probes separate the missed children.

## Construction and height

Take all 2g pure binary leaves and all b pure q-columns. In each branch take all but one pure panel parent (g−3 total). Take one full child cell per panel per column (gb total). Ordinarily take all three mod-2-branch-by-column probes, but omit two in each branch, six distinct columns in all. In the two omitted columns of a branch, choose opposite children in each of its panels. Each row then lacks a mixed hit in at most one column.

The distance check has four cases. Same row in distinct columns has two pure column gates and a mixed gate on at least one side. Sisters in one column have two pure row gates and one cell. Non-sisters in the same branch and column have two pure rows and at least one of their distinct pure panel parents. Different branches in one column have two pure rows and at least one branch probe since the omissions were disjoint. If both coordinates differ, the pure rows and columns alone give four. The total is `2g+b+(g−3)+gb+(3b−6)`.

Hardy's [parent height bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1297a1a0d5fb8892c82d8720dcc3828d2d75d48/sources/hardy-project03-dyadic-odd-height-one-error.md) gives the exact lower cutoff H=2^(k−2)q, at which every parent cell is readable and therefore at least one child is readable in each panel and column. It also makes all the chosen pure and proper mixed probes available. For the six special columns we need *both* children in every panel. Use the six q-normal slopes j=3,…,8. For a binary normal class, select a primitive representative (u₀,v₀) modulo 2^k, then choose an integer t congruent to q⁻¹(v₀−ju₀) modulo 2^k with |t|≤2^(k−1). Choose u≡u₀ mod 2^k within 2^k of −qt/j, excluding u divisible by q: two consecutive choices in that interval cannot both be divisible by q. Set v=ju+qt. The pair is primitive at 2 and q. Its bounds are
```
|u| ≤ q·2^(k−1)/j + 2^k,    |v| ≤ j·2^k.
```
They are both ≤H for q≥37 and 3≤j≤8. Thus each of these columns contains every binary row at the stated height. Normals and their annihilator directions are interchanged by a fixed coordinate rotation, so the six q-directions are distinct.

## Lower bound: missed columns and the pure separation bill

In any sister panel, at least one pure leaf must be read: over one column there are only four possible distinguishing probes (two pure leaves and the two child cells). If only one pure leaf is read then both cells are forced in every column. Let t count such panels. Thus the forced cell baseline per column is g+t. For a binary row, call a column deficient if its pure column probe and all its mixed hits for that row total at most one. There can be at most one such column per row, since same-row comparisons in two different columns add the contributions of the two columns. This gives a physical deficiency budget, without any assumption on how high in the tree the mixed hits were bought.

Write p for the number of pure columns selected and f for the number of branches in which every panel has only one pure leaf. For any branch with an ordinary panel (both pure leaves), choose one such panel. Beyond that branch's forced cell baseline, it needs one extra mixed probe if the pure column is present, or two if it is absent, except that each missing required extra can be charged to a deficient row of the chosen panel. To verify: with a pure column and no extra, one sibling misses a mixed hit. Without a pure column and no extra, both siblings are deficient. With one extra, at most one sibling can reach two, even if the extra is a common ancestor. The two rows have at most two deficiencies total. A fully exceptional branch just pays its forced cell baseline. Including pure columns, this gives
```
column-indexed probes ≥ (g+t)b+(3−f)(2b−p−2)+p.
```
If t>0, then t≥fm and m≥2; taking the least over 0≤p≤b gives at least (g+5)b−6 (for f=3 the bound is even larger). Adding the at least g pure leaves, this exceeds the construction when b>2g−3. Therefore an optimum uses all 2g pure leaves.

Now each branch and column has baseline m selected cells (one per panel). If a branch-column has d deficient rows and its pure column bit is P, its mixed count z satisfies
```
z ≥ m+2−P−d/m.
```
For P=1 and no extra probe, at least m rows are deficient. For P=0, zero extras leave all 2m deficient; one extra still leaves at least m deficient. In all other cases the inequality is automatic. Summing d over one branch gives at most 2m, so if D=b−p then the total indexed count is ≥(g+4)b+2D−6.

To force the remaining pure probes, a near-optimal bank must have in every branch at least one **simple** column: pure column selected, no deficiency in that branch, exactly one extra mixed probe beyond baseline. Indeed total surplus above the last branch-column inequality is nonnegative and at most g−3−2D, by the explicit upper count and the 2g pure leaves already forced. A good pure column with two or more extras in a given branch consumes at least one surplus unit. Thus in that branch, at most `2m+D+(g−3−2D)≤2m+g−3<b` columns fail to be simple. At a simple column the sole extra must cover the omitted child of every panel; since m≥2, it is the entire mod-2 branch cylinder. Comparing the omitted children of two different panels there leaves exactly the two pure leaves unless some additional pure dyadic gate distinguishes their panels. These additional masks form a laminar family on the m panels in the branch, and a family of c cylinder masks yields at most c+1 signatures (classified by the smallest selected cylinder containing the panel, or none). Hence at least m−1 extra pure probes per branch, g−3 in total, are necessary. Together the bounds give the claimed count.

The synthesis separates the [maximum-distance sister matching](https://github.com/eliottcassidy2000/abstract-structures/blob/6d4666efec67365ecf5f38dfc57589b408cc9cf4/research/project03-projective-maximum-distance-unique-two-prime-bank.md), the [near-maximal tied-factor line obstruction](https://github.com/eliottcassidy2000/abstract-structures/blob/1a83de95f5bf918995ee953ce16529b409a8c9b4/research/project03-near-maximal-singleton-deletion-hamming-blocks.md), and the [bounded-letter projective palette steering](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b3fb8666c0a2a81153f8288af02222553a453886/sources/project03-arbitrary-closed-projective-limit-palettes.md): a shared branch test replaces many leaf tests, but the pure panel labels still have to separate the missed children. This remains a finite designated-ray identification problem, not a claim about the actual Lean ray or a height theorem for an arithmetic object.
