# Gilbreath difference factors in Wolfram's elementary rule space

**Operation.** Take adjacent XOR, the exact parity image of unsigned integer difference, on the full binary shift. Ask whether evolving first and then taking this difference gives a well-defined local rule on the difference tape.

**Exact classification.** 32/256 rules pass once. The induced rule is linear plus possibly the linked quadratic term UV+VW. Of these, 16 affine source rules pass every depth, and the other 16 fail at the second depth. The 224 first failures cannot reappear at any higher power of the difference map. Every affine control has eventually periodic single-seed center, and only four have limiting balance. [Proof, exact rule lists and replay](https://github.com/eliottcassidy2000/math/blob/d644c55d6e6cd4030cf604f517462f45d16caef0/research/rule30-gilbreath-gilbreath-parity-factor-census-256.md).

**Smallest hostile check.** Rule 30 gives different output differences on 0001 and 1110 even though their adjacent-XOR handles are both 001. This is a full-shift loss, not a proof about the special Rule 30 center orbit. For Gilbreath, actual height and first-arrival information can still disappear under parity; compare [the cap-three first-contact example](gilbreath-cap-three-single-contact-dyadic-delay.md).

**What to try next.** Track an extra local comparison mark only if it is attached to the actual generating trajectory and its propagation is proved. The all-depth binary controls alone cannot settle either the eventual aperiodicity or the limiting balance prize question.