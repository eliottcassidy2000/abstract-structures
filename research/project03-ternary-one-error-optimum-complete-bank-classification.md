# All optimal ternary one-error banks are protected-branch banks

At modulus 3·2^k, k≥3, put m=2^(k−2). The [exact ternary count](https://github.com/eliottcassidy2000/abstract-structures/blob/12f02fa86e51acba61cc260d30eef0741c996183/research/project03-ternary-register-exact-one-error-count-all-depths.md) is 21m+8. Every bank attaining it has the same architecture: all pure leaves and columns, two omissions in each branch, and **exactly one protected branch** whose pure ancestor signatures cover and distinguish all its panels. The two unprotected branches have complementary omission pairs. The protected branch need not buy the top mask specifically: a different laminar cover can replace it.

At minimum height N/4, the exact number of distinct optimal **physical mask banks** is
```
165888                         for k=3;
30 · 2^(9m−8) · A_m² B_m       for k≥4,
```
where A_1=B_1=1 and
```
A_(2h)=2 A_h B_h,       B_(2h)=B_h²+2 A_h B_h.
```
There is no quotient by row or column relabeling here; masks are named. In particular B_m/A_m=2−1/m.

## Spending the single unit above the formal bill

Use the [laminar baseline proof](https://github.com/eliottcassidy2000/abstract-structures/blob/cf42063bd0a4e2719f8b7868222f6187d74b86/research/project03-one-error-all-binary-depths-and-four-unreadable-cells.md). Its formal bill is U=21m+7; omitting a pure column adds at least two, so all four pure columns occur. In one branch let r count the useful proper ancestor masks below its top label, and t the panels with only one pure leaf.

* If r≤m−3, the bill has strict surplus at least four. If t>0 in any branch, the relevant equality inequalities have surplus at least three (and a fully exceptional branch costs at least four extra). Neither fits.
* If r=m−2 in some branch, it must spend the single extra unit: there is one added mixed mask in every column and no protector elsewhere. For that column take the one omitted child per panel. Its r pure ancestors and one extra mixed mask must distinguish all m panel representatives. These m−1 masks are laminar, so one panel has empty combined signature. Thus this branch exposes a child in **every** column, conflicting with the omissions in either other branch. Hence r≥m−1 everywhere.

All pure leaves now occur. For each branch, equality in the mixed bill means two columns with no extra probe beyond the one child per panel. There cannot be more: each omitted column uses m deficient rows, and each of the 2m rows admits only one deficiency. Thus the omitted-child choices in the two columns are opposite in each panel. In the other two columns the sole extra mixed mask must be the top-by-column gate, to cover all the remaining omitted children. At each of the omitted columns, the pure ancestors have to distinguish all m panels. With exactly m−1 such probes, one panel has the empty signature and exposes a child at both omissions. If the single extra read were mixed, there would still be at least five exposed branch-column incidences in four columns. An ineffective pure read likewise cannot prevent a collision. Therefore the extra read augments one branch's pure ancestor bank from m−1 to m masks (possibly using its pure top label). That bank must now cover all m panels, or the six exposed incidences still collide. Conversely coverage protects both omissions of that branch, and complementary omissions in the other two branches make the construction pass. This classifies all optima, not just a sufficient architecture.

## Count the pure and mixed choices independently

In a complete binary tree of m panels, let A_m count m−1 laminar masks distinguishing every panel with one empty signature; B_m counts m masks distinguishing and covering every panel, allowing the tree root. To count A_m, the root cannot be selected, and one side has an empty signature while the other is covered. To count B_m, either omit the root and cover both halves or buy the root and leave one empty child signature. This yields the displayed recurrence, and taking ratios gives the exact B_m/A_m. The pure factor for each protected-branch choice is A_m² B_m.

For the mixed factor, use [Euler's thirty omission schedules](https://github.com/eliottcassidy2000/abstract-structures/blob/1447c5e08a930ceefb4fd4aeadaf2473d3274b52/research/project03-ternary-optimal-branch-omission-palettes.md) and [his exact missing-cell classification](https://github.com/eliottcassidy2000/abstract-structures/blob/ea8985e9b2efac52fced4a0b05550409f3f2c4a7/research/project03-ternary-column-height-ten-missing-cells.md). A fully readable panel has eight choices: two orientations of the omitted pair and two child choices in each non-omitted column. Each axial branch has one special panel with every choice forced and m−1 unrestricted panels.

For k≥4 the odd branch has two separate panels each missing one cell. Each of those panels has four choices, whether the affected column is omitted (forcing the orientation) or not (forcing one non-omitted choice). Thus each of the thirty schedules has 2^(9m−8) mixed banks. For k=3 the two odd-branch panels each have two affected columns, +1 and −1, with opposite children forced. If that pair is omitted there are sixteen joint odd-branch choices; otherwise there are four. Exactly eight schedules use the pair {+1,−1} in the odd branch: two when the odd branch is protected, three for each axial protector. The remaining twenty-two do not. The axial factors are eight each and the pure factor is A_2² B_2=12, giving `(8·16+22·4)·8²·12=165888`.

The same architecture classifies the unrestricted-height optima. There the schedules number 3·6²=108, every panel has eight choices, and the pure factor is unchanged. This separates the count of physical banks from the height of their normal representatives, following the [marked integral comparison atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/cards/kaczynski-observation-gluing-atlas.md) and the [one-extra-read protection in the original ternary proof](https://github.com/eliottcassidy2000/abstract-structures/blob/12f02fa86e51acba61cc260d30eef0741c996183/research/project03-ternary-register-exact-one-error-count-all-depths.md). It counts finite designated-ray read banks, not occurrences of a ray along a particular rotation.
