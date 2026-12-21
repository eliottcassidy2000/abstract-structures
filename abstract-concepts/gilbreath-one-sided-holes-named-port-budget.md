# The named-port budget of the one-sided Gilbreath rectangle

Let A=[0,D]∩Z minus holes H⊆[1,t], with t<D/2. Watch the two outputs (|a−b|,|b−c|) for independent a,b,c∈A. A named-port bank B⊆A keeps only middle values b∈B. It must witness all pairs in the original output relation, not reproduce their multiplicities. A fresh semantic rectangle, by contrast, is just a new formal state connecting all left and right words if the relation is full.

## Sharp range below the one-third threshold

For t≤D/3 and nonempty H, the [one-sided hole theorem](https://github.com/eliottcassidy2000/abstract-structures/blob/77d3680a10faf7e5adaee8b0fa2c68d8de003356/abstract-concepts/gilbreath-hidden-split-one-sided-hole-threshold.md) supplies a full output square. The bank {0,D}∪{D−k:k∈H} witnesses it, so at most |H|+2 physical middles are needed. Indeed 0 and D handle every pair except (h,D−k), h,k∈H, up to transposition. The middle D−k handles that pair by using 0 for D−k and a point in the intact upper interval for h: D−k+h if h≤k and D−k−h if h>k. The latter is strictly above t because D≥3t and h>k.

At least three physical middles are needed. Since only 0 and D can realize distance D, the pair (h,D) forces D, and (D−h,D) forces 0, for any h∈H. Neither endpoint can realize (h,D−h). These same two forced-endpoint pairs also show that no one-erasure-resilient physical bank exists, even if every allowed middle is measured.

The upper bound |H|+2 is attained, with a **unique** bank, when H=[1,t]. For each 1≤k≤t the only possible middles of distance D−k are 0 and D−k: the smaller endpoint of a realizing pair lies in [0,k], and all its positive values are deleted. Thus (t,D−k) forces D−k. Combining with the forced endpoints proves the claim. Taking the first m positive sites as H gives the same extremum for any prescribed hole count m≤t.

## A Fibonacci family with exactly three physical middles

If H⊆[2,t] has no two consecutive sites and is nonempty, the bank {0,1,D} works, even throughout the larger range t<D/2. For each critical pair (h,D−k), middle 1 uses 1+h and 1+D−k: the first survives by nonconsecutivity and the second is in the untouched upper interval because k≥2. Thus the output relation is a full rectangle and the bank is optimal by the two forced endpoints. For t≥2 there are F_(t+1)−1 nonempty such H, with F_1=F_2=1. This is the independent-set recursion on the t−1 available consecutive sites, the same recursion as legal nonadjacent Zeckendorf digits. The result permits arbitrarily many holes without increasing the physical budget.

## Archive mechanisms and scope

- [Minimum live-port basis](https://github.com/eliottcassidy2000/math/blob/753294bb30f9403920e07bcf200b3750b28df3c2/research/fermat-gilbreath-minimum-live-port-basis-at-language-cuts.md): the unnamed replacement can have one state while the named-port problem is a hitting set. Here the distance-D pairs and contiguous-hole witnesses each force a singleton.
- [Fixed-sum erasure banks](https://github.com/eliottcassidy2000/math/blob/ec1abfaf32a930ffd68a5f124a394c9969e5c19e/research/euclid-gilbreath-robust-fixed-sum-midpoint-banks.md): their constrained rectangle survives one or two old-height erasures with more reads. Here one erasure already fails; the two output relations may both be full while the size of their smallest witness intersection differs.
- [Hybrid Mondrian cuts](https://github.com/eliottcassidy2000/math/blob/1f7faf09c5fe825887d3daf3ca505e40e4900d0f/research/shannon-gilbreath-hybrid-cut-five-fresh-states-and-copying.md): pushing the radius-D pairs to opposite shores forces both name-bearing rectangles. Inserting one entirely fresh rectangle ignores those name obligations rather than satisfying them.
- These are independent finite menus, not an arithmetic model asserting that adjacent prime gaps vary independently.
