# A single Pascal read for the parity of a mixed insertion

The [endpoint-local interaction lemma](https://github.com/eliottcassidy2000/abstract-structures/commit/25335ad6e686e8896e65e25ee0e65be3b5c0fa47) and the [two repairs undo one another witness](https://github.com/eliottcassidy2000/math/commit/c46ede36ea93e737c366fd2c170717933171afa7) retain higher-order interactions in the integer array. There is a closed formula for the parity of any such interaction. It replaces an exponential deck of edit subsets by one shifted read per vertex. It says nothing about the magnitude of the even residual.

Fix two retained endpoints and an ordered list containing n+1 permanent vertices and k optional insertions. Use value y(v)=(v−1)/2 for odd prime labels, or any integer label if working with other arrays. For each v define i(v) to be the number of permanent vertices strictly to its left, and L(v),R(v) the numbers of optional vertices strictly to its left and right. Put d(v)=0 if permanent and 1 if optional. For any subset of insertions form the iterated absolute-difference apex A(S); the first row for odd prime labels is the half-gap row. Then
```
Σ_(S⊆[k]) (−1)^(k−|S|) A(S)
  ≡ Σ_v y(v) binom(n+d(v), i(v)+L(v)−R(v))  (mod 2).
```
An out-of-range coefficient is zero. The three views (name v, left option count, right option count) are recorded before forgetting the insertion order. Depth alone cannot reproduce the formula.

**Proof.** Modulo 2 the absolute difference is XOR; in a word with depth N, the value at zero-based index j contributes with the coefficient [x^0] x^(−j)(1+x)^N. Signs in the mixed difference disappear. For an optional v only subsets containing v contribute, so N starts at n+d(v) and its base index is i(v). Each other optional vertex on the left either is absent or multiplies by (1+x)/x (both depth and index rise); one on the right multiplies by (1+x) if included (only depth rises). Summing over inclusion gives (1+(1+x)/x)^L (1+(1+x))^R = x^(R−L) over F2. Extract the coefficient. This also applies to a mixed difference based above a fixed bank of already inserted vertices: simply treat those as permanent. A missing endpoint outside the interval is never included in the first place.

Thus any chosen mixed coefficient mod 2 is read in linear time in the number of named vertices, using Lucas' bit test on the shifted binomial coefficient. The full integer mixed difference equals this Pascal parity representative plus an even signed height term. For the posted two-repair witness the final four half-gap apexes are (2,1,1,2), so the mixed term is 2; it is invisible even to the exact parity formula. This gives a canonical linear part to subtract before seeking an integer cooling bound for actual consecutive primes.
