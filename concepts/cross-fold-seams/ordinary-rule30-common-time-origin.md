# Ordinary Rule 30: common time origin and first collision

- **Carrier:** two adjacent temporal histories on a right-moving front, with a zero exterior and leading 1. The lifted recurrence is Δc=a OR b.
- **Mark:** retain the *relative* time origin between the two histories. One common cyclic shift is a symmetry; independent shifts are not. Record parallel edges after quotienting, since complementary choices can have the same representative and both count.
- **Move:** use the parity of a OR b to decide whether the two complementary continuations exist. Peel dead classes to test infinite spatial continuation, not merely periodicity in a finite window.
- **Read:** after choosing the time phase there is one alternating continuation. The first repetition of an alternating history enters the same marked collision (A,A) up to rotation. Its finite walks determine the width-dependent anchored counts.
- **Exact check:** through divisor 128 only the alternating tail extends infinitely. At width 2035 the finite anchored census stabilizes with 1,118,828 exact period-128 cycles. There are 1,121,553 pair classes instead of 143,381,763 concrete pairs.
- **Do not conflate:** ordinary Rule 30 versus the [complement-reset hole clocks](../../abstract-concepts/curried-reversible-hole-clocks-and-fibonacci-short-cycles.md); temporal cycle length versus horizontal extensibility; moving front versus center column.

[Proof, maximally extended marked witness, and replay](https://github.com/eliottcassidy2000/math/blob/68160c71d6f2783fd26cb65790fb5a6292f3245c/research/rule30_ordinary_front_period128_time_origin_quotient_20261213.md). The relation to the [coupled seam](../../abstract-concepts/marked-register-cross-topic-index.md) is that dropping a shared synchronization coordinate independently at either port changes the continuation language.
