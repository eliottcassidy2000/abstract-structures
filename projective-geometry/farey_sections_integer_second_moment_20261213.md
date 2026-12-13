# A shared-mark budget from a single integer second moment

In the [modular Farey carrier](https://github.com/eliottcassidy2000/math/blob/a221af72d49832730fbbaeb38973b243c51f9012/research/chanpak_farey_darts_projective_gluing_20261213.md), take vertices [v] for nonzero v in F_q² modulo v↦−v, q odd. Define [v]~[w] when det(v,w)=±1. The projective anchors are the q+1 lines, each with k=(q−1)/2 marks. A **section** S chooses one per line. How many edges can its chosen vertices retain?

**Result.** The exact maxima at q=5,7,9 are **10, 16, 21**. The upper bounds hold without enumerating sections, and every q=7 maximizer has four chosen neighbors at its chosen mark and one and two chosen neighbors at its two unchosen marks, in some order. For every odd prime power the second-moment and spectral inequalities below hold.

Two marks in the same fiber have no common neighbor: their determinants with any neighbor differ by a proportionality factor not equal to ±1. Marks in distinct fibers have exactly two common neighbors: fix the two determinant signs, solve the two independent linear equations, and divide the four solutions by simultaneous sign. Each mark has one neighbor in every other fiber. Thus the adjacency matrix satisfies A²=qI+2(J−B), where B has an all-one block on each fiber. This is the standard kind of [antipodal-cover identity](https://www.sciencedirect.com/science/article/pii/009589569290019T), derived here directly from determinants.

Let d_i be the number of selected neighbors at the selected mark of fiber i. Across all marks, the sum of squares of these neighbor counts is exactly 3q(q+1), since the selected marks are pairwise in distinct fibers. Within any one fiber its k counts sum to q: each other selected mark has exactly one neighbor there. Hence, for q≥5, if q−d=(k−1)a+r with 0≤r<k−1, set

 Phi_q(d)=d^2+(k-1)a^2+r(2a+1).

The sum of the other k−1 squares is minimized by the most equal integer allocation, so

 sum_iPhi_q(d_i)le 3q(q+1),qquad sum_i d_i=2|E(S)|.

The discrete slopes of Phi are increasing. At q=5 the affine lower support is 4d+1 (equal at d=3 and 4); at q=7 it is 5d+1 (equal only at d=4); at q=9 it is 6d+1 (equal at d=4 and 5). These give the integer upper bounds 10,16,21, respectively. At q=7 an optimum makes the inequality an equality, proving the full (4;1,2) neighbor signature, not just 4-regularity.

Take anchors (x,1) followed by (1,0). At q=5 choose multiplier 1 throughout: the five affine marks form a cycle and the infinity mark joins all five. At q=7 use (2,3,2,1,1,1,1,1), the [archived optimum](https://github.com/eliottcassidy2000/abstract-structures/commit/2f871041e7c8da504b6378e4a07eb208f9b39c3c). At q=9 write F₉=F₃[i]/(i²+1), order affine anchors by x=a+bi with a=0,1,2 varying first, and choose multiplier i exactly on the three anchors with b=2, and 1 elsewhere including infinity. Each of the three horizontal affine rows supplies all three edges (differences ±1 in the first two rows, ±1 times i² in the last); the top two rows give no between-row edges. Between the last row and either other row, exactly one choice of its first coordinate per other vertex yields a determinant in ±1, giving six more edges. The infinity mark sees the six multiplier-1 affine marks. Total 9+6+6=21. A finite enumeration of 4^10 sections additionally found 120 optimal named sections, all with degree multiset nine 4s and one 6; that sharper equality pattern is a census, not used to prove the maximum.

For an all-field asymptotic bound write x=1_S=k⁻¹1+w. The vector w sums to zero in every fiber, so A²w=qw. Cauchy–Schwarz gives

 |E(S)|le rac{q+1}{2}left(rac{q}{k}+sqrt q(1-1/k)ight)=O(q^{3/2}).

Thus only O(q⁻¹ᐟ²) of the inter-anchor comparisons can survive in one large section even though small faces may lift individually. This is a determinant-compatibility bound, not an asymptotic Erdős #600 or Chan–Pak theorem.
