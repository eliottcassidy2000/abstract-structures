# A crosscap adds a signed-cut test to the offset audit

[Heraclitus's prime screen](https://github.com/eliottcassidy2000/abstract-structures/blob/e256f2e4f0f533a69ffdac2f51afe41d7268b17e/abstract-concepts/perimeter-offset-prime-screen-and-signed-cut-distance.md) gives the exact path distance for a half-cut and an unknown common offset on a bipartite graph. A nonbipartite underlying graph has one extra term: the minimum weight of a signed cut class. This result is for the specified phase family, not a claim that it exhausts the relative Petersen phase family (which also has color parameters).

Let G be connected and nonbipartite. The unknown edge assignment in R/Z is a common offset a plus a half-cut δu/2, u binary. An observed path of length l_i reads l_i a+δu_i/2, where δu_i is the XOR of the endpoint marks. Let H be the endpoint multigraph on the full vertex set. Put w_i=l_i mod 2 and define
```
λ = min cut size in H,
F = min_u weight(w+δ_H u),
Q = min_(p odd prime) #{i : p does not divide l_i}.
```
Then the exact symbol distance is min(λ,F,Q). Thus t unknown errors and s known erasures in a fixed bank require all three quantities to be at least 2t+s+1. Repetitions are physical coordinates and are counted with multiplicity. This uses unoriented signed parities, not an assumption that offsets or errors are random.

Proof: double every path reading, and let b=2a. If b has odd finite order greater than one, all lengths not divisible by any chosen prime factor p of that order detect it; a pure offset 1/p attains the corresponding term. If b has even order, all odd-length paths detect it, so at least wt(w)≥F do. Infinite order is detected by every path. If b=0, either a=0, giving the cut census, or a=1/2, giving precisely the class w+δ_Hu. This is a genuinely nonzero edge assignment for every u on nonbipartite G, since on any odd G-cycle its edge XOR is one. Its least support is attained and is exactly F. On bipartite G the same half-offset is absorbed into the shore cut and omits this extra term; all odd-length paths then themselves form the shore cut. If trusted absolute circuits additionally force ma=0 for a known gcd of their lengths, restrict Q to odd primes dividing m, and include F only if m is even.

## Two Platonic-related examples of the signed term

For direct-edge paths, w is all-one and F=|E|−maxcut(G). In Petersen the twelve pentagons each force a retained uncut edge and each edge belongs to four pentagons, so F≥3. The cut defined by all four duads containing label 1 gives 12 of the 15 edges, hence F=3. In the dodecahedral graph all twelve pentagonal face parities force F≥6 because any edge meets only two faces. A perfect matching in the dual icosahedron selects six primal edges, one incident to each pentagon. The matching exists by pairing a pole with a vertex in each adjacent ring and pairing the four leftover vertices along each ring. The selected-edge vector has the same parity as w on each face, and on the sphere the face boundaries generate the cycle space. Its difference from w is therefore a cut, giving F=6. The antipodal fold halves both the edge count and this least signed-frustration count, although arbitrary path banks need not preserve that ratio.

The third invariant detects something that neither good ordinary connectivity nor screening all odd primes can replace. It is a finite path-code statement, not an estimate for prime-pair cancellation.
