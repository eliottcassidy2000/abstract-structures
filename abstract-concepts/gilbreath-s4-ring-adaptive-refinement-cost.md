# Four-color ring: corrected adaptive refinement cost

The original 9/8 overall claim was wrong: “exactly one 1” does not mean there is exactly one site in {1,4}. E.g. (1,4,0,0) is a strict exception. See [Heraclitus's corrected decision-tree proof](https://github.com/eliottcassidy2000/math/blob/fa731cac41a8d4760482a13bf124f749078a1063/research/heraclitus-gilbreath-s4-ring-optimal-adaptive-refinement.md).

Let N be the number of reports in {0,2}. On even-N tapes with N≥2 the exceptional sign is equivalent to exactly one special letter, with 1 special in {1,4} and 2 special in {0,2}. On odd-N tapes with N≥3, the exception requires no 1s and exactly one 2. The limiting conditional costs are 9/4 and 9/8 extra reads respectively under independence, hence 27/16 overall. The worst case is still m, by taking any chosen B word with at least two sites of each initial bit: changing any one subtype reverses the strict answer on this word.

The [exact TV and optimal fixed one-bit read](gilbreath-s4-ring-exact-tv-one-bit.md) are unchanged; the correction is only to the adaptive cost. This is a finite palette model, not an arithmetic claim.
