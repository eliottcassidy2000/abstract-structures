# Exact late first entries at a prescribed Collatz cycle point

Fix the signed shortcut Uε(n)=n/2 on even n and (3n+ε)/2 on odd n, ε=±1. Fix a nonzero integer cycle C, a specific point z on C, and a finite starting parity word on the same sign as z. The [one moved odd step](https://github.com/eliottcassidy2000/math/blob/9e44c209a494bcc8c23b80d5c1e70536478c26ae/research/hadamard-collatz-every-late-first-hit-in-every-cylinder.md) fills all late first hits of 1; the [marked-cycle note](https://github.com/eliottcassidy2000/math/blob/43cee5b731a84e62169d9dbeaeb3bed7b2abd38c/research/collatz-parity-cylinder-exact-cycle-entrance-progression.md) proves an arithmetic progression for odd-predecessor entry points. Combining the two gives a complete late-time classification for **every** entry point, including the ones after an even cycle predecessor.

* If z has an outside predecessor u with 3∤u, then every sufficiently late integer H is the exact first entry time into C at z, in every fixed parity cylinder on that sign.
* If the only outside predecessor is divisible by 3, the answer is every H≥k+1 for the all-even word of length k, and **none after k** for a word containing an odd step.
* If z has no outside predecessor, no first entry at positive time can end there.

The predecessor test is explicit. The cycle contains no multiples of 3, because it has an odd step and no later shortcut step can take a 3-adic unit to a multiple of 3. If the cycle predecessor of z is odd, the outside predecessor 2z is a unit. If the cycle predecessor is even, the only possibility is u=(2z−ε)/3: it exists exactly if z≡2ε mod 3, and is then divisible by 3 exactly if z≡5ε mod 9. Any such odd predecessor is outside, since the cycle already uses the even predecessor. This is a classification conditional on the chosen cycle, not an assertion that any particular open cycle exists.

## Constructive proof in the unit case

Let the prefix have length k and s odd steps. Choose a representative r of its starting residue mod 2^k on the designated sign, and put B=Uε^k(r). Its affine map is

    Uε^k(r+2^k v) = B+3^s v.

Write L=H−k−1, leaving the final one step u→z outside the completion. Choose an integer j in the full block 2 through 2·3^s+1 such that

    2^(−j) ≡ ε (u−3B·2^(−L))  (mod 3^(s+1)).

The right side is a unit, and 2 generates the units modulo 3^(s+1); its order is 2·3^s. For L at least the top of the block, set

    A = (2^j u−ε)/3,
    Y = 2^(L−j) A,
    x = r + 2^k (Y−B)/3^s.

The congruence modulo 3 first makes A an odd integer; the rest makes Y≡B mod 3^s. The sign of A is that of u. For L large enough that 2^L(|u|−1/4)/3>|B|, x has the desired sign. After the given prefix, the orbit takes L−j even steps, one odd step at A, and j−1 more even steps, arriving at u. It has not entered C at any of these steps or during the prefix: if it had, it could never reach u outside C. The next step is therefore exactly the first entry, at z and at H.

The multiple-of-3 case is rigid in the opposite direction: the first odd step leaves the multiples of 3 permanently, so a marked odd prefix cannot be followed by a visit to u. In the all-even cylinder take x=2^(H−1)u, then the first H−1 steps are halvings to u and the final one enters C.

## A concrete even-predecessor entry, and the first-hit distinction

For ε=+1 the negative 11-cycle through −17 contains −34 with cycle predecessor −68. Its odd outside predecessor −23 is a unit. In prefix 110, start −7,145,853 first enters that cycle at −34 at step 24; start −14,291,741 does so at step 25. The formula gives every H≥23 for this prefix and point.

By contrast, positive 1 has only the cycle predecessor 2. A new positive orbit cannot first enter the cycle at 1, although its first **hit of 1** is one step after its entrance at 2. This is exactly the destination mark that time-of-first-hit alone cannot encode. None of these constructions forces entry for a preassigned start.
