# Named endpoint deletion support and robust core extension

[Transfer S626](https://github.com/eliottcassidy2000/each-problem/commit/77e7f905d9cb52e72d45765ab649f2249c124d9a) uses the published five 21-site 57-edge unit-distance graphs of Alexeev–Mixon–Parshall, rather than the single Moser beam representative.

- All five are Hamilton-connected (every named endpoint pair). Undirected spanning path counts 68,540,364;53,404,552;46,668,198;52,121,004;44,765,542.
- All 105 single-deletion cards have complete endpoint support except exactly 12 endpoint pairs, each forced by the unique old degree-three site becoming degree two.
- Any new vertex with two core neighbors makes a Hamilton cycle; with four or more, the extension is 1-Hamiltonian because after any old deletion ≥3 of its neighbors survive and at most one pair is forbidden.
- Consequently the 61-edge hypothetical n22 degree-four/57-edge-core lane cannot have a unit-spine flop. The degree-five/56-edge-core lane and 61-edge realizability remain open here.

The proof register is the literal start/end pair, not the scalar Hamilton count or an arbitrary base order. The [primary ancillary graph list](https://arxiv.org/src/2412.11914v2/anc/graph6.txt) fixes all five boards. The exact finite subset recurrence yields every deletion card simultaneously.
