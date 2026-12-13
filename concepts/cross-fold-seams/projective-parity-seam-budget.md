# The projective cost of repairing a ternary chart by parity

The [long circular-window decoder](https://github.com/eliottcassidy2000/math/commit/a294533c2c70fa33b442c53128a638e45a235863) repairs a two-dimensional ternary kernel using one parity window that meets each projective direction oddly. Here is an exact general law and the next small-rank tradeoff. Read this with [mixed wheel decoding](mixed-wheel-circular-window-decoding.md). The parity masks in this note are arbitrary subsets; a circular interval is a special case, not assumed available.

## A single parity window: all projective directions are necessary

Given a mod-3 linear observation matrix, let its kernel be F_3^d in chosen coordinates. Each site is a linear functional on that kernel. Every nonzero kernel vector is a legitimate collision difference: replace the residues by their unique representatives in {-1,0,1}, then take positive and negative supports as two tapes.

For each projective direction j of the nonzero site functionals, let w_j be the parity of its multiplicity in the mask. Reading the mask mod 2 separates all pairs if and only if A w=1 over F_2, where A_{v,j} is 1 if functional j is nonzero on projective input v. In fact AA^T=I over F_2. Each row has 3^(d-1) ones. For distinct projective inputs, the two nonzero requirements have exactly 2*3^(d-2) projective solutions because the two evaluations are independent. (For d=1 the matrix is [1].) Consequently the unique solution is w=1: **every projective direction must occur an odd number of times**. Minimum read size is (3^d−1)/2 if representatives can freely be chosen, and any missing direction makes a single parity mask impossible. Thus the four directions in rank two are forced; rank three requires thirteen. This proof avoids enumerating possible routes.

## Rank three: two parity reads need five named sites, not thirteen

Measure size by the union of the two masks, so double-use counts once. Label each used site by its nonzero membership vector in F_2^2; for an input v sum the labels of sites whose functionals are nonzero at v. This must never be zero for v≠0. The tuple of functionals must span rank three, otherwise some nonzero v has empty support.

For three sites every subset of sites is an available support. No three vectors of F_2^2 are linearly independent. For four sites, the vector of mod-3 evaluations lies in a hyperplane of F_3^4. If the defining equation has one term, drop the constant-zero site; if it has two, the two sites are always on together and can be merged by taking the XOR of their labels. Both cases reduce to at most three independent sites. If it has three terms, the two-site supports within those three all occur, so their labels must be distinct. Their full three-site support occurs as well (choose all three signed terms equal); its labels sum to zero. If all four coefficients are nonzero, each two-site support occurs and would require four distinct nonzero labels, impossible.

Five sites suffice. For input (x,y,z), use these masks:
- first: x;
- second: y, z, y+z, x−y+z.

When x≠0 the first read answers immediately. When x=0, the second mask restricts to the four projective directions in the yz-plane and detects every nonzero input by the rank-two result. This is a geometric five-site separator, not a claim that the masks can always be realized as two intervals on a prescribed site order. A matching circular layout or decision criterion is a separate question.

More generally, split the residual space at any nonzero functional: read it alone, then recurse with a parity mask bank for its hyperplane. If all projective directions are present and arbitrary masks are allowed, r parity masks, 1≤r≤d, suffice using at most (r−1)+(3^(d−r+1)−1)/2 distinct sites, by doing r−1 one-site tests and the single remaining projective test. The endpoints r=1 and r=d are sharp; rank three r=2 is sharp by the argument above. The scope is a finite reconstruction model, not a prime-occurrence conjecture.

## Sharp for one fewer parity read than ternary rank

For every d≥3, d−1 parity masks require exactly d+2 distinct sites (with a free choice of ternary functionals and arbitrary masks). The five-site rank-three construction plus d−3 singleton tests gives sufficiency; the relevant geometric configuration must be present in a fixed instance.

For necessity, fewer than d sites cannot span. Exactly d sites give an invertible ternary evaluation map, hence every binary support, so d−1 parity rows cannot detect all supports. With d+1 sites a rank-d evaluation map fills one ternary hyperplane. Let S be the support of its defining relation. A support E is possible exactly when |E∩S|≠1: zero intersections are immediate, and for any k≥2 nonzero coefficients one can choose k signs summing to zero modulo 3 (use pairs, and one triple if k is odd). Thus every nonzero difference-mask in the binary parity kernel must meet S in exactly one site. But that binary kernel has dimension at least two. The restrictions of two independent nonzero vectors to S are unit vectors; the sum has zero or two sites in S, a contradiction.
