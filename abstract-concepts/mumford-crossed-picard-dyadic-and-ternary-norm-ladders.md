# The dyadic and ternary global norm ladders are independent

Take either cyclic cubic coefficient field F₇=Q(zeta_7)^+ or F₉=Q(zeta_9)^+ in the [global crossed-order calculation](https://github.com/eliottcassidy2000/math/blob/12dd625eaeec08ac28ccb7a0bef7bc459a18340b/research/nemenyi-hodge-crossed-order-picard-conductors-seven-and-nine.md). At the unramified inert prime 2, deepen the congruence between the two cubic coordinates to modulus 2^e, keeping the rational congruence modulo two. Keep every odd-place condition unchanged unless specified. On F₉ one can independently use the [wild trace guard](./mumford-conductor-nine-scaled-guard-picard-norm.md) with parameters (f,s), 1≤f≤s≤2f, at 3.

The resulting Picard groups are:
```
F₇, full odd-place order:       Z/2^max(0,e−2)
F₇, two-probe odd-place order:  Z/2^max(0,e−2) × Z/3
F₉, wild guard (f,s):           Z/2^max(0,e−2) × Z/3^(s−1).
```
These use only the named local congruences; they do not assert that every thickness is realized by geometric cycles or by changing a global probe slope.

## The actual global unit image at 2

By the [unramified relative-unit comparison](https://github.com/eliottcassidy2000/math/blob/39701a2b4f23b8545ee6883c9e0f59f84bbae75f/research/cauchy-hodge-unramified-dyadic-unit-galois-module.md), the cubic ratio is (O/2^eO)×, with O the unramified cubic integer ring at 2. Its local norm-one part comprises the residue C₇ and a free rank-two principal norm-one group truncated at depth e. On principal norm-one units the first-digit map lands in the trace-zero plane of F₈; Frobenius acts irreducibly, and squaring identifies each digit with the next via the shallow squaring calculation in that comparison.

At conductor seven use u=theta with theta=zeta_7+zeta_7^(-1); at conductor nine use u=−theta for the corresponding theta. Both are global units of norm one. Their residues have order seven (they are nontrivial in the field F₈). Direct reduction in the two cubic polynomials gives
```
u^7 ≡ 1+2(theta+theta²) mod 4   at conductor seven,
u^7 ≡ 1+2theta² mod 4           at conductor nine.
```
Thus u^7 has a nonzero first principal digit, and together with its Galois conjugate spans the entire trace-zero plane there. By the squaring/lifting law these two conjugate global units generate the full principal norm-one image to every finite depth. The residue factor is independent of the principal factor by coprime orders, and is also filled. All these adjustments can be made on the singleton cubic coordinate, which is unglued at the odd primes in both families. Any complementary coordinate choice to address an odd-place gluing can therefore be followed by an independent adjustment of its dyadic norm-one effect.

The norm of any global unit is ±1. Both signs are available on the singleton coordinate. Cubing is invertible on the rational dyadic units, so dividing the local cubic ratio by the global unit image leaves exactly (Z/2^e)×/{±1}; it is cyclic of order 2^max(0,e−2). The scalar 5 on the singleton local factor is a generator after passing to the quotient (its norm is 5³). All odd-place obstructions are unchanged by this dyadic quotient: the operations on the singleton coordinate used for the dyadic coverage do not affect them, and any other global coordinate can contribute at 2 only through the already-filled norm-one directions and signs. The conductor-square comparison and the class-number-one check now give the displayed Picard groups.
