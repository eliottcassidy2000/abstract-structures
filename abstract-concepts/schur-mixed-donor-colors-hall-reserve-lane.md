# Route mixed Schur donor colors through a Hall reserve lane

The [donor-colored Cayley graph](signed-schur-donor-colored-cayley-cycles.md) decomposes into components at one gap. Within a component, distinct residues mod p define two lanes with one translation per donor color. A full pair of fixed lanes has the exact zero-sum obstruction on requested translations. Fill each bank except one slot using Marshall Hall's theorem; translate that bank to match its final donor to a common reserve lane. This guarantees disjoint upper pairs for any list of at most (N−N/p)/2 requests at one gap, with arbitrary colors and N upper phases. It does not claim optimality away from the longest gap or handle mixtures of gaps.

[Proof and replay](https://github.com/eliottcassidy2000/math/blob/e25ca7ba32efbffe76da88e0ecc58e51840b9f47/research/schur_signed_rainbow_absorption_hall_lane_routing_erdos_20261214.md)
