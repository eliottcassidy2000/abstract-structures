# Generalized erasure weights of the physical odd-prime triangle bank

Let V = F_p^a, p odd, N = |V|. Use phases f:V→F_p, f(0)=0, modulo linear phases. A physical row is a nonzero projective class of the form f(x)+f(y)−f(x+y). Write
```
D = (3N−3)/2        if p≥5,
D = (3N−7)/2        if p=3,
F(r) = rD − 3 binom(r,2).
```
If 1≤r≤N/5 and 2F(r)+[p=3](N−1)<N²/6, the fewest physical erasures that can hide an r-dimensional linear ambiguity is exactly **F(r)**. In particular it holds whenever 18r+6≤N. At equality the hidden space consists, modulo gauge, of all changes on a single r-point set S. The sets S that work are exactly:
- p≥5: no three distinct members satisfy x+y=z. Doubling pairs *are allowed*.
- p=3: the same rule on distinct triples, and no antipodal pair.

This is different from the [ordered hierarchy](https://github.com/eliottcassidy2000/math/blob/1b2cfc8b236b1a9a0e53fb8dde612d133f719448/research/split-witt-odd-prime-triangle-generalized-weights-and-second-shell.md), where one must also exclude doubling pairs for p≥5. At N=81 the four-dimensional ambiguity costs 454 physical erasures, rather than 916 ordered erasures. This is a result on the finite split-Witt register, not an absolute shtuka construction.

## The union of point registers

The [physical row identification](https://github.com/eliottcassidy2000/abstract-structures/blob/4b483010981b79a1367ab7935a6a0e182acb2fc1/abstract-concepts/witt-odd-prime-triangle-projective-bank-distance.md) gives D incident rows per nonzero point. Given distinct nonzero a,b, the only unordered triangles that can see both are represented by (a,b), (a,b−a), and (b,a−b). All three are nonzero; after merging projective rows they remain distinct unless p=3 and b=−a. In that case all three are the same projective line. In particular p≥5 doubling trades two ordered copies for a diagonal but still leaves three physical meetings.

Let R(S) be the union of the physical rows that touch S, and let t count rows touching three distinct members of S. Each row involves at most three points. Inclusion–exclusion is therefore an exact ledger:
```
|R(S)| = |S|D − 3 binom(|S|,2)
         + 2[p=3]·#{antipodal pairs in S} + t.
```
The correction t is nonzero precisely when three distinct members make x+y=z: such a three-point row survives physical merging and contains all three vertices. An r-set with no corrections exists: pick any surjective linear functional V→F_p. At p=3 take its fiber at 1. For p≥5 take the inverse image of the residues strictly between p/3 and 2p/3, a sum-free interval on the circle with at least p/5 residues. Every r-subset of that bank has exact cost F(r). Its coordinate changes inject into the quotient since any nonzero linear phase is supported on N(1−1/p)>r points.

## One majority correction for a whole hidden space

Suppose at most F(r) physical rows are erased and an r-dimensional space survives. Choose a basis of difference phases and regard their values as one vector-valued function f:V→F_p^r. A report fails for this vector iff some basis phase fails there. In the ordered bank the number of failed rows is at most 2F(r) at p≥5 (diagonals contribute only once), and at most 2F(r)+N−1 at p=3 (each of the (N−1)/2 antipodal lines contributes two extra copies). The failure fraction ε is therefore <1/6.

The [majority repair](https://github.com/eliottcassidy2000/absolute-shtuka/blob/664ef588335336f77906d8a9f65f56b287761ea8/sources/split-witt-odd-prime-triangle-distance-sharp.md) works unchanged with vector outputs. For fixed x, two independent samples of f(x+y)−f(y) agree with probability at least 1−2ε; its majority L(x) therefore has probability at least 1−2ε. The three-majority intersection applied to x,x',x+x' is nonempty since 6ε<1, proving that L is linear. If f(x)≠L(x), at least the same 1−2ε share of ordered rows with first input x fail. Thus the common support S of g=f−L has h≤εN/(1−2ε)<N/4.

Because the quotient basis is independent, the values g(x) must span F_p^r, so h≥r. It is **not** true that every physical row touching S necessarily fails if h>r: two nonzero vector values may cancel. Instead count rows touching exactly one point of S. The union ledger implies at least hD−6 binom(h,2) such rows, but that estimate alone is not sharp at h=r. For the sharp comparison, select r points B whose g-values are independent and count rows that (a) touch B and (b) avoid S∖B; all of them fail. This already gives at least F(r)−3r(h−r). Now count rows that touch just one point of S and that point is in S∖B. With u=h−r, these contribute at least u(D−3(h−1)), by the per-pair intersection bound. These families are disjoint. Total failures are at least
```
F(r) + u [D − 3r − 3(h−1)].
```
The bracket is strictly positive because r≤h<N/4 and D≥(3N−7)/2: integrality gives 4h≤N−1, so D−6h+3≥1. Therefore h=r. All g-values on S are then independent and every row touching S fails. The union ledger characterizes equality exactly as above.

## Archive links and checks

The ordered majority argument tells us to synchronize the whole discrepancy before counting; the physical-row atlas tells us which copied reports are one event; the [Fano probe atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/da6b66adf79a1f37bf40a00b73103b34a77f19b2/abstract-concepts/witt-homometric-triangle-fano-noise-frontier.md) gives the independent binary precedent for counting actual report classes. The additional structure here is an exact point/pair/triple incidence ledger, equivalently a weighted 3-uniform hypergraph with pair charges at ternary antipodes.

Direct row normalization on ten fields/spaces from F₃² through F₃⁵, F₅², F₅³, F₇², F₁₁², F₁₃ and F₉₇ checked 53,470 pair overlaps and 274 sharp interval-prefix unions. Iterate 0<x≤y<N, add x,y in base-p digits, form the sparse coefficients (1,1,−1) ignoring zero, and normalize by the first surviving coefficient to build the projective incidence lists.
