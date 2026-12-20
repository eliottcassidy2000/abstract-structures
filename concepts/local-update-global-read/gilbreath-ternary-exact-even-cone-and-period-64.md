# Ternary Gilbreath: an exact even-cone test and a period-64 obstruction

Start with any finite word a in {0,1,2} of length t+1. Under iterated absolute differences its apex is 2 **if and only if**:
 
1. every entry of a is even; and
2. the XOR of a_j/2 over j that are binary submasks of t is one.

Necessity of the first condition is stronger than the [parity-gated XOR recurrence](https://github.com/eliottcassidy2000/math/blob/c4e795bf043a6b6b3028dd1444fb3fdc013219fc/research/cauchy-gilbreath-cap-six-ternary-cooling.md) alone suggests. Induct on t. A 2 has one immediate parent 2 and the other 0. By induction the parent 2 has an all-even base cone, covering all but one endpoint of the full word. The parent 0 has parity zero. The parity of any difference apex is the corresponding Pascal XOR, and the unmatched endpoint has coefficient 1. Every other input of that parent is already even, so the missing endpoint must also be even. With an all-even input the whole integer recurrence divides by 2 and becomes binary XOR. Lucas' parity identity gives condition 2. This includes t=0 and applies to entire finite cones, without periodic boundary conditions. Exhaustive confirmation against direct differences: all 265,719 ternary words of lengths 1 through 11.

## Consequence for cap six

By [Gauss's depth-51 theorem](https://github.com/eliottcassidy2000/math/blob/961bb19c0fe2825b1c59a64fcb36b9fd3fdb0c2c/research/gauss-gilbreath-cap-six-height-three-all-cones-cutoff.md) and the small-start check, a prime cone with gaps at most 12 has a ternary row at depth 51. If a height 2 reaches depth 51+t, its whole width-(t+1) base on row 51 is even. Write S for the one-step shift on a finite word (only valid output positions are used), and b_i=(p_i−1)/2 mod 2 for the original prime class bit. The half-gap parity is (1+S)b, so the condition is

    (1+S)^52 b = 0 on t+1 consecutive output sites.

Equivalently the four interleaved residue classes of indices mod 4 each satisfy the order-13 recurrence (1+S^4)^13. If t≥12, apply (1+S)^12 and use characteristic two to obtain (1+S^64)b=0 on exactly t−11 output sites; hence those pairs of primes 64 ranks apart are congruent mod 4. There are exactly 2^52 possible prime parity words in the cone before imposing the wheel and realizing an actual height-2 XOR: the recurrence determines each successive bit from the first 52 because the highest coefficient is 1. The all-even-cone test decides the ternary obstruction **given** the row-51 magnitudes; the mod-4 period cannot substitute for their final XOR or for consecutiveness.

No general binary-cooling bound is claimed. For arbitrary synthetic ternary words a single 2 at an endpoint with zeros everywhere else survives to the apex at every length.
