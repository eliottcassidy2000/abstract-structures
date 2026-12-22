# Exactly which signed alphabets can kill at any length?

In the single-forbidden abstract signed walk on a finite abelian 2-group G, let A⊆G be the allowed set of signed steps. Begin at the trivial subgroup H and repeatedly adjoin any q∈A with 2q∈H. This saturation is independent of order: it is the least subgroup H such that 2q∈H implies q∈H for q∈A.

**Criterion:** A admits some offline killing word (of arbitrary length) iff saturation reaches G. In that case it already admits a shortest word using exactly log₂|G| distinct symbols. Thus using extra time can never reduce the minimum alphabet.

In the backward recurrence T_q(S)={0}∪((S+q)∩(S−q)), if S⊆H then a nonempty intersection requires 2q∈H by subtraction of its two witnesses. For saturated H, this implies q∈H, so every reachable killed set stays inside H; the empty suffix starts at {0}. This proves necessity without assuming maximal growth or any stabilizer condition. Conversely a saturation chain to G can skip all redundant adjunctions. At every nontrivial step the index is two. The [flag word construction](https://github.com/eliottcassidy2000/abstract-structures/blob/51bfc7dc78510d99d136589a926cb0a2e980c382/abstract-concepts/gilbreath-shortest-extinction-minimal-alphabet-flags.md) then gives a shortest word using just those chosen steps. Counting the first-appearance lists of minimum-alphabet shortest words remains the subgroup-flag count from that note.

For example A={1} generates C_4 in the ordinary group sense but fails this saturation test, so additional length cannot save it. In C_(2^k) saturation requires at least one step of each additive order 2,4,…,2^k. In an elementary abelian group the test reduces to ordinary spanning. This is an abstract tape carrier, not a prime-gap realization theorem.
