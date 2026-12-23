# Exactly two genuinely rescaled pencil directions

Let p≥7 be prime. In one projective wing normalize the two changed slope labels to 0 and 1 by an affine change of axial coordinate. Replace their vectors by k e_i and l(e_i+e_0), where k,l are nonzero and are not ±1. The other p−2 finite directions are unchanged; the axis vector is initially absent.

**The wing is full unless k and l both equal ±2, with independent signs. In that case precisely two adjacent axial values are missing in one transverse fibre.** For both positive, that fibre is q=1 and the missing values are 0,1. Negating a generator translates subset sums, giving the other three cases. Adding the axis vector u e_0 leaves one hole if u=±1 and none otherwise, in this normalized chart. In an unnormalized chart the sharp displacement is the spacing of the two changed slopes.

Proof. Let A=F_p minus {0,1}; its sum is −1. The restricted h-sums of A are:
```
h=0: {0};     h=−2: {−1};     h=−1: empty (too many slots);
h=1: F_p minus {0,1};         h=−3: F_p minus {−2,−1};
all other h: F_p.
```
For the last line use complements to reduce to 2≤h≤(p−3)/2. Fix h−2 distinct entries. For any remaining target s, choose x and s−x outside the fixed entries and {0,1}, with x≠s−x. At most 2h+1≤p−2 choices of x are forbidden.

At transverse coordinate q take the union of these four sets: h=q, q−k, q−l, q−k−l, translating the last two axial sets by l. An incomplete fibre requires q,q−k,q−l,q−k−l to belong to D={−3,−2,−1,0,1}. Thus k,l lift to [−4,4] for every relevant test. For p≥17 the entire table below is an integer calculation: q−k−l lies in [−11,9], so membership in D does not wrap. Possible missing axial values lie in [−6,5]; compare against translated exclusions in that range and translated singleton positions in [−5,4]. At p=7,11,13 use the same finite modular test.

The following complete check produces just the four signed cases, for p=7,11,13 and as a representative of all p≥17. Each pair below is (transverse coordinate, missing axial set).
```python
for p in (7,11,13,17):
    D = {x%p for x in (-3,-2,-1,0,1)}
    F = set(range(p))
    def R(h):
        return {0} if h==0 else {p-1} if h==p-2 else set() if h==p-1 else F-{0,1} if h==1 else F-{p-2,p-1} if h==p-3 else F
    ans = set()
    for q in D:
        for b in D:
            for c in D:
                k,l=(q-b)%p,(q-c)%p
                if k in {0,1,p-1} or l in {0,1,p-1}: continue
                hit=set().union(*({(x+v)%p for x in R((q-w)%p)} for w,v in ((0,0),(k,0),(l,l),(k+l,l))))
                if hit != F: ans.add((k,l,q,frozenset(F-hit)))
    assert ans=={(2,2,1,frozenset({0,1})),(p-2,p-2,p-3,frozenset({p-2,p-1})),(p-2,2,p-1,frozenset({0,1})),(2,p-2,p-1,frozenset({p-2,p-1}))}
```
For the axis-vector claim, the new missing set is the intersection of the original adjacent pair with its translate by u. Exactly one element survives when u is the positive or negative spacing, and none otherwise.

[Marked pencil normalizer](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/legendre_pencil_normalizer_20261011.md): normalize the two named factors first. [Gilbreath fourth-digit fibre](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-fixed-mod-eight-fiber-full-fourth-digit.md): fixed coarse values need not force the next fibre to fill. [Next-digit overlap pooling](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-pascal-overlap-pooling-next-digit.md): the final test is an overlap of defects, not an average of individual fibre sizes. This classifies a slice of the complete p=7 census and explains an actual one-hole type after adding the axis, but is not an assertion for arbitrary scalars or about absolute folding.
