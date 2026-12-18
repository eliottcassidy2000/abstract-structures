# Three gates: exact bounded-menu tradeoff for fresh reset probes

Use the [distinct-reset distance theorem](https://github.com/eliottcassidy2000/math/blob/1c36e30fe54cf0153cbf158a3eaf83cc3a6638d1/research/gilbreath-distinct-reset-probes-sharp-fixed-budget.md). Fix three old gates, positive fresh starts in [1,B], and required whole-report distance D=2t+e+1. For k≥0 let W(k) be the maximum size of a subset of [1,k] having no two distinct unordered pairs of **distinct** elements with equal sum. Translate and halve each parity class to apply W to it.

* For D≤3, the optimal size is 2D and it exists precisely for B≥2D.
* For D≥4, no bank exists if B<D+4.
* For D≥4 and B≥D+4, the optimal size is **D+3** exactly when W(ceil(B/2))+W(floor(B/2))≥D+3; otherwise it is **D+4**.

Indeed the dense-menu distance from the linked theorem is B−min(ceil(B/2),4); any subbank has distance no larger than the full bank. When D≤3, the unrestricted optimum 2D is attained by balanced consecutive starts. When D≥4, the unrestricted optimum is D+3, which is at least seven. A bank of that size has distance by the one-gate collision formula iff no four starts can coalesce; the exact two-fold criterion says this is precisely the within-parity equal-sum prohibition. Every odd placement can be combined with every even placement; deleting from either preserves the prohibition. For size D+4 any bank suffices, because a two-fold fiber has at most four preimages.

For D=4 (for example, one lie and one erasure), seven probes first fit at B=9: take odd starts (1,3,5,9) and three even starts. For D=5 (two lies), eight probes first fit at B=10: take (1,3,5,9) and (2,4,6,10). At B=9 the minimum is nine, because W(4)=3 and W(5)=4. At B=10 there are exactly four optimal eight-probe banks: each parity independently chooses one of its two four-element allowable sets. To see the counts, for a sorted quadruple a<b<c<d the only disjoint equal sum can be a+d=b+c. In [1,5] the two acceptable quadruples are {1,2,3,5} and {1,3,4,5}.

The model is three unrestricted old heights and fixed, distinct reset starts. It prices how much input headroom actually saves one read, not a guarantee for sequential or consecutive-prime probes.
