# Exact comparison-fiber size for every missing forest

Let F be a forest of missing comparisons on ordered sites, and L(F) the largest number of total orders consistent with one revealed comparison transcript. The exact answer is
```
L(F) = max { M(H) : H is a spanning caterpillar subforest of F },
```
where M(H) counts matchings including the empty one. In particular, a subdivided m-arm star has L=2^(m+1) for every m≥2, while its own full matching count is 2^m(1+m/2).

Proof. For a fixed transcript, take the transitive closure of its known comparisons, forming a poset P. Its incomparability graph H is a subforest of F. This H cannot contain an induced subdivided claw. In such a claw the three outer leaves are pairwise comparable in P; call them a<b<c. The path in the claw from a to c avoids b and all its neighbors, so all vertices of that path are comparable with b. Incomparability edges cannot go from strictly below b to strictly above b, by transitivity of P. But the path would need to do exactly that. Every noncaterpillar tree contains an induced subdivided claw (take three nonleaf neighbors of a branching vertex of its nonleaf core). Thus H is a caterpillar forest. Reveal all comparisons of P, treating only H as missing; the completions remain exactly its linear extensions. The [exact caterpillar result](https://github.com/eliottcassidy2000/math/commit/97e0f2e35a207335ac6ccef0fcea4a78176b86d8) gives at most M(H). Conversely choose a transcript for a caterpillar subforest H attaining M(H), and forget the additional comparisons in F minus H. This can only enlarge the resulting fiber, proving equality with the maximum. It also gives a structural strictness proof for every noncaterpillar without enumerating the seven-site obstruction.

For the subdivided star, take k intact two-edge arms and l arms kept only as center leaves. Every maximizing subforest retains all other outer edges: an arm having neither edge can always gain a disjoint outer edge. Intact arms force k≤2, since three create a subdivided claw. Count matchings by whether the center is unmatched, matched along an intact arm, or matched to a center leaf. Including the other isolated outer edges gives
```
M(H)=2^m (1+k/2+l)/2^l.
```
This is maximized by k=2,l=0 for m≥2. In particular the gap at three arms is 16 versus 20; at 12 arms it is 8,192 versus 28,672. The fraction of the naive matching bound is exactly 4/(m+2).

Archive joins: [rooted deletion cuts](https://github.com/eliottcassidy2000/math/blob/c0a2facf0779b6f36664b35dff5cfd63cb8b550c/research/rooted-tournament-score-one-defect-and-regular-deletion-cuts.md) keep a named compatibility boundary under projection; [triangle pin tariff](https://github.com/eliottcassidy2000/math/commit/f85c31887a6686afd1e77175c13abe4c29bf2747) gives a different exact invariant for actually missing forest edges; [chain Smith gluing](https://github.com/eliottcassidy2000/math/commit/72bad287c4cbdaeae63282c7d4c44aefa31c0c1e) illustrates why a chain-level rule can be exact only after removing branching obstructions. This is an extremal fiber formula, not a complexity claim about finding the maximizing subforest.
