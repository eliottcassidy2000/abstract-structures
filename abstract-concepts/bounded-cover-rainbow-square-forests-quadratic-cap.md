# A quadratic cap for ordered square-sum forests with bounded vertex cover

**Read-first inputs.** The [ordered forest compiler](https://github.com/eliottcassidy2000/abstract-structures/blob/921dc966de759d03bc915ee34d94401b588f2715/concepts/square-sum-endpoints/induced-square-forest-with-prescribed-ranks.md) reserves one interval per rank and then removes accidental contacts by divisor counting. The [seeded grafting card](https://github.com/eliottcassidy2000/abstract-structures/blob/c29be59bf9b29b720e957b29d6b67fbf41ccc690/abstract-concepts/square-sum-core-forest-grafting-and-rank-windows.md) reuses the same windows around a protected core. The [rainbow margin card](https://github.com/eliottcassidy2000/abstract-structures/blob/b09dd944760942814a009288aa1dd3e7e5645889/concepts/square-sum-endpoints/rainbow-square-forest-compiler.md) additionally separates edge squares and protects nonedges from nearby squares. Their unrestricted cap leaves a quadratic–quartic gap. For bounded vertex cover, a finite family of congruence marks replaces the growing divisor budget.

**Theorem.** Fix integers k,B≥0. Every n-vertex forest with a vertex cover of size at most k has an induced positive-integer square-sum labeling in any prescribed vertex order with cap O_{k,B}(n²). The actual edge sums are all distinct squares, and every nonedge sum has distance greater than B from every square. The quadratic exponent is optimal over this class for k≥1 because it contains stars. More generally any labeling with e distinct edge squares has cap at least e²/2. This is a result for bounded-cover forests, not for all forests with unbounded cover.

## 1. Compress the types without forgetting vertex order

Start with a vertex cover C of size at most k. Its outside set is independent. In the forest of edges between C and outside vertices with at least two neighbors, the number of those outside vertices is at most |C|−1 if nonempty: with t outside vertices, at least 2t edges fit in at most |C|+t−1 edges. Add all of them to the core. Every remaining vertex is a leaf with one core parent or an isolate. Use a unique type for each core vertex, one leaf type per parent, and one isolate type. There are O(k+1) types. A required type pair is an actual core edge or a core parent with its leaf type; the type graph of required pairs is a forest. In every other unordered type pair, allowing equal types, all pairs of distinct actual vertices must be nonedges.

## 2. Compile nonedges using a finite list of primes

For each forbidden type pair (i,j) and each integer d with |d|≤B use a different odd prime p, chosen so that for some a modulo p, 2a²+d is a nonresidue. For d=0 use primes with 2 a nonresidue (for instance 3 modulo 8); for d≠0 choose large primes not dividing d. In the latter case the identity sum_a χ(2a²+d)=−χ(2) gives a nonresidue once p≥5, since at most two summands are zero. The identity comes from counting (x,y) with y²=x²+d/2 by factoring (y−x)(y+x)=d/2, then multiplying the character sum by χ(2).

Give types i,j residue a² at this prime, all other types residue zero. If i=j this assigns its residue once. Every required edge sum is zero or a², since no required pair can contain two of the selected types here. Meanwhile the forbidden sum shifted by d is a nonresidue. Thus each prime checks exactly its assigned hostile pair and offset, with no candidate rejection growing with n.

Use one more prime larger than the number of required edge types, and give each required pair a different square-root residue (choose distinct roots also up to sign). Set the label residues on the type forest recursively so each required pair sums to its designated square at that prime. There is no consistency cycle. At the previous primes choose any square root of each required sum. Chinese remaindering now gives one fixed modulus M depending only on k,B, a label residue for every type, and a root residue for every required pair. Any labels and roots meeting these registers automatically have the requested nonedge margin; actual roots for different types will also be distinct.

## 3. Realize the marks in arbitrary rank windows

Set L=100M²n and A=nL. Reserve the n disjoint windows [A+rL,A+(r+1)L), r=0,…,n−1, in the requested order; all lie in [A,2A). Root each nontrivial tree and take a core vertex as root. Assign root and isolated labels in the required residue class, then assign children after their parent (this construction order is unrelated to the prescribed numerical rank).

For a vertex with parent label c, the square-root interval corresponding to its unused label window [a,a+L) has length
```
sqrt(c+a+L) − sqrt(c+a) ≥ L/(4 sqrt(A)) = (5/2)M.
```
Both sums are at most 4A. Thus this interval contains a positive integer t in the required root residue class, and t²−c lies in that label window and automatically has the correct vertex residue. Every edge is a square and every pair in a forbidden type pair is safely nonsquare by its CRT witness. Inside a repeated edge type the parent is a single vertex and the leaves have distinct labels, so their square roots are distinct. Across types the extra prime separates roots. The cap is 2A=200M²n².

With cap H, there are only floor(sqrt(2H)) possible positive square sums. A star has n−1 distinct sums even without explicitly asking for a rainbow condition, so H≥(n−1)²/2. The unrestricted general forest exponent remains open in this comparison.
