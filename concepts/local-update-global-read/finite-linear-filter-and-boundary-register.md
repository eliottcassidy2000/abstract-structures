# Finite linear filters and boundary registers

**Carrier.** A bilateral binary tape and a nonzero finite filter P(S)=1+⋯+S^d. The kernel consists of 2^d periodic tapes. A retained block of d consecutive bits decides which original tape is represented by the filtered one.

**What is lost.** For an elementary rule, a degree-two or higher filter closes as an autonomous factor only when the rule is affine. The first adjacent XOR admits 32 elementary rules, half of them nonlinear. Rule 30 does not close.

**Exact finite-output repair.** For Rule 30, some full filtered tape has 2^d different filtered one-step successors, so d extra bits are necessary even with feedback. They suffice by the bilateral recurrence. This sharpness uses arbitrary tapes, not the fixed single-live-cell center trace.

**Verified sources.** [All 256 controls](https://github.com/eliottcassidy2000/math/blob/83f014ac43dfa162100be2f528a8fac5a8420621/research/heraclitus-elementary-rules-linear-difference-factor-classification.md) and [boundary-register theorem](https://github.com/eliottcassidy2000/math/blob/06a18de460d5b197b36811cc3043246a26befd51/research/heraclitus-rule30-linear-filter-boundary-budget-and-time-block-obstruction.md). Neither settles a Rule 30 prize or the integer Gilbreath wall.
