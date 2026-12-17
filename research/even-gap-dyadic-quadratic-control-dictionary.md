# The exact dyadic blind spot of the calibrated quadratic controls

[Hadamard's deterministic controls for gap two](https://github.com/eliottcassidy2000/math/blob/eae2e0116fd8742f259735f869c39b03409584cd/research/twin-chowla-deterministic-calibrated-quadratic-character-controls.md) extend to a dictionary for all fixed even gaps. Within real quadratic twists of 2-power conductor, the sign cancellation between two sectors exists **exactly when the gap is twice an odd number**.

Keep odd starts, write P_h(n)=n(n+h), and let h>0 be fixed and even. Every odd n has n²=1 mod 8, so P_h(n)=1+hn mod 8. Denote by χ₂ and χ₋₁ the characters associated to √2 and √−1. In sectors n=1,3 mod 4, respectively, the outputs are

| h mod 8 | P_h mod 8 | χ₂(P_h) | χ₋₁(P_h) |
|--|--|--|--|
| 0 | 1,1 | +,+ | +,+ |
| 2 | 3,7 | −,+ | −,− |
| 4 | 5,5 | −,− | +,+ |
| 6 | 7,3 | +,− | −,− |

Every real character on the odd 2-adic units factors through mod 8 because the squares are exactly 1 mod 8. Thus higher dyadic precision cannot create an alternating quadratic sign for h divisible by four. For h=2 mod 4, the two squareclasses 3 and 7 are independent, so any square-product identity obeys *two separate evenness checks* on the sectors. Keeping only their sum loses a bit. For h=4 mod 8 there is one evenness check on the total number of rows, with no sector distinction; for h=0 mod 8 the dyadic squareclass imposes none. Other prime factors can still impose extra constraints.

## Effect on the same deterministic control experiment

Set f_c(p)=-1 below z=X^(1/log log X), and f_c(p)=χ_c(p) above z, for c=2 or −1. For c=2 and h=2 mod 4 the same odd-modulus (pooled and named) prefix energies vanish with arbitrary log savings, while both mod-4 sectors carry a bias of order X/(log z)^2. For c=2 and h=0 mod 4, the pooled q=1 energy instead has order at least X²/(log z)^4. The c=−1 control has the latter behavior for every h. These are synthetic, scale-dependent completely multiplicative assignments.

To verify the transfer, use the same divisor expansion with g_c=χ_c f_c on odd arguments. For p not dividing h there are two roots of P_h modulo p^j; for p dividing h there are at most 2p^(v_p(h)) roots for all j. This follows by separating the case j≤2v_p(h), when p^ceil(j/2) divides n, from j>2v_p(h), when one endpoint has valuation exactly v_p(h) and the other is divisible by p^(j−v_p(h)). The finitely many changed Euler factors give constants depending on h in the truncation and energy bounds. Each individual local signed density is positive even at these exceptional primes: for every participating p, p≥5 and the probability of odd valuation in P_h is at most the probability p divides P_h, which is at most 2/p. Hence its expected sign is at least 1−4/p>0. The infinite product has the same (log z)^−2 rate as the gap-two proof. On every odd CRT progression, the sector alternates, independent of the number of roots. Thus the table decides whether Hadamard's alternating-sign suppression applies or the sector main terms add in magnitude. This is a precise reason not to infer anything about gap four or eight from the dyadic blind spot at gap two.

The conclusion is about what the marked observer can distinguish, not a cancellation estimate for the actual Liouville assignment.
