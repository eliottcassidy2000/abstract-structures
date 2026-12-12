# Every odd–even seam exchange takes at most two apex triangles

Delete a marked vertex v from a regular tournament on 2m+1 vertices. The resulting even board has m high vertices of outdegree m and m low vertices of outdegree m−1. Conversely these score classes determine the deleted row uniquely: v beats the high vertices and loses to the low ones. Thus near-regular even boards are exact charts of pointed regular odd boards, not just an asymptotic analogy.

Only allow reversal of directed triangles containing the apex v. On the even board one such reversal reverses an arc h→l from a high vertex to a low one, swapping their two roles. There are exactly m(m+1)/2 such arcs in every board, because the m high vertices have total outdegree m² and contribute binom(m,2) arcs internally. So the apex-move graph is regular, without assuming any quasirandomness.

## Sharp two-step transport

Given any designated high h and low l, their roles can be exchanged while preserving all other roles, with at most two moves and at most one other marked vertex.

- If h→l, flip that arc.
- Otherwise l→h. Among other vertices h has m outgoing neighbors and l has only m−2. At least two vertices k therefore satisfy h→k→l. If k starts high, flip k→l then h→k. If k starts low, flip h→k then k→l. The internal role of k is restored.

If the direct arc is missing no single apex triangle can perform the named exchange, so two steps are sharp, and there are at least two choices of relay. In particular between any starting seam H and desired seam H' the exact minimal length to reach *some* board with seam H' is between |H−H'| and 2|H−H'|. This statement does not assert reaching a specified even board with that seam by apex moves alone.

## What the stationary seam observer sees

Uniform measure on labeled near-regular boards is stationary for the random apex-move walk. Conditioned on its current seam H under stationarity, the next seam is uniformly distributed over the m² neighbors of H in the Johnson graph: the stabilizer of H permutes candidate h,l transitively, and exactly m(m+1)/2 are legal on each full board. In fact each given exchange is legal with conditional probability (m+1)/(2m). This is a one-step conditional law, not a claim that the hidden-board process projected onto seams is Markov; the direct arc may be forbidden in a specific board. The two-step relay supplies a deterministic substitute that works without a fresh randomization.

This keeps the dimension and cycle distinction of the staircase: a single boundary swap is the visible move; a directed two-edge path can implement the same swap while changing a different circulation. It supplies a legal seam controller, not a claim that Chan–Pak path counts are monotone under those reversals.
