# Shortest noisy one-update automaton probes are Euler circuits

This extends the [width-five binary supplementary probe](https://github.com/eliottcassidy2000/abstract-structures/blob/3217b220ccd08adfdbf6c98a3d119e5fea28fcd8/abstract-concepts/elementary-rules-complete-singleton-orbit-quotient.md#smallest-additional-input-for-identifying-the-truth-table). Fix alphabet size q≥2, radius r≥1, neighborhood length k=2r+1, and known quiescent value f(0^k)=0. The existing bank reads the first update of each nonzero-symbol singleton, once per affected cell. Thus each neighborhood with exactly one nonzero symbol has one read. Add one finite seed of width W (from its first to last nonzero symbol, inclusive), padded with zeros. Read its first update, with at most s wrong cell reports across both banks.

The exact minimum additional width is

    q^k − k(q−1)                  if s=0,
    (2s+1)(q^k−1) − kq + 1        if s≥1.

In particular elementary binary quiescent rules need width 5 without errors, 16 for one wrong report, and 30 for two. For one wrong report, the width-16 word 1001011011011111 works. Exhaustive endpoint-trimmed binary enumeration finds two width-five noiseless words and 400 width-16 one-error words.

## Local necessity, then geometric necessity

For any nonzero neighborhood, compare two tables differing at that entry alone. Their response vectors differ at precisely the reads of that neighborhood; disjoint radius-s error balls require at least 2s+1 occurrences. Conversely that multiplicity everywhere permits independent majority decoding. This is a statement about one-update cell reads, not the information content of a full orbit.

The supplementary seed draws a closed walk at the zero vertex of the order-(k−1) de Bruijn digraph: each edge is its k-symbol window. There are W+k−1 windows in the padded footprint. Leading and trailing padding each have length k−1. The q−1 singleton tests are balanced cycles of k edges each, all touching the zero vertex.

For s≥1 put 2s+1 copies on every edge except the zero loop, and subtract one copy from every one-nonzero edge already read. The result remains balanced and strongly connected: every nonzero edge occurs, and appending zeros reaches the zero vertex from any vertex, with leading zeros giving the reverse route in the sense of reachability from the zero vertex. Its Euler circuit has exactly the required number of windows and uses no zero loop. Conversely summing the mandatory new reads yields exactly that same lower bound.

At s=0 the missing edges are precisely the windows containing at least two nonzero symbols. These edges form a balanced, strongly connected subgraph on nonzero vertices: from any such vertex append a fixed nonzero symbol repeatedly to reach the constant nonzero vertex, and use the prefix version in reverse to reach any target. But this subgraph misses the zero vertex. Any closed walk covering all its edges has leftover edge multiset balanced after subtracting one copy of these required edges. That leftover must contain a nontrivial return excursion at zero, of length at least k, since its first nonzero symbol must leave the (k−1)-window before returning. An existing singleton circuit of length k supplies exactly that bridge. Counting the windows gives the stated noiseless width.

## Cross-archive tests

- [May interleaved four-vertex tournament staircase](https://github.com/eliottcassidy2000/math/blob/1038f495ca33ed0db1723e4d891c3cbdbbc130fd/07-reflections/interleaved-staircase-binary-grid.md): two named input arcs can separate four isomorphism classes with the right cross-edge frame. Here the marked input frame instead removes an exact balanced circulation from the unknown-neighborhood burden.
- [July relation-lattice coset analysis](https://github.com/eliottcassidy2000/math/blob/b10a2468646e8bf0959a22ea915627fd13489696/07-reflections/the-density-weyl-bound-IS-a-relation-lattice-coset-sum-literally-covering-plus-thm538-klein-S285.md): the archived width-grouping approach explicitly loses force on spread data; our analogous failure is counting enough required windows while ignoring connectivity to the zero vertex.
- [November rough-divisor spaced-seam note](https://github.com/eliottcassidy2000/math/blob/a8371697bd9e90bea69aa866e6a353735ffd0e9c/05-knowledge/results/moore_fixed_order_spectra_20261124/ROUGH-DIVISORS-AND-CONSTANT-SEEDS.md): its improved bound deliberately does not claim a prescribed residue class. In the probe argument, preserving the prescribed zero endpoints costs an exact return excursion in the noiseless case, absent from a bare edge count.

This is a finite identification and noise-tolerance result, not a theorem about Rule 30's center or about consecutive-prime inputs to Gilbreath.
