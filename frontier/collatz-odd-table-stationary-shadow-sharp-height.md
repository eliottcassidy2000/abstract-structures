# Odd multiplication-table returns can hide arbitrarily long Collatz ascents

Scope: a fixed odd multiplication table only receives residue labels of the marked integer orbit, or derived multiplication entries. The physical sizes of the variable-size signed pages `4x+s` are extra integer data and are not discarded by this result.

Use the shortcut `T_s(x)=x/2` for even x, and `(3x+s)/2` for odd x, with s=±1. Let M be the least common multiple of the bank's odd moduli.

## Exact stationary-shadow theorem

For k≥1, starts executing k blocks `110` with a stationary block-endpoint residue throughout the bank are exactly
```
x = 8^k M u − 5s
```
For positive starts on the plus rail, u≥1. On the minus rail, u≥1 gives the growing solutions and u=0 gives the genuine cycle 5→7→10→5.

Indeed a block is `F_s(x)=(9x+5s)/8`. The requisite three parities hold exactly when 8 divides x+5s. Inductively, k blocks require 8^k to divide x+5s. The first discrepancy is (x+5s)/8. As 8 is invertible modulo M, its vanishing mod M is exactly M dividing x+5s, and this also suffices for every further block. The same three-phase residue stream repeats, not just the endpoints: it is the reduction of the signed integer cycle starting at −5s.

For positive u the block-j endpoint is `9^j 8^(k−j) M u − 5s`. The endpoints increase strictly, and the two internal odd steps increase before the halving. There is no first drop in those 3k steps. Under a start cap X the *growing* stationary shadow is excluded exactly when `X < 8^k M − 5s`. This cutoff is sharp even for noncoprime observer moduli. It does not produce an infinite positive ascent.

## General word, exact finite lift, and cooling

Fix a word of length L with a odd steps and composition `F(x)=(3^a x+b)/2^L`. The word picks one dyadic class mod 2^L: extending by one bit selects one of its two lifts because the endpoint difference is the odd integer 3^a. This is the standard [Lagarias parity correspondence](https://web.williams.edu/Mathematics/sjmiller/public_html/372Fa15/addcomments/Lagarias_3x%2B1AndItsGeneralizations.pdf).

One-block return mod M is precisely `(3^a−2^L)x ≡ −b (mod M)`. Write `g=gcd(3^a−2^L,M)`. If g does not divide b, there is no return. Otherwise the simultaneous parity-and-return seeds form one class modulo `2^L M/g`. For instance `1110` gives `F(x)=(27x+19)/16`, so it cannot return in one block mod 11. If the entire starting residue mod M is supplied, rather than only that it returns, the fiber spacing is exactly `2^L M`. All later residues through the word are already determined. Thus a known start interval of diameter less than `2^L M` recovers the seed uniquely, and the uniform diameter guarantee is sharp.

The same initial plus-rail receipt permits different first-drop futures. Choose u with `9^k M u ≡ 5 (mod 2^ℓ)` to get ℓ even steps after the shared prefix. For `2^ℓ 8^k > 9^k`, all sufficiently large such u drop by the cooling endpoint, by comparing `(9^k M u−5)/2^ℓ` to the start. Choose instead u divisible by 8^r to extend the ascent by r blocks. These starts have indistinguishable observed histories up to the end of the shared prefix, not identical new parity bits thereafter.

The integer quotient of the first discrepancy by M is `8^(k−1)u`. This is the carry that disappears from the residues. Even when a finite bank chooses each modulus adaptively based only on the preceding residue/finite parity replies, a finite transcript compatible with the repeat shadows can be replayed by taking the lcm of its queried odd moduli and matching its greatest parity horizon. That statement does not cover actual page dimensions, direct integer comparisons, or an unbounded bank. This is the local-data versus common-height distinction in [Kaczynski's integral Artin tower](https://github.com/eliottcassidy2000/math/commit/074953e12af92c48919f491b8b41cc9956663a43), not a deduction about Schanuel or an absolute shtuka.

## Archive splices

- [Actual signed-table overlap along arcs and the mod-19 seam](https://github.com/eliottcassidy2000/math/commit/d902da1e06afb9dd35bc995545dce4525fb8925d) is a variable-size square model. Our lemma is for the fixed-modulus sheaf of observations, and is not an obstruction to using actual square dimensions.
- [Six-state Zeckendorf readout for the 2/4/6/8 sandwich](https://github.com/eliottcassidy2000/math/commit/35f75aaf04890b51c85fe5006577b9fea3b184db): keep the carry state as a named coordinate, not as a count inferred from a residue.
- [Signed affine ADE domino counts](https://github.com/eliottcassidy2000/math/commit/b43f814491ccb2292e72cdf0672388af7aa23ed2): periodic phases and actual growth can coexist in a different spectral setting. The Collatz analogue is an exact scalar multiplication by `9/8` after centering, not a transfer of ADE classification.
- [Knight ring-transition ledger](https://github.com/eliottcassidy2000/math/commit/0fba6c30eeeec05e4c6f3ec5002349c8f9fa1bc3): distinguish a projected read from a realizing path. Here the projection can agree throughout, even though every positive checkpoint is a distinct integer.

Replay: 25,536 actual shortcut steps (odd `M≤151`, (1le kle7), (1le ule4), plus rail) and 5,776 stationary phase checks. The proofs do not require the finite verification.
