# Paley apex link cuts and signed trace recovery

**Carrier.** A Paley tournament on F_p, p≡3 mod 4, with a monic rootless cubic supplying signs at an added apex. Keep unordered cyclic faces. The apex link is bipartite: its edges are original arrows from the plus shore to the minus shore.

**Exact witness.** The link's edge connectivity equals its minimum degree δ. A Hasse estimate makes δ large enough to apply the Paley character matrix norm on both sides of any proposed small cut. The finite residue cases are checked up to cubic scaling; disconnected examples occur at p=7, but not for p≥11.

**Surviving information.** Under fewer than δ inserted or deleted faces the apex still has minimum face degree and the original shore partition is the unique maximum cut of its edited link, up to swap. Their size difference recovers the elliptic trace magnitude. One authenticated original apex arrow orients the partition. Robustly recovering a trace is stronger than merely finding the apex. The result is local, and no global elliptic conjecture follows.

**Sources.** [Link-cut theorem, full proof and replay](https://github.com/eliottcassidy2000/math/blob/9e080f8e2f85bc85e17aa47d097c9699843d27a8/research/weil-paley-elliptic-apex-link-connectivity-and-corrupt-face-recovery.md); [unsigned-face baseline](https://github.com/eliottcassidy2000/math/blob/c0a0edb4aa20e679ccfa898b3d91e7e1b319e143/research/elliptic-paley-unsigned-cyclic-face-apex-trace-reconstruction.md).

**Next test.** Find an efficient recovery algorithm under this specific sparse-damage promise, or test a stronger radius using the full face complex and the cubic promise. The minimum cut only limits link-based partition recovery.
