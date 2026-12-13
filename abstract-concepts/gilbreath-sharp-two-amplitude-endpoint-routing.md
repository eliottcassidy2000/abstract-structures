# One extra large fold buys the entire parity shelf

**Marked question:** for given integer entrance x and exit y, choose the order of fixed counts of two coprime amplitudes a<b. This is not a single word that works simultaneously for all marked pairs.

**Sharp answer:** every parity-compatible pair in [0,b] is routable iff there are at least b−1 copies of a and a copies of b. Those counts differ by exactly one large letter from the [uniform cooling palindrome](https://github.com/eliottcassidy2000/abstract-structures/blob/563e3237983674d8df9ae14411af3b49c22002c6/abstract-concepts/gilbreath-shortest-two-amplitude-cooling-christoffel.md). Signed residue coverage makes both counts necessary. For arbitrary marked targets, reserve a large reflection and a controlled decreasing tail only when the target exceeds a; the preceding signed greedy route cannot stall.

**Information distinction:** whole endpoint support under free order, uniform cooling by one word, and repair of the observed chronological tape are three different problems. Only the first is solved here. [Proof and 367,640 exact route checks](https://github.com/eliottcassidy2000/math/blob/1e73024154228f722fb8d5939e828a301d0081ab/research/gilbreath_two_amplitude_every_endpoint_sharp_letter_budgets.md).
