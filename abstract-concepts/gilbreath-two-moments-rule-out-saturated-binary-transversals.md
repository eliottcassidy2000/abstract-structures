# Two moments rule out a saturated binary transversal wheel

The [private-transversal bound](https://github.com/eliottcassidy2000/math/blob/a193b8f67dfdccb51d6cc3b7fa9f1b9caabe5f25/research/gilbreath-transversal-private-hole-product-bound.md) says one wheel witnessing d disjoint forbidden pairs needs at least 2^(d−1) newly covered addresses in each branch. At power-of-two width b=2^s with s≥1, the equality case d=s+1 is impossible for full blocks if the shared prefix has at least two distinct residues. It is also impossible for mixed full and alternating blocks if p>b and alternating blocks have zero filler modulo p; in the nonzero-filler case the statement here is for full blocks only.

Let the shared seam be x and take one branch from each pair. Every such transversal must omit a residue. A witness residue for a given transversal is hit by every one of the opposite branches, because taking both endpoints of any pair must fill the wheel. Different transversals have disjoint witness sets: they differ in at least one pair, and a shared witness would miss both members of that pair. Choose one witness for each transversal, forming a set H of 2b distinct residues. Each branch hits at least b of H and adds at most b residues in total. Thus it hits exactly its prescribed b witnesses and nothing else. For each pair, its two b-point footprints partition the same H.

A full branch is x+jE, j=1,...,b. Center H at x. Consequently for each forbidden pair with full marks E,F, the first two power sums of the common H are
```
sum H = (b(b+1)/2) (E+F)
sum H² = (b(b+1)(2b+1)/6) (E²+F²).
```
H misses the prefix, so p≥2b+2 for a prefix with at least two distinct residues. Both scalar factors are nonzero mod p, and the sums force the same unordered pair {E,F} at every pair of branches. For d≥2 this contradicts the disjoint-transversal witness labels. At zero filler alternating blocks have at most b/2 distinct new addresses and cannot appear in a saturated bank, giving the stated mixed extension.

Thus a full bank of width b=2^s can witness at most s disjoint forbidden pairs in a wheel with a nontrivial prefix. In the original width-eight census this gives the sharp local bound of three for full-only without listing residues. It does not replace the exact prime-by-prime proof that the global no-background capacity is ten, and says nothing about consecutive primes.
