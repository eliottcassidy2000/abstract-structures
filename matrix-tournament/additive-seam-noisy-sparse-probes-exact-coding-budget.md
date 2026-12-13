# Noisy sparse seam probes have the exact budget of a local code

Fix a known balanced binary baseline with d quotient bits. Each fixed probe reads the changed scalar bit of one named edge. Allow e wrong replies and s flagged erasures, and put D=2e+s+1≥2. For any fixed positive edit bound t, on all sufficiently large dyadic boards the **exact** minimum is
```
q/2 · N₂(d,D),
```
where N₂(d,D) is the shortest length of a dimension-d binary linear code of minimum Hamming distance at least D. This holds both for detecting unchanged versus up to t edits, and for **recovering every pattern** of up to t edits, including unchanged. It is a fixed-bank theorem, not an adaptive noise bound. Quotient dimension and noise and sparsity parameters are fixed as q grows.

Thus in the three-bit quotient, the exact budget is
```
q/2 · [D + ceil(D/2) + ceil(D/4)].
```
For example, one wrong reply and no erasures takes exactly 3q probes. With no errors and just one flagged erasure, it takes exactly 2q. These rates can exceed the [all-radius noise-free optima](./additive-seam-all-sparse-edit-probe-rates-tree-shells.md), which permit some degree-d stars precisely because D=1.

## Lower bound: each star must be a code

The change transcript of an edit at v alone is the evaluation of its d-bit form on the incident directions of the probed graph. This is a dimension-d linear code if no single edit is missed. To distinguish a transcript at distance at most 2e+s from the all-zero transcript, an adversary can erase up to s differing positions and split the remaining discrepancies between the two explanations, each using at most e flips. Thus the local code must have distance at least D, and every star must contain at least N₂(d,D) probes. Summing degrees gives the lower bound. Repeat queries, if allowed, count separately in the star. No other sparsity assumption is needed for this lower bound.

## Upper bound: lift any shortest code, not just a simplex

Take the columns of a generator matrix of a shortest code. Use two sheets of the color space F₂^d. Each column contributes one translated matching from the left sheet to the right sheet, giving a colored multigraph of degree N₂(d,D). Repeated generator columns are allowed and get separate matchings. Lift this multigraph to girth greater than max(2,2t) using [the 2-power voltage construction](https://github.com/eliottcassidy2000/math/blob/e068f4a769bdcfdb2639c10d94e6a14e7a63303c/research/additive-seam-high-girth-sparse-edit-probe-banks.md) with distinct generator labels even on parallel edges. In the lift there are no parallel edges (they would give a two-cycle); each star has the prescribed coordinate code. The number of rows per color in the lifted packet is a power of two. Hence the packet tiles every sufficiently large dyadic balanced board with no remainder.

A nonzero edit pattern on u≤2t rows contributes at least Du nonzero local coordinates before combining the reads from the two endpoints of an edge. An edge can erase at most two of these contributions, and only when both endpoints are edited. Their induced queried graph is a forest, with at most u−1 edges. Thus the observed distance from zero is at least Du−2(u−1)≥D. Applying this to the difference of any two patterns of up to t edits gives the distance needed for full recovery against e errors and s known erasures. The lift argument itself was already used for noise tolerance by Nemenyi; using a shortest local code and the single-row lower bound makes the budget exact.

## Dimension three

For a binary code with minimum distance D, puncture the support of a minimum-weight word. Its residual code loses one dimension and has distance at least ceil(D/2): a word outside that one-dimensional span and its sum with the minimum word both weigh at least D, and the sum of their weights is D plus twice their common residual weight. Repeat once more for dimension three. This proves the lower bound D+ceil(D/2)+ceil(D/4).

For attainment write D=4a+b, 0≤b<4. Concatenate a copies (on the same three message bits) of the seven nonzero F₂³ columns, giving distance 4a. When b=1 add a basis; when b=2 add a basis and its sum; when b=3 add a seven-column simplex punctured at any one column. The added lengths are 3,4,6, precisely the respective excesses in the formula. Distance adds at least b, proving optimality.
