# Sharp two-level selector premium for finite group quotients

Let pi:G→Q be a surjection of finite groups with |Q|≥2 and kernel size b≥2.
No commutativity or splitting is required. On an oriented finite graph
give each edge uv a target label g_uv in G and weight w_uv. A vertex
potential P predicts P(v)P(u)^(-1). At the coarse level compare projected
labels in Q; at the fine level compare in G. Give the coarse level
relative price t>0 and the fine one price 1, constant across edges.
Write A and B for their separate optimal failure weights, and C for
the best weighted two-level cost of a common potential. Then

    C ≤ B + min(tB, t(t+1)A/(t+1/b)),
    C/(t A+B) ≤ (t+1)^2/(t^2+t+t/b+1)   (if B>0).

The second bound is attained for every t>0 and every such group quotient
on b+1 internally disjoint paths. In particular the equal-price constant
is 4b/(3b+1), and t=1 is the worst price ratio. This extends [Neményi's
binary arbitrary-host bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9e263102bb8369914921bd658ad4f36bc2f7fe18/research/nemenyi-project11-sharp-two-digit-gluing-premium.md)
and [Riemann's residue-field bundle bound](https://github.com/eliottcassidy2000/absolute-shtuka/blob/8514fa4b8d1da2d345c16337f5260bc82f345df5/research/riemann-project11-sharp-two-level-residue-field-gap.md).
The analogous abelian nonadjacent-level and unequal-price results are recorded in [Hardy’s quotient note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/9caa36c1b8ef7e4aa3a8ff6395d5d9c88d59bb0c/research/hardy-project11-two-level-all-host-finite-quotient-premium.md) and [Hadamard’s price note](https://github.com/eliottcassidy2000/absolute-shtuka/blob/59f44c87c1144ed20acbb139ad08564730945fcb/research/hadamard-project11-two-level-premium-unequal-level-prices.md). The additional point here is that the section repair and equality work for arbitrary, possibly nonabelian quotient maps. This is a finite selector model, not a local-to-global descent theorem.

## Uniform section repair

Let P minimize the fine weight and let O be its coarse failure weight.
Choose a coarse optimum U and set h_v=pi(P(v))^(-1)U(v). Independently
for each distinct value h in Q choose one uniform lift L_h; all vertices
with that same h use that same lift. Put P'(v)=P(v)L_(h_v).
It projects to U. If h_u=h_v the fine prediction is unchanged.
Otherwise, conditional on either one of the two lifts, the other
makes the fine prediction uniform in its fibre. Thus an originally
coarse-wrong edge corrected at the coarse level is also corrected
at the fine level with probability 1/b, even in a nonabelian group.

Let x be coarse-wrong weight that changes to coarse-correct, y the
coarse-wrong weight that remains coarse-wrong, and z_0,z_1 the weight
that changes from coarse-correct to coarse-wrong and formerly was
fine-correct, fine-wrong respectively. Then O=x+y and A=y+z_0+z_1.
An edge wrong at both coarse readings still pays both. An edge correct
at both coarse readings has h_u=h_v. The expected cost of the repair is

    B+tO - (t+1/b)x + (t+1)z_0 + t z_1
      ≤ B+(t+1)A-O/b.

Compare with B+tO, the cost of using P unchanged, and intersect the two
affine bounds in O∈[0,B]. Dividing by tA+B gives the claimed ratio at
A/B=(t+1/b)/(t+1); monotonicity on the two sides is immediate since b≥2.
Finally t/(t+1)^2 is largest at t=1, proving the worst-price claim.
If B=0 then A=C=0.

## Equality and checks

Use b paths of minimum weight 1 apiece, with totals all b distinct
elements in one coarse fibre. Use one other path in a different fibre
of minimum weight Y=(bt+1)/(t+1). Orient every path in the same
source-to-target direction and compose labels in path order (later
edge factors on the left). For a prescribed terminal difference, a
path's residual can be concentrated on a cheapest edge; at each
level a mismatched total requires at least one wrong edge. Choosing
the large coarse fibre gives common cost (t+1)Y+b-1, and choosing the
outlier gives (t+1)b, which are equal. Here A=Y and B=b; no other
terminal difference improves either cost. Paths of length at least
two give simple graphs. The equality arithmetic was checked by direct
enumeration for 60 cyclic quotient/relative-price combinations.
For an intrinsically nonabelian example take S_3→C_2 via sign: with
the three even path totals of weight 2 and an odd total of weight 4,
A=4, B=6, C=12 at t=1.

## Archive bridges

* [Signed CRT / Baer obstruction](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/research/petersen45-signed-crt-baer-height-and-oriented-read.md): lifting a sign locally is
  weaker than lifting Frobenius. Here the random section need not
  preserve multiplication; the theorem prices precisely predictions.
* [Partition-refinement Strassen test](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/01-canon/theorems/THM-3127-partition-refinement-strassen-upset-dual-and-filter-response.md): labels must stay
  coupled within each correction class, while crossing classes need
  a fibre-wise averaged test. Independent lifts at every vertex would
  destroy even edges within one class.
* [Tiling strong-connectivity cuts](https://github.com/eliottcassidy2000/math/blob/2dc90de911f1b7c4e4d4d68a0e1d702cda1f69ec/01-canon/theorems/THM-330-sc-cut-theorem-tiling-model.md): the cut description
  extends to a partition into coarse correction classes. Only edges
  crossing classes can change; one uniform repair per class handles
  all such edges in the expectation, not separate edge corrections.
