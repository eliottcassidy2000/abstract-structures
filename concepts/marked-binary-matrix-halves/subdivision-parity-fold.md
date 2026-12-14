# Subdivision parity fold

[Proof and replay](https://github.com/eliottcassidy2000/math/commit/e885a248c2832b3cb18875a69f07e652a0ed6ef4). Use this after the [mod-2 even-cut dictionary](mod2-even-cut-noisy-budget.md), not for the [integer balanced-cut bank](noisy-individual-spectral-repair.md).

Suppress independent degree-two read sites, marking the resulting core edges. A split marked edge gives a free shore-parity bit (its midpoint can go on either side at the same cost). If no marked edge splits, the natural shore parity is its core vertex count plus its internal marked-edge count; forcing the other parity costs two. Cuts with no split in the core already cost at least four if nonempty and even.

So at distance four, a core cut of size two or three is admissible exactly when it splits no marked edge and the naturally expanded shore is odd. For even n≥8 in the 2 and 4 residue classes modulo six, this builds optimum banks with only two links across the core, matching the [general optimum](https://github.com/eliottcassidy2000/math/commit/ac6186a77ad06fa59ab52f4d58fb64bcf7d866b8). The two apparently weak core halves become odd shores; an even switch has to pay for another midpoint. Neither this fold nor the finite modular bank constructs a shtuka.
