# Equal-size edit sets need a third omission: exact fixed-quota selector bounds

This finite result combines [Euler's sampling transfer](https://github.com/eliottcassidy2000/math/blob/f0c0ccfa9e881e715e8fdede4320e778e763da9d/research/euler-selector-finite-poisson-and-edit-transfer.md) with [the two-clique-plus-matching repair](https://github.com/eliottcassidy2000/math/blob/2d0df09f591ff3c3c5af23d2920ebb05c379a72a/research/heraclitus-selector-upper-stability-with-matching-defect.md). The [atlas’s adjacent-swap card](https://github.com/eliottcassidy2000/abstract-structures/blob/7c971bcbcf7e4c8684a1e7c3eff446cc08ded1a5/abstract-concepts/collatz-adjacent-swaps-overlapping-rule90-mersenne-selector.md) already distinguishes a low-order cancellation from simultaneous realization. Here the canceled statistic is the exact two-read layer, not a parity image. No assumption of independent omissions is needed.

Let G,H be **compatibility** graphs with the same number of edges on the same K marked sites among N physical reads. A uniform r-subset survives if its core intersection is a clique. Write S_G for survival probability. For an edge uv of G let c_G(uv)=|N_G(u)∩N_G(v)|. Define

    B_G = Σ_{uv∈E(G)−E(H)} Σ_{t≥1} C(c_G(uv),t) C(N−K,r−2−t).
    B_H = same with G,H interchanged.

Binomial coefficients outside their natural range vanish. Then

    −B_H ≤ C(N,r)(S_G−S_H) ≤ B_G.

The layers with 0, 1 or 2 omitted core reads agree in **aggregate**; at size 2 this uses equal edge counts, not pointwise equality. Above those layers a G-only successful sample must contain a G-only edge uv, and all its other core sites belong to the common neighborhood of uv. Count possibilities for each t and union bound; reverse roles for the other side. The witness triples can be deduplicated for a second improvement. At r=3 the exact signed answer is (T_G−T_H)/C(N,3), with T denoting the triangle count.

For two k-regular cores on K=2k reads at edit distance D, each direction uses D/2 edges. For 2≤r≤N and q₂=r(r−1)/(N(N−1)), one uniform bound is

    |S_G−S_H| ≤ (D/2) q₂ · Pr(1≤Z≤k−1),
    Z ∼ Hypergeom(N−2,K−2,r−2).

This holds because, for each oriented edit and each t≥1, the extra core t-set is drawn from at most k−1 common neighbors. In particular the right-hand side can replace the probability by min(1,(K−2)(r−2)/(N−2)) for N>2; a different useful replacement is min(1,(k−1)(r−2)/(N−2)), using the expected number of sampled common neighbors instead of all core neighbors. No divide-by-zero is needed for N=2: the difference is then zero. For Heraclitus's balanced split D/2=2d+h. On the repaired side, a changed cross-matching edge has zero common neighbors, so it contributes **nothing** to B_H above the canceled two-read layer; a changed internal edge has exactly k−2 common neighbors. This gives directional errors rather than a symmetric worst case.

## What this would require for a real seed

Fix the reported coarse data, a reference tape and a finite candidate class. For each tape giving a different seed output, collect the physical read positions where it disagrees with the reference. An omission mask fails iff it contains one of these disagreement sets. Inclusion-minimize their family. The size-two members give the pair model (provided singleton members are absent or handled separately). If L_s additional minimal sets have size s≥3, the difference between pair-model survival and full survival lies in [0, Σ_{s≥3} L_s C(N−s,r−s)/C(N,r)]. The pair graph alone cannot recover these sets: add one forbidden triple containing no forbidden pair, and every pair readout is unchanged. For an exact finite readout, extract the minimal disagreement sets from the branch diagrams, not just the counts of edges changed between templates. This is an obstacle and an extraction criterion, not prime adjacency or infinite Gilbreath renewal.

## Three independent archive parallels

- [Aliquot order replay](https://github.com/eliottcassidy2000/math/blob/a916c02400610a02810785ddf61e97575c8bfc9b/05-knowledge/results/aliquot_binary_20_41_42_shape_20261209/replay.js): it checks both proper-divisor orders after the ambient order test. Similarly the pair layer should be tested separately from the higher minimal disagreement supports.
- [Integral Kuratowski–Petersen crossings](https://github.com/eliottcassidy2000/math/blob/8152e811f426b4f681c63c773b1ccbd147817429/research/weil-harborth-kuratowski-petersen-integral-crossings.md): the two one-crossing drawings share coordinates but the named crossing pairs differ. Likewise an equal edit count can conceal different common-neighbor witnesses; keep the marked edges.
- [Twisted Zeckendorf reports](https://github.com/eliottcassidy2000/math/blob/5b5a8006e5cf05ee40f2178788e034110c87865a/05-knowledge/results/fermat_zeckendorf_twisted_wrap_two_report_reconstruction_20261212.md): lower weights agree until the first differing wrap length; here the first possible disagreement of the registered sample counts moves to three core omissions.

An exhaustive finite check enumerated all 70 labeled cubic graphs on 6 core sites (out of N=8), all ordered pairs, and all nine quotas; the 44,100 bounds held. Reproduce by enumerating all subsets of the 15 candidate core edges, keeping exactly degree 3 at each vertex, and counting the cliques hit by each of the 256 physical omission masks.
