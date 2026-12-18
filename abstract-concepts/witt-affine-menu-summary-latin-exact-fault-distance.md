# The Latin summary sector has an exact physical fault distance

For a fixed extended-Hamming shore of length n=2^k, choose an affine menu of s=2^a directions, with 1<=a<k. Write q=n/s. In the [coset-summary sector](https://github.com/eliottcassidy2000/absolute-shtuka/blob/b51110bcd6279a9d0aa2cd9d31de2b24e82d86bf/sources/split-witt-affine-menu-higher-rank-fourier-coset-invariance.md), the exact minimum number of wrong named contact directions needed to turn one register into a different register is
```
D = 2^(n−qa−1).
```
Equality comes from a two-symbol swap on one binary box in a single Latin table. This extends the [four-direction plane distance](https://github.com/eliottcassidy2000/math/blob/ffbcf061e6677e53e9647d519121afc4152a58b2/research/riemann-witt-latin-contact-register-minimum-fault-neighbors.md) but stays within the summary sector for larger menus.

## Latin trades and exact multiplicity

Each parity profile gives a Latin table of arity b=q−1, alphabet U=F₂^a. For two differing tables, no coordinate line contains exactly one changed cell: both line strings are permutations. Slice by one coordinate. There are at least two nonempty slices of the disagreement, and each satisfies the same rule; induction yields at least 2^b cells. At equality there are exactly two slices, each a minimum box, and their supports coincide since each line in the sliced coordinate must see both. Induction therefore gives a literal product of two positions in every coordinate. On every edge of this binary box the two changed cells exchange their values, so the original table alternates the same two symbols throughout the connected box.

This is attainable for every menu: use the additive table H(s_1,...,s_b)=Σs_i, choose a nonzero vector a_0 and two input positions differing by a_0 in every coordinate, then exchange the two values on that box. Independently, a given parity and internal XOR summary in one coset has exactly 2^(s−1−a) preimages by rank a+1 of the local linear map. Thus one table cell corresponds to 2^[q(s−1−a)] named contacts. Multiplying by 2^b proves D.

The maximum number of minimum-distance neighbors of any one summary register is
```
2^(q−1−(k−a)) · binom(s,2) · (s/2)^(b−1).
```
For each pair of symbols in a b-ary Latin table, connect their cells along each coordinate line. These cells number 2s^(b−1). A minimum binary box carrying those two symbols must be a whole connected component since every line edge at its vertices stays inside. Each such component consumes 2^b cells. The additive table attains the bound simultaneously for every symbol pair: moving between the two symbols always adds their fixed difference to the chosen input coordinate, so all the components are binary boxes. Finally multiply by the number of parity profiles, since a minimum change affects only one.

## A larger apparent margin can be false for physical faults

For length 16 and an eight-direction menu, q=2, b=1: the Latin summary has distance **512** and exactly 28 nearest neighbors per register. But the [unrestricted two-direction switches](https://github.com/eliottcassidy2000/math/blob/7666e47414e41f82b86c735db06467a62d8a4397/research/split-witt-saturated-contact-direction-minimum-distance.md) on the same linear shore already give physical distance **128**, even using a pair of directions inside the menu; the full named register has no smaller difference by that result. Thus summary restriction multiplies the apparent worst-case fault distance by four. For the four-direction plane at length 16 the formula gives 128 and 48, agreeing with the plane's exact classification. This compares local physical readouts, not arithmetic descent.
