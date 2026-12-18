# The 3–4–5 square-sum switch is a marked line-graph move

Start from the archived [prime/square decoder §2](https://github.com/eliottcassidy2000/math/blob/8085d6ee35dc634ae06d65e1ab9d6aff50cd254b/05-knowledge/results/decoder_prime_square_20260925.md), [square-sum inheritance session 147](https://github.com/eliottcassidy2000/math/blob/8085d6ee35dc634ae06d65e1ab9d6aff50cd254b/05-knowledge/results/session147_square_sum_20261103/inheritance/INHERITANCE.md), and [tree-port note](https://github.com/eliottcassidy2000/math/blob/8085d6ee35dc634ae06d65e1ab9d6aff50cd254b/05-knowledge/results/clocks_carriers_genus_20261102/TREE_PORTS.md). The new step is an exact node-to-edge path transport with one necessary turn deletion, plus an arithmetic packet selection using the same square-complement edges.

## The same matching chooses the old cut and the new attachments

For consecutive odd squares L<S, in the strict bracket (L,S) a nontrivial multiple fits iff 2x<S. In this left-hand range the square-sum partner y=S−x lies in the same bracket and satisfies y>x. Conversely a square-S edge between two bracket labels has its smaller endpoint in that left-hand range. Thus the bracket doubling-survival list is exactly the list of left endpoints of this *internal square-S matching*. The full lists of smaller labels are (2,3,4) at S=9 and (10,11,12) at S=25, with partners (7,6,5) and (15,14,13). L≥25 implies 2(L+1)>S and kills every later list. Filtering the left endpoints for primes gives exactly {2,3,11}.

So the historical deletion {13,14,15} is not an arbitrary cut: it is the reflected image of the entire surviving half of the 9–25 bracket. Keep the same reflection x↦25−x and step three places beyond that deleted band. The next pairs are 16↔9, 17↔8, 18↔7. The first lands precisely on the lower odd square because 16+9=25. Among consecutive root triples j,j+1,j+2, (j+2)²−(j+1)²=j² holds only for j=3. This uniquely places the consecutive-root Pythagorean seam at the boundary of the same bracket. In Q₁₈, the square-36 candidate at 18 is a loop, not a second attachment.

## Read vertices first, edges next

Let Q_n join distinct positive labels ≤n whose sum is a square, and let A_n=Q_n minus {13,14,15}. In A₁₅ the twelve labels lie on three paths, shown with their orders:

    (10,6,3,1,8)  [5]
    (12,4,5,11)   [4]
    (2,7,9)       [3]

In A₁₈ the three new edges attach to those components in counts (1,0,2). Hence the three vertex counts become (6,4,5), but the *edge* counts are (5,3,4): the 5 stays put, the two legs exchange. This is more than an equality of counts. Form the line graph of A₁₈, in which two edge-labels are adjacent when they share a vertex. Keep every such transition with one exception: at junction 7 forbid the turn from edge 7–9 directly to edge 7–18. The three edge-label paths are now

    (10–6,6–3,3–1,1–8,8–17)
    (9–16,7–9,2–7,7–18)
    (12–4,4–5,5–11)

Read each old path left-to-right into the corresponding new one above. This is an explicit graph isomorphism from A₁₅ to the edge register after one forbidden turn. The unmarked line graph has precisely one triangle (the three edges incident to 7), so no zero-deletion repair is possible. If the old turn 2–7↔7–9 must survive, this choice is the unique one-turn deletion that gives the path: deleting 2–7↔7–18 leaves a three-legged star, not a path. More generally, for a forest the cycle rank of the line graph is the sum over original nonisolated vertices of binom(deg(v)−1,2). The contributions come from the incident-edge cliques, joined along single edge-vertices. Here the one degree-three junction contributes exactly one unit. This identifies which local move the node-to-edge switch forgets; it does not make Q₁₈ Hamiltonian.

## Why precisely the (9,16) packet works in the degree-25 proof

In [Henriksson §§2–5](https://hexagonmath.org/pdf/2612.03876v1) let A be the exponent of the planted prime count N^A, B the location exponent N^B, and d=25 the local degree. The mark sets a model zero at A/B. The norm in the printed construction uses weight n^(−3/5), so the planted packet is small for A/B<3/5. To make the model zero lie strictly right of the critical line requires A/B>1/2. The below-cutoff separation asks B<d<2B. Now impose the graph's same square-S reflection B=25−A, not an arbitrary pair of exponents. The two ratio tests give

    25/3 < A < 75/8.

The only integer is A=9, and B=16 automatically passes the cutoff test. Thus the Pythagorean edge is the *unique square-25 complement edge* that survives both analytic inequalities at the paper's weight. Its two neighbors 8↔17 and 7↔18, exactly the remaining arrivals in the graph, miss the right-half-plane test. The next edge in the other direction, 10↔15, misses the norm-smallness test. The local Fourier kernel's independent 11 is (25−3)/2 because that is the endpoint vanishing order of the spherical density; the square-matching calculation explains instead why 11 appears among the surviving prime ports of the same square=25 construction.

**A family rather than one coincidence.** For d a square, a Pythagorean edge (u²,v²) belongs to this same admissible packet geometry iff 1/2<u²/v²<3/5. There are infinitely many primitive triples in this interval: take the Euclid parameters m=2n+1 and n even, so u=m²−n², v=2mn, and u/v→3/4; the ratio squared tends to 9/16 strictly between the bounds. For example n=12 gives (481,600,769). This gives an infinite family of square-complement packets and exact scale inequalities, not an assertion that their larger initial square-sum graphs repeat the same three-component path pattern. It does not settle Dirichlet or automorphic GRH.
