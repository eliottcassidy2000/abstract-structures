# The ternary register costs exactly one extra read

For `N=3·2^k`, k≥2, put g=3·2^(k−2). The exact minimum number of distinct fixed physical affine masks correcting one wrong reply is
```
7g+8,
```
and the bank can be realized at the minimum height N/4. Thus the ternary column register costs **one more read** than formal substitution into the [q≥5 formula](https://github.com/eliottcassidy2000/abstract-structures/blob/cf42063bd0a4e2719f8c3298b2fe28103b660fcf/research/project03-one-error-all-binary-depths-and-four-unreadable-cells.md), for every binary depth. The one extra read is a top-branch label, not a fifth column and not a height increase.

## Lower bound: six omissions cannot use four columns without a protector

The result at k=2 is the [known 29-read modulus-12 bank](https://github.com/eliottcassidy2000/abstract-structures/blob/584090591e603c6c7b249289bd53f232f587eccb/research/project03-one-error-mod-four-times-odd-prime-sharp-height-and-budget.md). For k≥3 use the columnwise laminar bill in the q≥5 proof, which is independent of q and supplies the lower candidate U=7g+7 when b=4. Suppose there is a bank with U reads. All four pure columns must be present, by the strict lower bound when p<b.

Write m=g/3. In each branch the equality case of that bill has all 2m pure leaves and exactly m−1 pure ancestors that can distinguish panels. To see it, let t be the number of panels with only one pure leaf and r the number of useful pure ancestors. If r≤m−3, the laminar bill has strict surplus for p=4. If r=m−2, at least one extra mixed probe is needed in each column; because all pure columns are present, there is no sparing column of the type that could recover the bound, and the surplus is at least one. If r≥m−1 and there is an ordinary panel, the surplus is at least `t(b−1)+r−(m−1)`. If every panel is exceptional, the direct count of the compulsory two cells per panel has strict surplus at b=4. So t=0,r=m−1. A pure top-branch label would add a read without helping the internal panel bill and cannot occur at equality.

Now each branch selects one baseline cell per panel per column and exactly b−2=2 additional mixed probes. It must have at least two columns with no extra probe. Each such column leaves one deficient row per panel; each row can be deficient in at most one column, so there are exactly two such columns. In either of them the omitted child from each panel is separated from the other omitted children solely by its pure panel signature plus its one pure leaf. The m−1 laminar ancestors can have at most m−1 distinct nonempty signatures. There must be a panel with empty signature. Therefore in each omitted column, that branch has an omitted child with no extra hit aside from its pure leaf and the common pure column bit.

If two branches omit at the same column, the two exposed children just described are at distance two. Six omissions across three branches cannot occupy distinct columns in a four-column bank. This contradicts equality and proves the lower bound U+1.

## Upper bound: protect exactly one branch

Use the same q≥5 bank except that two branches may share their two omitted columns, and add the pure top label of one of those branches. In normal-slope coordinates label the branches by finite even binary slope A, finite odd slope B, and the vertical branch C. Use omitted-column pairs
```
A: (0,∞),  B: (1,−1),  C: (0,∞).
```
For each sister panel choose opposite readable children in its two listed columns. The [exact ternary missing-cell classification](https://github.com/eliottcassidy2000/abstract-structures/blob/ea8985e9b2efac52fced4a0b05550409f3f2c4a7/research/project03-ternary-column-height-ten-missing-cells.md) guarantees this at height N/4:
* In A the panel (0,n/2) uses binary slope 0 at ternary 0 and n/2 at ternary ∞. Other panels in A have no holes at these ports. For C swap coordinates and use the swapped assignment.
* In B the two diagonal misses are at binary slopes n/2−1 and n/2+1, in ternary columns −1 and +1 respectively. Their sisters can take the complementary port. At k=2 the two missed rays are themselves sisters and take their complementary ports directly. At k=3 the additional misses are exactly on the other members of their two panels and enforce the same opposite assignments rather than contradicting them.

At all other columns choose any readable child per panel, available by the [parent height theorem](https://github.com/eliottcassidy2000/absolute-shtuka/blob/c1297a1a0d5fb8892c82d8720dcc3828d2d75d48/sources/hardy-project03-dyadic-odd-height-one-error.md). Read all pure leaves and columns, g−3 pure panel masks, one child per panel-column, and the three branch-by-column probes except the six omissions. Add the pure top label of C. All comparisons pass by the old proof, except the deliberate A/C coincidences of omissions, where the new pure C probe distinguishes the exposed children. There are `2g+4+(g−3)+4g+(12−6)+1=7g+8` reads.

The [absence of a shared optimal cut](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md), the [near-maximal clique-line constraint](https://github.com/eliottcassidy2000/abstract-structures/blob/1a83de95f5bf918995ee953ce16529b409a8c9b4/research/project03-near-maximal-singleton-deletion-hamming-blocks.md), and the [doubled shared winding receipt](https://github.com/eliottcassidy2000/math/blob/e518e2d3695a0e7a28d5a9e6c66d6a6e14f8a660/research/lonely-runner-fixed-sixteenth-physical-primitive-bank-no-unit-minor.md) all distinguish between a repair of individual overlaps and a shared repair of the joint object. Here one branch label protects two overlapping omissions at once. This is a finite read theorem for a designated ray, not a statement about the actual Lean rotation.
