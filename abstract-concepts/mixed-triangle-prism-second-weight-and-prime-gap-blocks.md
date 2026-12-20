# Mixed-triangle prism second weight, and a prime-gap block test

[Hadamard's local prism spectrum](https://github.com/eliottcassidy2000/math/blob/e3114cba6b6601c896263f0fbe9d2b65db65410e/research/hadamard-bsd-prism-local-weight-spectrum.md) counts switching discrepancies after the old bank is already decoded. Write a discrepancy as (S,T), two subsets of the base graph V, modulo simultaneous complementation. Its weight is c(S)+c(T)+|S△T|, where c is the cut size in the base. This is the local insertion code, not the full recursively concatenated code.

## The exact second positive weight

Let G be simple bipartite, (d−1)-regular and (d−1)-edge-connected, d≥3, on L≥2d vertices. The only minimum words are singleton prism cuts, of weight d. The second positive weight is exactly **2d−2**. There are exactly **2|E(G)| plus the number of unoriented minimum cuts of G** words at that weight.

- If both layers are proper nonempty subsets, their horizontal cost is at least 2d−2. Equality needs S=T and a minimum cut in G, with complements identified.
- If both are trivial the only nonzero possibility has weight L≥2d.
- Otherwise complement so the trivial layer is empty and write t for the other size. At t=1 the weight is d. At 2≤t≤d−1, its boundary is at least t((d−1)−(t−1))=t(d−t), so the total is at least t(d−t+1)≥2d−2. Equality requires t=2 or t=d−1 and a complete induced subgraph. Bipartiteness rules out the endpoint t=d−1 when d−1≥3. If t≥d, the edge-connectivity bound alone gives at least 2d−1. So the only weight-2d−2 words in this case are adjacent pairs, with two choices of layer.

This closes the intermediate-weight gap for every such prism without assuming its base has only singleton minimum cuts. The formula is graph-specific through the base minimum cuts.

## The next defect on the cubic cyclic prism

For d=3 and base C_L, where L=2n≥6, the number of exact weight-five words is **2L(L−1) = 8n²−4n**.

- Horizontal cost is even. At cost two, one layer is trivial, so after complementing to make it empty the other must be a cyclic arc of size three. There are 2L choices.
- At cost four the vertical mismatch is one. A trivial layer would force a singleton in the other, contradicting the horizontal cost. Thus both are nonempty proper arcs and one is obtained by extending an endpoint of the other. The smaller arc has L−2 possible lengths and L positions. It has two extensions and two choices of layer. Divide by two for simultaneous complement to count 2L(L−2).
- At zero horizontal cost the vertical cost is either zero or L, not five.

Direct enumeration of every cut modulo complement at L=4,6,8,10,12 gave 24,60,112,180,264, in agreement (the same formula also holds at L=4).

## A prime-gap mismatch certificate on the actual integer tape

Partition consecutive prime gaps into B disjoint blocks of length r. Compare against repeated copies of a fixed *integer* gap word of total S, and let ell be any prime not dividing S, below the starting prime. Each run of ell−1 fully matching blocks gives ell prime endpoints in arithmetic progression of step S. They cover every residue mod ell, impossible above ell. Hence at least floor(B/(ell−1)) blocks, and at least that many individual gaps, must mismatch. For a word whose total is not a multiple of 3, at least floor(B/2) blocks fail above 3. This does not require any assumption about the contents of the failed blocks. It does not give a uniform bound as the total becomes divisible by many small primes, or turn repeating half-gap bits into repeating integer gaps. It is a scoped obstruction, not Gilbreath.

## Archive links

- [Collatz cycle gates](https://github.com/eliottcassidy2000/math/blob/a7066bdefaebf8a59e923658c583d97caaaa45f2/05-knowledge/results/collatz_procgen_20260922_synthesis.md) distinguish a count of marks from which word is actually allowed. Here the transformed obstruction is run length of a *literal* gap word, not of its parity shadow.
- [Clebsch and the permutohedron](https://github.com/eliottcassidy2000/math/blob/a7066bdefaebf8a59e923658c583d97caaaa45f2/07-reflections/the-cut-side-is-classical-clebsch-and-the-permutohedron.md) distinguish bipartitions from a finer ordering. Here the extra weight-four family of the cubic prism survives specifically because the *two ordered arcs align*, not through a new singleton direction.
- [Pell and dyadic conductor](https://github.com/eliottcassidy2000/math/blob/a7066bdefaebf8a59e923658c583d97caaaa45f2/05-knowledge/results/sqrt2_splitting_recursion_integral_cyclotomic_defect_20261209.md) separate an orthogonal split from its integral residual. In this prism cut count the two horizontal weights are the split data, and the vertical Hamming term is mandatory for the exact coefficient.
