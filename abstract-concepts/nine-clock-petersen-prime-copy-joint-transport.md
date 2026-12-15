# The nine-clock seam and the marked prime-copy transport

Start with the [nine-clock seam count](https://github.com/eliottcassidy2000/math/blob/514285354e3a1799a0263b5833a766f01ebb2930/research/paley-nine-petersen-seam-and-vertex-degree-laws.md), [six intrinsic Petersen deletions](https://github.com/eliottcassidy2000/math/blob/0d8544b5afd1590091fe17849e9db764a984969a/research/paley-nine-duad-exchange-six-petersens-and-final-spheres.md), [ten proper divisors and their named K5 contacts](https://github.com/eliottcassidy2000/math/blob/514285354e3a1799a0263b5833a766f01ebb2930/05-knowledge/results/trijection_reset_20261020/arithmetic.md), and the [binary face-code atlas](petersen-face-reports-are-the-k5-cycle-code.md). The sample space throughout is a uniform marked minimal repair, i.e. a uniform spanning tree of KG(6,2).

## Two Petersen seams do not act independently

Let X_b be the number of tree edges crossing the star deletion of symbol b. The five star vertices are independent, so X_b is their total degree and each has degree at least one. Thus X_b=5 iff they are all leaves, equivalently that Petersen deletion stays connected. If two distinct symbols both had this property, the nine vertices incident with either symbol would all be leaves. The six remaining vertices induce only KG(4,2), a disjoint matching of three edges, so they cannot connect. Consequently the number of connected Petersen deletions is either 0 or 1 and its probability of being 1 is exactly 6·(2/3)^4(2/5)^5.

Condition on one connected deletion, of a. The inside tree is uniform Petersen; the five removed leaves attach independently among their six allowed neighbors. For another symbol b, let J count the three matching edges on the residual KG(4,2) avoiding b. In the Petersen graph the Laplacian inverse on the constant-orthogonal subspace is (4I+A)/10. The transfer-current matrix of these three edges is diagonal 3/5: different matching edges have no cross adjacency among their endpoints. Thus J~Bin(3,3/5). Four of the five attaching leaves each hit the b-star in the inside Petersen with probability 1/2; the fifth is vertex ab and cannot. Since the uniform Petersen tree has nine edges, the new seam X_b includes 9−J internal edges plus the mandatory edge incident to ab and those four independent attachment contributions. In particular:

    X_b | X_a=5  has law  7 + Bin(3,2/5) + Bin(4,1/2).

Also Σ_b X_b=56, since each tree edge has two disjoint duads and crosses four of the six cuts. Consequently exchangeability gives Cov(X_b,X_c | X_a=5)=−43/100 for distinct b,c other than a. The analogous unconditional covariance is −94/225. These are constraints on shared switches, not on independent samples of the same marginal law.

## The tagged p²qr copy is a forbidden matching, not a switch

Inside the connected Petersen label the five symbols 0,P,Q,R,∞ using the archived divisor chart. Put A_i=0i and B_i=∞i for i=P,Q,R. The A vertices carry the primes p,q,r; the B vertices carry their tagged copies p²,p²q,p²r. The other four slots are the three squarefree two-prime products and pqr on 0∞. The arithmetic correspondence ell→p·lcm(p,ell) is A_i↔B_i. These **share** i, so none is an allowed Petersen switch. The allowed A-to-B graph is the six-cycle K₃,₃ minus this matching. Its only perfect matchings are the two derangements. This identifies an actual obstruction: preserving the prime-copy count does not preserve the indicated matching as transport.

Let Y,Z count tree-edge incidences at the A and B triples respectively, first **inside** the Petersen tree. Each triple is independent, so each count is also the size of its own cut in that tree. The exact normalized joint polynomial is
```
(xy)^3 (1+2x+2y) [1+2x+2y+9xy+3xy(x+y)]² / 2000 .
```
A switch between the triples weights both counts. To see the formula, let C_i be the pair of the other two symbols among P,Q,R, and take the Laplacian cofactor deleting 0∞. The three i-types A,B,C are acted on by S₃, so the cofactor decomposes into one constant block and two equal standard blocks. The 3-by-3 matrix in the block with parameter k=2 or −1 is
```
[ x(1+2y)       −kxy           −x      ]
[ −kxy          y(1+2x)        −y      ]
[ −x            −y             1+x+y  ] .
```
Their determinants are xy(1+2x+2y) and xy[1+2x+2y+9xy+3xy(x+y)] respectively. To count the same incidences in the full nine-clock tree under this conditioning, multiply by (1+x)(1+y)(1+x+y)^3/108: the 0 and ∞ outside leaves contribute one separate half-coin each, and the other three each have probabilities (1/3,1/3,1/3) of hitting A, B, neither. Thus the inside covariance is −3/50 and the full-tree covariance is −59/150. The count equality F=U+S is still a tagged cardinality equality, not a statement about preserving divisor order.

If only the six actual A–B switches are weighted by u, the same cofactor gives
```
(1+4u)(1+u)^2(1+9u)^2/2000.
```
So their number has law Bern(4/5)+Bin(2,1/2)+Bin(2,9/10). A **complete** one-to-one transfer across those switches occurs with probability 49/125, not the probability for the three formally corresponding divisor pairs (which is zero). Indeed each derangement contracts to a graph whose cofactor is
```
[4 -1 -1  0  0 -1]
[-1 4 -1  0 -1 -1]
[-1 -1 4  0 -1  0]
[0  0  0  3 -1 -1]
[0 -1 -1 -1  3  0]
[-1 -1 0 -1  0  3]
```
with determinant 392, out of 2000 Petersen trees. The two events cannot co-occur since their union is a cycle. The formulas concern this named chart and this conditional sample; they do not make a claim about prime values, Collatz or the quotient of unmarked spheres.

## The compulsory cyclic mismatch has an exact ternary cost

Compare any complete allowed transfer with the arithmetic marking by putting the two triples in the same prime order. The only complete transfers are the two 3-cycles C and C². If one reports the **difference** between the transported and original values, then the natural zero-sum lattice A₂ has basis e₁−e₂,e₂−e₃ and I−C has columns (1,−1),(1,2). Its Smith pair is (1,3). Moreover I−C²=(I+C)(I−C), and I+C=−C² on A₂, unimodular. So the two allowed transfers have exactly the same index-three integral image. Reading both still has the same kernel modulo 3; reading the sum is useless on this already zero-sum lattice. One named label coordinate removes the residual ternary ambiguity. Over F₂ and F₅ this difference model is invertible on A₂.

This independent ternary obstruction comes from forcing transport away from the missing identity matching. It is not obtained by changing a weight in the face-code Gram matrix, though the earlier face-report lattice has its own index-three obstruction. In both models the choice to keep a named raw coordinate rather than an aggregate is what allows a repair.
