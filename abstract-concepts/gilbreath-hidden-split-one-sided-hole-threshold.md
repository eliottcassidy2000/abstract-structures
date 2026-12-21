# A sharp one-third threshold for hidden splits in uniform Gilbreath menus

Fix integers D≥1 and 0≤t<D/2. At each of three sites allow exactly the same menu A=[0,D]∩Z minus an arbitrary set H⊆[1,t]. Translation adds positivity if desired. Fold once, sending (a,b,c) to (|a−b|,|b−c|). Every one-letter value 0,…,D occurs: for d≤t use the endpoint D with D−d, and for d>t use 0 with d. The following thresholds concern whether the two-letter language fills the whole square.

**Theorem.** If t≤⌊D/3⌋, every H gives the full square, and every nonempty H is a hidden split (no single middle value witnesses the split). For every D/3<t<D/2 a counterexample is H=[1,D−2t]∪{t}. At the very first admissible failing t=⌊D/3⌋+1, the failing hole sets are exactly the supersets of this H.

More generally a failure occurs iff there are h,k∈H with h>k and l=D−h−k∈H such that, for each 1≤x<k, either x∈H or both x+h and x+l are in H.

## Proof

Let S_d be the set of middle letters admitting difference d. All pairs supported by the same endpoint are automatic. The only possibly missing pair is d=h and e=D−k with h,k∈H, up to transposition. If h≤k, middle D−k realizes e with 0, and realizes h with D−k+h, which lies in the intact upper interval. Thus h>k.

The candidate middles for the large difference D−k are precisely the low x and the high D−k+x for x∈[0,k]∩A. At x=0 the low middle cannot realize h, and the high middle works iff l=D−k−h∉H. At any 1≤x<k with x∈A, the low middle works iff x+h is retained and the high middle works iff x+l is retained (addition on the high shore and subtraction on the low shore both leave the interval). Finally x=k is absent. This gives the exact test. If D≥3t, h>k implies l≥t+1 and hence no failure.

Above one third the exhibited H makes h=t, k=D−2t, l=t fail by this test. At the first t, write D=3t−r with r∈{1,2,3}. Necessarily k≥D−t−h≥D−2t. If h=t, every x∈[1,k−1] is forced into H since x+h>t, so H contains the exhibited witness. If h<t, then h+k≤2t−3, and l≤t requires equality and r=3. Thus (h,k,l)=(t−1,t−2,t), forcing all x∈[1,k−1] into H since x+l>t. Again H contains the exhibited witness. The failed pair persists under extra holes because both differences remain in the one-letter alphabet.

Only 0 and D can realize difference D. Any hole h removes h from S's endpoint-0 possibilities and D−h from endpoint D's possibilities. So no single middle realizes every pair for any nonempty H. In particular at fixed D the first-third construction gives at least 2^⌊D/3⌋−1 distinct normalized hidden-split menus. The exact test was also checked by direct bit-mask intersections for all 24,522 one-sided menus with 3≤D≤25 and 1≤t<D/2.

## Transfers

- [Hadamard's symmetric-menu classification](https://github.com/eliottcassidy2000/math/blob/a06a1ef1d71f6e65adb282537e0871d59c3475c5/research/hadamard-gilbreath-antichain-seam-replay.js): the diameter pins the support to the endpoints. Deliberately deleting only low points preserves the entire marginal alphabet but removes both universal endpoints.
- [Mondrian pinwheel](https://github.com/eliottcassidy2000/math/blob/76f84be29abb46cdf6038f41b1686037aceb4bd2/research/hardy-gilbreath-language-rectangle-gram-cut-and-mondrian-pinwheel.md): each old middle covers a square S×S in the output board. A full board can be covered without any one old state covering it; these particular squares are allowed to overlap, unlike a partition.
- [Dyadic copy seam](https://github.com/eliottcassidy2000/math/blob/dc3e849d94cb8972e0067191180ccd946aef8d82/research/euclid-gilbreath-dyadic-copy-seam-width-with-fixed-wheel-marks.md): its diagonal incidence matrix has the opposite behavior. Overlap of marginal alphabets does not distinguish a full board from a copy constraint.
- [Gauss's actual wheel split](https://github.com/eliottcassidy2000/math/blob/b3897e3e2ec66227c311a4c2b8e771cf4a5cfa23/research/gauss-gilbreath-exact-multivertex-tensor-cut.md): the three-site theorem is an unrestricted Cartesian input model. The actual wheel cut needs a separate residual-language test; this theorem certifies neither a lower wheel cutoff nor prime adjacency.
