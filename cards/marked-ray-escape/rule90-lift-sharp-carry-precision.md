# Cyclic Gilbreath forgets an old register at the exact carry threshold

Combine the [cyclic signed-lift lifetime](rule90-cyclic-integral-lifetime-and-cut-alias.md) with the [named carry atlas](https://github.com/eliottcassidy2000/math/blob/58d6a1ee600cd90e9018bc476ca4233005cc146b/research/rule90_carry_ledgers_tournament_digits_and_integral_frobenius_20261214.md). On the cycle B=2^k≥2 use D=S−1, but keep the nonlinear carry f_t(j)=max(a_t(j)−a_t(j+1),0). Then the actual cyclic absolute-difference row is

    a_t = D^t a_0 + 2 Σ_(j=0)^(t−1) D^(t−1−j) f_j.

For q≥1 define N_q=(q+1)B/2, and set N_0=0. To recover a_t mod 2^a from the carries, a carry of age e=t−1−j needs exactly

    min { ell≥0 : e≥N_(a−1−ell) }

bits per cyclic entry, in the sense of worst-case uniform precision for a freely supplied carry vector. In particular it can be dropped if e≥aB/2 (for a≥2). This yields an exact finite-memory register of at most aB/2 carry rows, once t≥(a+1)B/2 and the initial term has vanished. At parity precision there are no carry rows at all. The initial disappearance time and the positive-even memory time differ by B/2.

Proof: knowing ell bits replaces f_j by a vector differing by 2^ell g. Applying its weighted response 2D^e shows that this ambiguity vanishes precisely when D^e annihilates mod 2^(a−1−ell). Both directions follow from the sharp lifetime and the unit impulse. Thus uniform per-vector precision cannot be improved in the externally supplied source model. This is not a claim that independently varying a single carry is realizable by positive prime gaps.

A vector beyond the parity-only cutoff can still react to the next integer comparison. At B=4 and a=3, a carry of age 4 still affects mod eight and one of age 6 cannot; at mod four age 4 is already invisible. This is a comparison of precision levels in the same marked four-vertex XOR geometry, not three unrelated clocks. The packet threshold drops by B/2 each time one more known bit is supplied. A finite band recipe on the one-sided prime array cannot use the cyclic annihilation until a legal periodic boundary or a separate cutoff is proved.
